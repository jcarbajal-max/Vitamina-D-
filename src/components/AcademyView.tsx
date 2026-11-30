import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  MessageSquare,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { AppSection } from '../types/vitaminD';
import { LIBRARY_RESOURCES } from '../utils/vitaminDCalculations';
import {
  ACADEMY_COURSES,
  ACADEMY_GLOSSARY,
  ACADEMY_QUESTIONS,
  ACADEMY_SCHEMAS,
  getVerifiedSourceById,
  type AcademyCourse,
  type AcademyQuestion,
  type EvidenceClassification,
} from '../data/academyData';
import { ScientificSolarBackground } from './ScientificSolarBackground';

interface AcademyViewProps {
  onNavigate: (section: AppSection) => void;
  onAskInChat: (prompt: string, contextTag?: string) => void;
}

type AcademyTab = 'overview' | 'courses' | 'resources' | 'evaluations' | 'progress';

interface QuizAttemptRecord {
  scopeId: string;
  scopeLabel: string;
  score: number;
  total: number;
  percentage: number;
  timestamp: number;
}

interface RecentActivityRecord {
  id: string;
  label: string;
  detail: string;
  timestamp: number;
}

interface AcademyLocalProgress {
  startedCourseIds: string[];
  completedUnitIds: string[];
  revealedActivityIds: string[];
  quizAttempts: QuizAttemptRecord[];
  recentActivities: RecentActivityRecord[];
}

const STORAGE_KEY = 'vitamin_d_ai_academy_progress_v1';

const DEFAULT_PROGRESS: AcademyLocalProgress = {
  startedCourseIds: [],
  completedUnitIds: [],
  revealedActivityIds: [],
  quizAttempts: [],
  recentActivities: [],
};

const ALL_UNITS = ACADEMY_COURSES.flatMap((c) => c.units);

function loadLocalProgress(): AcademyLocalProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AcademyLocalProgress>;
    return {
      startedCourseIds: Array.isArray(parsed.startedCourseIds)
        ? parsed.startedCourseIds
        : [],
      completedUnitIds: Array.isArray(parsed.completedUnitIds)
        ? parsed.completedUnitIds
        : [],
      revealedActivityIds: Array.isArray(parsed.revealedActivityIds)
        ? parsed.revealedActivityIds
        : [],
      quizAttempts: Array.isArray(parsed.quizAttempts)
        ? parsed.quizAttempts
        : [],
      recentActivities: Array.isArray(parsed.recentActivities)
        ? parsed.recentActivities
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveLocalProgress(progress: AcademyLocalProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignorar errores de cuota de almacenamiento local sin interrumpir la sesión
  }
}

function formatTimestamp(ts: number): string {
  try {
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts));
  } catch {
    return 'Reciente';
  }
}

function EvidenceBadge({ classification }: { classification: EvidenceClassification }) {
  const isEvidence = classification === 'Respaldado por evidencia';
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold border whitespace-nowrap ${
        isEvidence
          ? 'bg-solar-teal-soft border-solar-teal/40 text-solar-teal-text'
          : 'bg-solar-cyan-soft border-solar-cyan/40 text-solar-cyan-text'
      }`}
    >
      {isEvidence ? (
        <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
      ) : (
        <BookOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
      )}
      <span>{classification}</span>
    </span>
  );
}

export function AcademyView({ onNavigate, onAskInChat }: AcademyViewProps) {
  const [activeTab, setActiveTab] = useState<AcademyTab>('overview');
  const [progress, setProgress] = useState<AcademyLocalProgress>(() =>
    loadLocalProgress()
  );

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    ACADEMY_COURSES[0].id
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    ACADEMY_COURSES[0].units[0].id
  );

  // Recursos educativos: filtro glosario
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('Todas');

  // Evaluaciones: selector por curso o evaluación integral
  const [quizScope, setQuizScope] = useState<string>('all');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Confirmación inline para reiniciar progreso local
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    saveLocalProgress(progress);
  }, [progress]);

  const selectedCourse: AcademyCourse = useMemo(
    () =>
      ACADEMY_COURSES.find((c) => c.id === selectedCourseId) ??
      ACADEMY_COURSES[0],
    [selectedCourseId]
  );

  const selectedUnit = useMemo(
    () =>
      selectedCourse.units.find((u) => u.id === selectedUnitId) ??
      selectedCourse.units[0],
    [selectedCourse, selectedUnitId]
  );

  const totalUnitsCount = ALL_UNITS.length;
  const completedUnitsCount = progress.completedUnitIds.length;
  const globalProgressPercent = Math.round(
    (completedUnitsCount / Math.max(1, totalUnitsCount)) * 100
  );

  const addActivity = (
    prev: AcademyLocalProgress,
    label: string,
    detail: string
  ): RecentActivityRecord[] => {
    const entry: RecentActivityRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      label,
      detail,
      timestamp: Date.now(),
    };
    return [entry, ...prev.recentActivities].slice(0, 12);
  };

  const openCourseAndUnit = (courseId: string, unitId?: string) => {
    const course =
      ACADEMY_COURSES.find((c) => c.id === courseId) ?? ACADEMY_COURSES[0];
    const targetUnit =
      (unitId && course.units.find((u) => u.id === unitId)) || course.units[0];

    setSelectedCourseId(course.id);
    setSelectedUnitId(targetUnit.id);
    setActiveTab('courses');

    setProgress((prev) => {
      if (prev.startedCourseIds.includes(course.id)) return prev;
      return {
        ...prev,
        startedCourseIds: [...prev.startedCourseIds, course.id],
        recentActivities: addActivity(
          prev,
          `Curso iniciado: ${course.title}`,
          `Unidad inicial: ${targetUnit.title}`
        ),
      };
    });
  };

  const toggleUnitCompletion = (unitId: string) => {
    const unitObj = ALL_UNITS.find((u) => u.id === unitId);
    if (!unitObj) return;
    const courseObj = ACADEMY_COURSES.find((c) => c.id === unitObj.courseId);

    setProgress((prev) => {
      const alreadyDone = prev.completedUnitIds.includes(unitId);
      const nextCompleted = alreadyDone
        ? prev.completedUnitIds.filter((id) => id !== unitId)
        : [...prev.completedUnitIds, unitId];
      const nextStarted = prev.startedCourseIds.includes(unitObj.courseId)
        ? prev.startedCourseIds
        : [...prev.startedCourseIds, unitObj.courseId];

      return {
        ...prev,
        startedCourseIds: nextStarted,
        completedUnitIds: nextCompleted,
        recentActivities: alreadyDone
          ? prev.recentActivities
          : addActivity(
              prev,
              `Unidad completada: ${unitObj.title}`,
              courseObj ? courseObj.title : 'Academia científica'
            ),
      };
    });
  };

  const toggleRevealActivity = (unitId: string) => {
    setProgress((prev) => {
      if (prev.revealedActivityIds.includes(unitId)) return prev;
      return {
        ...prev,
        revealedActivityIds: [...prev.revealedActivityIds, unitId],
      };
    });
  };

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return ACADEMY_GLOSSARY.filter((item) => {
      const catOk =
        glossaryCategory === 'Todas' || item.category === glossaryCategory;
      const textOk =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [glossaryCategory, glossaryQuery]);

  const activeQuestions: AcademyQuestion[] = useMemo(() => {
    if (quizScope === 'all') return ACADEMY_QUESTIONS;
    return ACADEMY_QUESTIONS.filter((q) => q.courseId === quizScope);
  }, [quizScope]);

  const answeredCount = activeQuestions.filter(
    (q) => typeof selectedAnswers[q.id] === 'number'
  ).length;

  const correctCount = activeQuestions.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  const handleSelectQuizScope = (scopeId: string) => {
    setQuizScope(scopeId);
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  const handleSubmitQuiz = () => {
    if (answeredCount < activeQuestions.length || activeQuestions.length === 0) {
      return;
    }
    const percentage = Math.round(
      (correctCount / activeQuestions.length) * 100
    );
    const scopeCourse = ACADEMY_COURSES.find((c) => c.id === quizScope);
    const scopeLabel = scopeCourse
      ? `Evaluación · ${scopeCourse.title}`
      : 'Evaluación integral de Academia científica';

    setQuizSubmitted(true);
    setProgress((prev) => ({
      ...prev,
      quizAttempts: [
        {
          scopeId: quizScope,
          scopeLabel,
          score: correctCount,
          total: activeQuestions.length,
          percentage,
          timestamp: Date.now(),
        },
        ...prev.quizAttempts,
      ].slice(0, 20),
      recentActivities: addActivity(
        prev,
        `${scopeLabel}: ${correctCount}/${activeQuestions.length} (${percentage}%)`,
        'Evaluación registrada localmente'
      ),
    }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  const handleResetAllProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setConfirmReset(false);
  };

  const TABS: Array<{
    id: AcademyTab;
    label: string;
    icon: typeof GraduationCap;
  }> = [
    { id: 'overview', label: 'Panel principal', icon: GraduationCap },
    { id: 'courses', label: 'Cursos y contenidos', icon: Layers },
    { id: 'resources', label: 'Recursos educativos', icon: BookMarked },
    { id: 'evaluations', label: 'Evaluaciones', icon: ClipboardCheck },
    { id: 'progress', label: 'Progreso académico', icon: Award },
  ];

  const nextRecommendedUnit = useMemo(() => {
    return (
      ALL_UNITS.find((u) => !progress.completedUnitIds.includes(u.id)) ??
      ALL_UNITS[0]
    );
  }, [progress.completedUnitIds]);

  const currentUnitIndex = selectedCourse.units.findIndex(
    (u) => u.id === selectedUnit.id
  );
  const nextUnitInCourse =
    currentUnitIndex >= 0 && currentUnitIndex < selectedCourse.units.length - 1
      ? selectedCourse.units[currentUnitIndex + 1]
      : null;

  return (
    <div className="relative h-full overflow-y-auto bg-solar-canvas">
      <ScientificSolarBackground variant="subtle" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
        {/* Encabezado del módulo LMS */}
        <header className="rounded-2xl border border-solar-navy-mid bg-gradient-to-br from-[#0D2238] via-solar-navy to-[#153A5C] text-white p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-solar-gold">
                <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Academia científica · VITAMIN D AI</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Entorno estructurado de formación médica y científica
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 max-w-3xl leading-relaxed">
                Cursos progresivos sobre vitamina D, metabolismo endocrino,
                evaluación analítica, inmunología y reumatología, diferenciando
                contenido respaldado por guías y ensayos verificados de marco
                educativo general.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs">
                <span className="text-slate-300 block">Progreso global</span>
                <span className="font-mono font-bold text-base text-solar-gold tabular-nums">
                  {globalProgressPercent}%{' '}
                  <span className="text-xs font-normal text-slate-200">
                    ({completedUnitsCount}/{totalUnitsCount} unidades)
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Navegación interna del LMS */}
          <nav
            aria-label="Secciones de Academia científica"
            className="flex flex-wrap gap-2 pt-3 border-t border-white/15"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan ${
                    isActive
                      ? 'bg-solar-teal text-solar-navy shadow-xs'
                      : 'bg-white/10 text-slate-100 hover:bg-white/15 border border-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* A. PANEL PRINCIPAL */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Tarjetas resumen de bienvenida y métricas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-solar-surface rounded-xl border border-solar-border p-4 shadow-xs">
                <p className="text-xs font-medium text-solar-ink-muted">
                  Cursos disponibles
                </p>
                <p className="mt-1 text-2xl font-bold font-mono text-solar-navy tabular-nums">
                  {ACADEMY_COURSES.length}
                </p>
                <p className="mt-1 text-xs text-solar-teal-text font-medium">
                  {progress.startedCourseIds.length} iniciados
                </p>
              </div>

              <div className="bg-solar-surface rounded-xl border border-solar-border p-4 shadow-xs">
                <p className="text-xs font-medium text-solar-ink-muted">
                  Unidades completadas
                </p>
                <p className="mt-1 text-2xl font-bold font-mono text-solar-navy tabular-nums">
                  {completedUnitsCount} / {totalUnitsCount}
                </p>
                <p className="mt-1 text-xs text-solar-ink-muted">
                  Objetivos y actividades guiadas
                </p>
              </div>

              <div className="bg-solar-surface rounded-xl border border-solar-border p-4 shadow-xs">
                <p className="text-xs font-medium text-solar-ink-muted">
                  Evaluaciones realizadas
                </p>
                <p className="mt-1 text-2xl font-bold font-mono text-solar-navy tabular-nums">
                  {progress.quizAttempts.length}
                </p>
                <p className="mt-1 text-xs text-solar-ink-muted">
                  Selección múltiple y casos clínicos
                </p>
              </div>

              <div className="bg-solar-surface rounded-xl border border-solar-border p-4 shadow-xs">
                <p className="text-xs font-medium text-solar-ink-muted">
                  Progreso académico
                </p>
                <p className="mt-1 text-2xl font-bold font-mono text-solar-teal-text tabular-nums">
                  {globalProgressPercent}%
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-solar-canvas overflow-hidden">
                  <div
                    className="h-full bg-solar-teal rounded-full transition-all"
                    style={{ width: `${globalProgressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Siguiente unidad recomendada + Acceso rápido */}
            <section className="bg-solar-surface rounded-2xl border border-solar-border p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-solar-teal-text">
                  Ruta sugerida de aprendizaje
                </p>
                <h3 className="text-base sm:text-lg font-bold text-solar-navy">
                  {nextRecommendedUnit.title}
                </h3>
                <p className="text-xs sm:text-sm text-solar-ink max-w-2xl">
                  {nextRecommendedUnit.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    openCourseAndUnit(
                      nextRecommendedUnit.courseId,
                      nextRecommendedUnit.id
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-solar-teal text-solar-navy text-xs sm:text-sm font-semibold hover:bg-solar-teal-hover transition-colors whitespace-nowrap"
                >
                  <span>Continuar aprendizaje</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('evaluations')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-solar-border bg-solar-canvas text-solar-navy text-xs sm:text-sm font-semibold hover:bg-solar-divider transition-colors whitespace-nowrap"
                >
                  <ClipboardCheck className="w-4 h-4 text-solar-teal-text" aria-hidden="true" />
                  <span>Ir a evaluaciones</span>
                </button>
              </div>
            </section>

            {/* Cursos disponibles + Actividades recientes */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <section className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base sm:text-lg font-bold text-solar-navy">
                    Cursos estructurados ({ACADEMY_COURSES.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('courses')}
                    className="text-xs font-semibold text-solar-teal-text hover:text-solar-navy transition-colors"
                  >
                    Ver todos los contenidos →
                  </button>
                </div>

                <div className="space-y-3">
                  {ACADEMY_COURSES.map((course) => {
                    const doneInCourse = course.units.filter((u) =>
                      progress.completedUnitIds.includes(u.id)
                    ).length;
                    const pct = Math.round(
                      (doneInCourse / course.units.length) * 100
                    );
                    const started = progress.startedCourseIds.includes(
                      course.id
                    );

                    return (
                      <article
                        key={course.id}
                        className="bg-solar-surface rounded-xl border border-solar-border p-4 sm:p-5 shadow-xs hover:border-solar-cyan transition-colors space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-solar-ink-muted">
                              <span className="font-mono font-semibold text-solar-teal-text">
                                Curso 0{course.number}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>Nivel {course.level}</span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" aria-hidden="true" />
                                {course.estimatedMinutes} min
                              </span>
                            </div>
                            <h4 className="text-base font-bold text-solar-navy">
                              {course.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-solar-ink leading-relaxed">
                              {course.subtitle}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => openCourseAndUnit(course.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-solar-navy text-white text-xs font-semibold hover:bg-solar-navy-mid transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>
                              {doneInCourse > 0 || started
                                ? 'Continuar curso'
                                : 'Iniciar curso'}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3 pt-1">
                          <div className="flex-1 h-1.5 rounded-full bg-solar-canvas overflow-hidden">
                            <div
                              className="h-full bg-solar-teal rounded-full transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-xs font-mono text-solar-ink-muted tabular-nums whitespace-nowrap">
                            {doneInCourse}/{course.units.length} unidades ({pct}%)
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* Actividades recientes y enlace a herramientas */}
              <aside className="space-y-4">
                <div className="bg-solar-surface rounded-xl border border-solar-border p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-solar-navy">
                      Actividades recientes
                    </h3>
                    <span className="text-[11px] font-medium text-solar-ink-muted">
                      Registro local
                    </span>
                  </div>

                  {progress.recentActivities.length === 0 ? (
                    <p className="text-xs text-solar-ink-muted leading-relaxed py-2">
                      Aún no has registrado actividad en esta sesión. Inicia un
                      curso o resuelve una evaluación para ver tu historial
                      reciente aquí.
                    </p>
                  ) : (
                    <ul className="space-y-2.5">
                      {progress.recentActivities.slice(0, 6).map((act) => (
                        <li
                          key={act.id}
                          className="rounded-lg bg-solar-canvas border border-solar-border p-2.5 space-y-0.5"
                        >
                          <p className="text-xs font-semibold text-solar-navy">
                            {act.label}
                          </p>
                          <p className="text-[11px] text-solar-ink-muted flex items-center justify-between gap-2">
                            <span className="truncate">{act.detail}</span>
                            <span className="font-mono shrink-0">
                              {formatTimestamp(act.timestamp)}
                            </span>
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-solar-surface rounded-xl border border-solar-border p-5 shadow-xs space-y-3">
                  <h3 className="text-sm font-bold text-solar-navy">
                    Módulos complementarios
                  </h3>
                  <p className="text-xs text-solar-ink leading-relaxed">
                    Refuerza lo aprendido explorando las visualizaciones y
                    fuentes primarias de la plataforma.
                  </p>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('metabolism')}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-solar-cyan-soft border border-solar-cyan/35 text-xs font-semibold text-solar-navy hover:bg-solar-teal-soft transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5 text-solar-cyan-text" />
                        Metabolismo interactivo
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('library')}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-solar-canvas border border-solar-border text-xs font-semibold text-solar-navy hover:bg-solar-divider transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5 text-solar-teal-text" />
                        Biblioteca científica
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}

        {/* B. CURSOS Y CONTENIDOS */}
        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Selector de cursos y unidades */}
            <aside className="lg:col-span-4 space-y-3">
              <h3 className="text-sm font-bold text-solar-navy px-1">
                Programa académico (5 cursos)
              </h3>

              <div className="space-y-2.5">
                {ACADEMY_COURSES.map((course) => {
                  const isSelected = course.id === selectedCourse.id;
                  const doneCount = course.units.filter((u) =>
                    progress.completedUnitIds.includes(u.id)
                  ).length;

                  return (
                    <div
                      key={course.id}
                      className={`rounded-xl border transition-colors overflow-hidden ${
                        isSelected
                          ? 'bg-solar-surface border-solar-teal shadow-xs'
                          : 'bg-solar-surface border-solar-border'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => openCourseAndUnit(course.id)}
                        className="w-full text-left p-4 space-y-1 hover:bg-solar-canvas/60 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="font-mono font-semibold text-solar-teal-text">
                            Curso 0{course.number} · {course.level}
                          </span>
                          <span className="font-mono text-solar-ink-muted tabular-nums">
                            {doneCount}/{course.units.length}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-solar-navy">
                          {course.title}
                        </p>
                      </button>

                      {isSelected && (
                        <div className="border-t border-solar-divider bg-solar-canvas/55 p-2 space-y-1">
                          {course.units.map((u) => {
                            const activeUnit = u.id === selectedUnit.id;
                            const done = progress.completedUnitIds.includes(
                              u.id
                            );
                            return (
                              <button
                                key={u.id}
                                type="button"
                                onClick={() => setSelectedUnitId(u.id)}
                                className={`w-full flex items-start gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                                  activeUnit
                                    ? 'bg-solar-navy text-white font-semibold'
                                    : 'text-solar-ink hover:bg-solar-surface'
                                }`}
                              >
                                <CheckCircle2
                                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                                    done
                                      ? activeUnit
                                        ? 'text-solar-gold'
                                        : 'text-solar-teal-text'
                                      : activeUnit
                                        ? 'text-slate-300'
                                        : 'text-slate-300'
                                  }`}
                                  aria-hidden="true"
                                />
                                <span className="leading-snug">
                                  {course.number}.{u.order} {u.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Lector de unidad seleccionada */}
            <section className="lg:col-span-8 space-y-5">
              {/* Cabecera del curso */}
              <div className="bg-solar-surface rounded-xl border border-solar-border p-5 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-solar-teal-text">
                    Curso 0{selectedCourse.number} · {selectedCourse.title}
                  </span>
                  <span className="text-xs text-solar-ink-muted">
                    {selectedCourse.estimatedMinutes} min estimados
                  </span>
                </div>
                <p className="text-sm text-solar-ink leading-relaxed">
                  {selectedCourse.summary}
                </p>
                <div className="pt-2 border-t border-solar-divider">
                  <p className="text-xs font-semibold text-solar-navy mb-1.5">
                    Objetivos generales del curso:
                  </p>
                  <ul className="space-y-1">
                    {selectedCourse.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2 text-xs text-solar-ink"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-solar-teal shrink-0" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Contenido detallado de la unidad */}
              <article className="bg-solar-surface rounded-xl border border-solar-border p-5 sm:p-6 shadow-xs space-y-5">
                <div className="space-y-2 border-b border-solar-divider pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <EvidenceBadge classification={selectedUnit.classification} />
                    <span className="text-xs font-mono text-solar-ink-muted">
                      Unidad {selectedCourse.number}.{selectedUnit.order} ·{' '}
                      {selectedUnit.durationMinutes} min
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-solar-navy">
                    {selectedUnit.title}
                  </h3>
                  <p className="text-sm text-solar-ink leading-relaxed">
                    {selectedUnit.summary}
                  </p>
                </div>

                {/* Objetivos específicos y conceptos clave */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-solar-canvas border border-solar-border p-4 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-solar-navy">
                      Objetivos de la unidad
                    </h4>
                    <ul className="space-y-1.5">
                      {selectedUnit.objectives.map((obj) => (
                        <li
                          key={obj}
                          className="text-xs text-solar-ink leading-relaxed flex items-start gap-2"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-solar-cyan shrink-0" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-solar-gold-soft/70 border border-solar-gold/40 p-4 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-solar-navy">
                      Conceptos clave
                    </h4>
                    <ul className="space-y-1.5">
                      {selectedUnit.keyConcepts.map((kc) => (
                        <li
                          key={kc}
                          className="text-xs text-solar-navy leading-relaxed flex items-start gap-2"
                        >
                          <Sparkles
                            className="w-3.5 h-3.5 text-solar-gold-text shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{kc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bloques de contenido con diferenciación de evidencia */}
                <div className="space-y-4">
                  {selectedUnit.contentBlocks.map((block) => {
                    const source = getVerifiedSourceById(block.sourceId);
                    return (
                      <div
                        key={block.heading}
                        className="rounded-xl border border-solar-border p-4 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-solar-navy">
                            {block.heading}
                          </h4>
                          <EvidenceBadge classification={block.classification} />
                        </div>

                        <p className="text-sm text-solar-ink leading-relaxed">
                          {block.body}
                        </p>

                        {source && (
                          <div className="pt-2 border-t border-solar-divider flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="text-solar-ink-muted">
                              Fuente verificada:{' '}
                              <strong className="text-solar-navy">
                                {source.institution}
                              </strong>{' '}
                              ({source.identifierLabel})
                            </span>
                            <a
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-semibold text-solar-teal-text hover:text-solar-navy"
                            >
                              <span>Abrir documento</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Actividad formativa de la unidad */}
                <div className="rounded-xl bg-solar-cyan-soft/75 border border-solar-cyan/40 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-solar-navy">
                    <FileText className="w-4 h-4 text-solar-cyan-text" aria-hidden="true" />
                    <span>{selectedUnit.activity.title}</span>
                  </div>

                  <p className="text-sm text-solar-navy font-medium leading-relaxed">
                    {selectedUnit.activity.prompt}
                  </p>

                  {progress.revealedActivityIds.includes(selectedUnit.id) ? (
                    <div className="rounded-lg bg-solar-surface border border-solar-border p-3.5 text-xs sm:text-sm text-solar-ink leading-relaxed">
                      <strong className="text-solar-teal-text">
                        Clave de análisis:
                      </strong>{' '}
                      {selectedUnit.activity.expectedTakeaway}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleRevealActivity(selectedUnit.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-solar-surface border border-solar-border text-xs font-semibold text-solar-navy hover:bg-solar-canvas transition-colors"
                    >
                      <span>Comprobar respuesta orientativa</span>
                    </button>
                  )}

                  <div className="pt-1 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        onAskInChat(
                          selectedUnit.activity.chatPrompt,
                          `Academia científica · ${selectedUnit.title}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-solar-navy text-white text-xs font-semibold hover:bg-solar-navy-mid transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Profundizar en Chat científico</span>
                    </button>
                  </div>
                </div>

                {/* Pie de unidad: completar y avanzar */}
                <div className="pt-4 border-t border-solar-divider flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleUnitCompletion(selectedUnit.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                      progress.completedUnitIds.includes(selectedUnit.id)
                        ? 'bg-solar-teal-soft border border-solar-teal text-solar-teal-text hover:bg-solar-canvas'
                        : 'bg-solar-teal text-solar-navy hover:bg-solar-teal-hover'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {progress.completedUnitIds.includes(selectedUnit.id)
                        ? 'Unidad completada'
                        : 'Marcar unidad como completada'}
                    </span>
                  </button>

                  {nextUnitInCourse ? (
                    <button
                      type="button"
                      onClick={() => setSelectedUnitId(nextUnitInCourse.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-solar-border bg-solar-canvas text-xs sm:text-sm font-semibold text-solar-navy hover:bg-solar-divider transition-colors"
                    >
                      <span>Siguiente unidad</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectQuizScope(selectedCourse.id);
                        setActiveTab('evaluations');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-solar-teal/40 bg-solar-teal-soft text-xs sm:text-sm font-semibold text-solar-navy hover:bg-solar-teal transition-colors"
                    >
                      <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Evaluar este curso</span>
                    </button>
                  )}
                </div>
              </article>
            </section>
          </div>
        )}

        {/* C. RECURSOS EDUCATIVOS */}
        {activeTab === 'resources' && (
          <div className="space-y-6">
            {/* Diagrama visual SVG + Esquemas científicos */}
            <section className="bg-solar-surface rounded-2xl border border-solar-border p-5 sm:p-6 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-solar-navy">
                    Esquemas científicos y diagramas integradores
                  </h3>
                  <p className="text-xs sm:text-sm text-solar-ink">
                    Síntesis visual de rutas metabólicas, evolución de guías y
                    jerarquía de evidencia clínica.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('metabolism')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-solar-cyan-soft border border-solar-cyan/40 text-xs font-semibold text-solar-navy hover:bg-solar-teal-soft transition-colors whitespace-nowrap shrink-0"
                >
                  <Activity className="w-3.5 h-3.5 text-solar-cyan-text" />
                  <span>Abrir diagrama anatómico completo</span>
                </button>
              </div>

              {/* Diagrama SVG del eje fotobiológico-endocrino */}
              <div className="rounded-xl border border-solar-border bg-solar-canvas p-4 overflow-x-auto">
                <svg
                  viewBox="0 0 880 170"
                  className="w-full min-w-[640px] h-auto"
                  role="img"
                  aria-label="Diagrama esquemático de síntesis UVB, hidroxilación hepática y renal y señalización VDR"
                >
                  <defs>
                    <marker
                      id="acadArrow"
                      markerWidth="8"
                      markerHeight="8"
                      refX="6"
                      refY="3"
                      orient="auto"
                    >
                      <path d="M0,0 L0,6 L6,3 z" fill="#00AFA0" />
                    </marker>
                  </defs>
                  {[
                    {
                      x: 15,
                      badge: '1 · EPIDERMIS',
                      title: '7-DHC + UVB (290–315 nm)',
                      sub: 'Colecalciferol (D3)',
                      accent: '#F4B942',
                    },
                    {
                      x: 235,
                      badge: '2 · HÍGADO (CYP2R1)',
                      title: '25(OH)D · Calcidiol',
                      sub: 'Marcador de reservas',
                      accent: '#36C5D8',
                    },
                    {
                      x: 455,
                      badge: '3 · RIÑÓN (CYP27B1)',
                      title: '1,25(OH)2D · Calcitriol',
                      sub: '+PTH / -FGF23',
                      accent: '#00AFA0',
                    },
                    {
                      x: 675,
                      badge: '4 · VDR / CYP24A1',
                      title: 'Acción VDR–RXR y salida',
                      sub: 'Ácido calcitroico',
                      accent: '#102A43',
                    },
                  ].map((node, i) => (
                    <g key={node.badge}>
                      <rect
                        x={node.x}
                        y={22}
                        width={190}
                        height={120}
                        rx={14}
                        fill="#FFFFFF"
                        stroke="#D9E4EA"
                        strokeWidth={1.5}
                      />
                      <rect
                        x={node.x}
                        y={22}
                        width={190}
                        height={8}
                        rx={4}
                        fill={node.accent}
                      />
                      <text
                        x={node.x + 14}
                        y={52}
                        fontSize="10"
                        fontWeight="700"
                        fill="#007A70"
                      >
                        {node.badge}
                      </text>
                      <text
                        x={node.x + 14}
                        y={78}
                        fontSize="13"
                        fontWeight="700"
                        fill="#102A43"
                      >
                        {node.title}
                      </text>
                      <text
                        x={node.x + 14}
                        y={104}
                        fontSize="11.5"
                        fill="#486581"
                      >
                        {node.sub}
                      </text>
                      {i < 3 && (
                        <line
                          x1={node.x + 194}
                          y1={82}
                          x2={node.x + 216}
                          y2={82}
                          stroke="#00AFA0"
                          strokeWidth={2}
                          markerEnd="url(#acadArrow)"
                        />
                      )}
                    </g>
                  ))}
                </svg>
              </div>

              {/* 3 esquemas estructurados */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ACADEMY_SCHEMAS.map((schema) => {
                  const source = getVerifiedSourceById(schema.sourceId);
                  return (
                    <article
                      key={schema.id}
                      className="rounded-xl border border-solar-border bg-solar-canvas/55 p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <EvidenceBadge classification={schema.classification} />
                          <h4 className="text-sm font-bold text-solar-navy pt-1">
                            {schema.title}
                          </h4>
                          <p className="text-xs text-solar-ink-muted">
                            {schema.subtitle}
                          </p>
                        </div>

                        <ol className="space-y-2">
                          {schema.steps.map((step) => (
                            <li
                              key={step.badge}
                              className="rounded-lg bg-solar-surface border border-solar-border p-2.5 space-y-0.5"
                            >
                              <p className="text-[11px] font-semibold text-solar-teal-text">
                                {step.badge}
                              </p>
                              <p className="text-xs font-bold text-solar-navy">
                                {step.title}
                              </p>
                              <p className="text-[11px] text-solar-ink leading-relaxed">
                                {step.detail}
                              </p>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {source && (
                        <p className="text-[11px] text-solar-ink-muted pt-2 border-t border-solar-divider">
                          Referencia: {source.institution} ({source.year})
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Glosario científico */}
            <section className="bg-solar-surface rounded-2xl border border-solar-border p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-solar-navy">
                    Glosario científico y terminología
                  </h3>
                  <p className="text-xs sm:text-sm text-solar-ink">
                    Definiciones clave de bioquímica, laboratorio, endocrinología
                    y metodología.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative w-full sm:w-56">
                    <Search className="w-3.5 h-3.5 text-solar-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={glossaryQuery}
                      onChange={(e) => setGlossaryQuery(e.target.value)}
                      placeholder="Filtrar término..."
                      aria-label="Filtrar términos del glosario"
                      className="w-full rounded-lg border border-solar-border bg-solar-canvas pl-8 pr-3 py-1.5 text-xs text-solar-navy focus:bg-solar-surface focus:border-solar-teal focus:outline-none"
                    />
                  </div>
                  <select
                    value={glossaryCategory}
                    onChange={(e) => setGlossaryCategory(e.target.value)}
                    aria-label="Categoría del glosario"
                    className="rounded-lg border border-solar-border bg-solar-canvas px-2.5 py-1.5 text-xs font-medium text-solar-navy focus:border-solar-teal focus:outline-none"
                  >
                    {[
                      'Todas',
                      'Bioquímica',
                      'Endocrinología',
                      'Laboratorio',
                      'Inmunología',
                      'Metodología',
                    ].map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredGlossary.map((item) => {
                  const src = getVerifiedSourceById(item.sourceId);
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-solar-border bg-solar-canvas/50 p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-solar-navy">
                          {item.term}
                        </h4>
                        <span className="text-[11px] font-semibold text-solar-cyan-text">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-solar-ink leading-relaxed">
                        {item.definition}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <EvidenceBadge classification={item.classification} />
                        {src && (
                          <span className="text-[11px] text-solar-ink-muted">
                            {src.institution}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Referencias bibliográficas verificables (LIBRARY_RESOURCES) */}
            <section className="bg-solar-surface rounded-2xl border border-solar-border p-5 sm:p-6 shadow-xs space-y-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-solar-navy">
                  Referencias bibliográficas verificables (Biblioteca científica)
                </h3>
                <p className="text-xs sm:text-sm text-solar-ink">
                  Fuentes reales utilizadas en Academia científica con DOI, PMID
                  y enlaces directos a organismos e índices oficiales.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {LIBRARY_RESOURCES.map((res) => (
                  <article
                    key={res.id}
                    className="rounded-xl border border-solar-border p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-solar-teal-text">
                        {res.institution} · {res.year}
                      </p>
                      <h4 className="text-sm font-bold text-solar-navy leading-snug">
                        {res.title}
                      </h4>
                      <p className="text-[11px] font-mono text-solar-ink-muted">
                        {res.identifierLabel}
                      </p>
                      <p className="text-xs text-solar-ink leading-relaxed pt-1">
                        {res.keyTakeaway}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-solar-divider flex items-center justify-between gap-2">
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-solar-teal-text hover:text-solar-navy"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Verificar fuente</span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          onAskInChat(
                            res.chatPrompt,
                            'Referencia desde Academia científica'
                          )
                        }
                        className="text-xs font-medium text-solar-ink hover:text-solar-navy"
                      >
                        Consultar en Chat →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* D. EVALUACIONES */}
        {activeTab === 'evaluations' && (
          <div className="space-y-6">
            <section className="bg-solar-surface rounded-2xl border border-solar-border p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-solar-navy">
                    Evaluación de conocimientos y casos clínicos educativos
                  </h3>
                  <p className="text-xs sm:text-sm text-solar-ink">
                    Cuestionarios de selección múltiple y casos clínicos
                    académicos con retroalimentación científica inmediata al
                    finalizar.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={quizScope}
                    onChange={(e) => handleSelectQuizScope(e.target.value)}
                    aria-label="Seleccionar alcance de evaluación"
                    className="rounded-lg border border-solar-border bg-solar-canvas px-3 py-2 text-xs sm:text-sm font-medium text-solar-navy focus:border-solar-teal focus:outline-none"
                  >
                    <option value="all">
                      Evaluación integral ({ACADEMY_QUESTIONS.length} preguntas)
                    </option>
                    {ACADEMY_COURSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        Curso 0{c.number}: {c.title}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-solar-border bg-solar-surface text-xs font-semibold text-solar-navy hover:bg-solar-canvas transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Repetir evaluación</span>
                  </button>
                </div>
              </div>

              {quizSubmitted && (
                <div className="rounded-xl border border-solar-teal/40 bg-solar-teal-soft p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-solar-teal-text">
                      Resultado de la evaluación
                    </p>
                    <p className="text-xl font-bold text-solar-navy font-mono tabular-nums">
                      {correctCount} / {activeQuestions.length} respuestas
                      correctas (
                      {Math.round(
                        (correctCount / Math.max(1, activeQuestions.length)) *
                          100
                      )}
                      %)
                    </p>
                    <p className="text-xs text-solar-ink">
                      Revisa la retroalimentación debajo de cada pregunta o
                      repite el cuestionario cuando desees reforzar algún tema.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-solar-navy text-white text-xs font-semibold hover:bg-solar-navy-mid transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reintentar cuestionario</span>
                  </button>
                </div>
              )}

              <div className="space-y-4">
                {activeQuestions.map((q, idx) => {
                  const chosen = selectedAnswers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  const src = getVerifiedSourceById(q.sourceId);

                  return (
                    <article
                      key={q.id}
                      className="rounded-xl border border-solar-border bg-solar-canvas/45 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-mono font-semibold text-solar-teal-text">
                          Pregunta {idx + 1} ·{' '}
                          {q.type === 'clinical_case'
                            ? 'Caso clínico educativo'
                            : 'Selección múltiple'}
                        </span>
                        <EvidenceBadge classification={q.classification} />
                      </div>

                      {q.caseScenario && (
                        <div className="rounded-lg bg-solar-gold-soft/80 border border-solar-gold/40 p-3 text-xs sm:text-sm text-solar-navy leading-relaxed">
                          {q.caseScenario}
                        </div>
                      )}

                      <h4 className="text-sm sm:text-base font-bold text-solar-navy">
                        {q.question}
                      </h4>

                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          let optionStyle =
                            'bg-solar-surface border-solar-border text-solar-ink hover:border-solar-cyan';
                          if (quizSubmitted) {
                            if (optIdx === q.correctIndex) {
                              optionStyle =
                                'bg-solar-teal-soft border-solar-teal text-solar-navy font-semibold';
                            } else if (isSelected) {
                              optionStyle =
                                'bg-rose-50 border-rose-300 text-rose-900';
                            }
                          } else if (isSelected) {
                            optionStyle =
                              'bg-solar-navy border-solar-navy text-white font-semibold';
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: optIdx,
                                }))
                              }
                              className={`w-full text-left px-4 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2.5 ${optionStyle}`}
                            >
                              <span className="font-mono text-xs shrink-0 mt-0.5">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div
                          className={`rounded-lg border p-3.5 text-xs sm:text-sm leading-relaxed space-y-1.5 ${
                            isCorrect
                              ? 'bg-solar-teal-soft/80 border-solar-teal/40 text-solar-navy'
                              : 'bg-amber-50/90 border-amber-200 text-amber-950'
                          }`}
                        >
                          <p>
                            <strong>Retroalimentación:</strong>{' '}
                            {isCorrect ? q.feedbackCorrect : q.feedbackIncorrect}
                          </p>
                          {src && (
                            <p className="text-[11px] text-solar-ink-muted">
                              Base verificada: {src.institution} (
                              {src.identifierLabel})
                            </p>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {!quizSubmitted && (
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-solar-ink-muted font-mono tabular-nums">
                    Respondidas: {answeredCount} / {activeQuestions.length}
                  </p>
                  <button
                    type="button"
                    disabled={answeredCount < activeQuestions.length}
                    onClick={handleSubmitQuiz}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-solar-teal text-solar-navy text-sm font-semibold hover:bg-solar-teal-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Calificar evaluación</span>
                  </button>
                </div>
              )}
            </section>
          </div>
        )}

        {/* E. PROGRESO ACADÉMICO */}
        {activeTab === 'progress' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-solar-cyan/40 bg-solar-cyan-soft px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-solar-navy">
                <strong>Almacenamiento local transparente:</strong> Tu avance se
                guarda únicamente en este navegador (sin sincronización con un
                servidor ni cuentas de usuario).
              </p>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-solar-border bg-solar-surface text-xs font-semibold text-solar-navy hover:bg-solar-canvas whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reiniciar progreso local</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleResetAllProgress}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
                  >
                    Confirmar reinicio
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded-lg border border-solar-border bg-solar-surface text-xs font-medium text-solar-navy"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-solar-surface rounded-xl border border-solar-border p-4 shadow-xs">
                <p className="text-xs text-solar-ink-muted">Cursos iniciados</p>
                <p className="mt-1 text-2xl font-bold font-mono text-solar-navy tabular-nums">
                  {progress.startedCourseIds.length} / {ACADEMY_COURSES.length}
                </p>
              </div>
              <div className="bg-solar-surface rounded-xl border border-solar-border p-4 shadow-xs">
                <p className="text-xs text-solar-ink-muted">
                  Unidades completadas
                </p>
                <p className="mt-1 text-2xl font-bold font-mono text-solar-navy tabular-nums">
                  {completedUnitsCount} / {totalUnitsCount}
                </p>
              </div>
              <div className="bg-solar-surface rounded-xl border border-solar-border p-4 shadow-xs">
                <p className="text-xs text-solar-ink-muted">
                  Evaluaciones realizadas
                </p>
                <p className="mt-1 text-2xl font-bold font-mono text-solar-navy tabular-nums">
                  {progress.quizAttempts.length}
                </p>
              </div>
              <div className="bg-solar-surface rounded-xl border border-solar-border p-4 shadow-xs">
                <p className="text-xs text-solar-ink-muted">
                  Porcentaje de progreso
                </p>
                <p className="mt-1 text-2xl font-bold font-mono text-solar-teal-text tabular-nums">
                  {globalProgressPercent}%
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Desglose por curso */}
              <section className="bg-solar-surface rounded-2xl border border-solar-border p-5 shadow-xs space-y-4">
                <h3 className="text-base font-bold text-solar-navy">
                  Avance por curso
                </h3>
                <div className="space-y-3">
                  {ACADEMY_COURSES.map((course) => {
                    const done = course.units.filter((u) =>
                      progress.completedUnitIds.includes(u.id)
                    ).length;
                    const pct = Math.round((done / course.units.length) * 100);
                    return (
                      <div key={course.id} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-solar-navy">
                            0{course.number}. {course.title}
                          </span>
                          <span className="font-mono text-solar-ink-muted tabular-nums">
                            {done}/{course.units.length} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-solar-canvas overflow-hidden">
                          <div
                            className="h-full bg-solar-teal rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Historial de evaluaciones */}
              <section className="bg-solar-surface rounded-2xl border border-solar-border p-5 shadow-xs space-y-4">
                <h3 className="text-base font-bold text-solar-navy">
                  Historial de evaluaciones
                </h3>
                {progress.quizAttempts.length === 0 ? (
                  <p className="text-xs text-solar-ink-muted leading-relaxed">
                    Todavía no has completado evaluaciones. Accede a la pestaña
                    «Evaluaciones» para resolver cuestionarios de selección
                    múltiple y casos clínicos educativos.
                  </p>
                ) : (
                  <ul className="space-y-2.5">
                    {progress.quizAttempts.map((attempt, i) => (
                      <li
                        key={`${attempt.timestamp}-${i}`}
                        className="rounded-xl border border-solar-border bg-solar-canvas/60 p-3 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-solar-navy truncate">
                            {attempt.scopeLabel}
                          </p>
                          <p className="text-[11px] font-mono text-solar-ink-muted">
                            {formatTimestamp(attempt.timestamp)}
                          </p>
                        </div>
                        <span className="font-mono text-sm font-bold text-solar-teal-text tabular-nums shrink-0">
                          {attempt.score}/{attempt.total} ({attempt.percentage}%)
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

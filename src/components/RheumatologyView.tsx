import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FlaskConical,
  HeartHandshake,
  Info,
  Layers,
  MessageSquare,
  Microscope,
  RotateCcw,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import type { AppSection } from '../types/vitaminD';
import {
  IMMUNOLOGY_FOUNDATIONS,
  RHEUM_GLOSSARY,
  RHEUM_QUESTIONS,
  RHEUM_REFERENCES,
  RHEUMATIC_DISEASES,
  VITAMIN_D_IMMUNITY_TOPICS,
  getRheumReferenceById,
  type RheumaticDiseaseProfile,
} from '../data/rheumatologyData';
import { ScientificSolarBackground } from './ScientificSolarBackground';

import innateAdaptiveImg from '../assets/images/rheum_innate_adaptive_3d_1796079109354.jpg';
import vdrMechanismImg from '../assets/images/rheum_vdr_mechanism_3d_1796079110724.jpg';
import synovialAnatomyImg from '../assets/images/rheum_synovial_anatomy_3d_1796079109643.jpg';

interface RheumatologyViewProps {
  onNavigate: (section: AppSection) => void;
  onAskInChat: (prompt: string, contextTag?: string) => void;
}

type RheumatologyTab = 'foundations' | 'vitamin_d_immunity' | 'diseases' | 'resources';

const TABS: Array<{
  id: RheumatologyTab;
  label: string;
  shortLabel: string;
  icon: typeof Microscope;
}> = [
  {
    id: 'foundations',
    label: 'Fundamentos de inmunología',
    shortLabel: 'Inmunología',
    icon: Microscope,
  },
  {
    id: 'vitamin_d_immunity',
    label: 'Vitamina D e inmunidad',
    shortLabel: 'Vitamina D / VDR',
    icon: Sparkles,
  },
  {
    id: 'diseases',
    label: 'Enfermedades reumatológicas',
    shortLabel: 'Enfermedades (7)',
    icon: Stethoscope,
  },
  {
    id: 'resources',
    label: 'Recursos y evaluación',
    shortLabel: 'Recursos y casos',
    icon: BookMarked,
  },
];

const DISEASE_COMPARISON_SUMMARY: Array<{
  id: string;
  disease: string;
  criteria: string;
  keyLab: string;
  guideline: string;
  vitaminDKeyNote: string;
}> = [
  {
    id: 'les',
    disease: 'Lupus eritematoso sistémico (LES)',
    criteria: 'EULAR/ACR 2019 (ANA ≥1:80 obligatorio + ≥10 pts)',
    keyLab: 'ANA, anti-dsDNA, anti-Sm, C3/C4, proteína/creatinina orina',
    guideline: 'EULAR 2023 (HCQ universal, minimizar corticoides)',
    vitaminDKeyNote: 'Fotoprotección estricta y corticoides reducen 25(OH)D; no sustituye HCQ',
  },
  {
    id: 'ar',
    disease: 'Artritis reumatoide (AR)',
    criteria: 'ACR/EULAR 2010 (≥6/10 pts + sinovitis clínica)',
    keyLab: 'Anti-CCP (ACPA), Factor Reumatoide, PCR, VSG',
    guideline: 'EULAR 2022 (Metotrexato 1.ª línea, treat-to-target)',
    vitaminDKeyNote: 'VITAL mostró menor incidencia durante toma activa, atenuada al suspender',
  },
  {
    id: 'esclerosis-sistemica',
    disease: 'Esclerosis sistémica (ES)',
    criteria: 'ACR/EULAR 2013 (engrosamiento proximal MCF o ≥9 pts)',
    keyLab: 'Anti-Scl-70, anti-centrómero, anti-ARN pol III, capilaroscopía',
    guideline: 'EULAR 2023 (manejo por órgano: vascular, EPI, HAP, renal)',
    vitaminDKeyNote: 'Fibrosis cutánea y malabsorción GI condicionan déficit secundario',
  },
  {
    id: 'sjogren',
    disease: 'Síndrome de Sjögren (SSp)',
    criteria: 'ACR/EULAR 2016 (≥4 pts con síntomas secos o ESSDAI)',
    keyLab: 'Anti-SSA/Ro, biopsia labial (focus ≥1), Schirmer, OSS',
    guideline: 'EULAR 2020 (manejo tópico de sequedad + sistémico según ESSDAI)',
    vitaminDKeyNote: 'Evidencia limitada; ausencia de ECA que prueben mejoría glandular',
  },
  {
    id: 'espondiloartritis',
    disease: 'Espondiloartritis (EspA)',
    criteria: 'ASAS 2009 (brazo imagen RM/Rx o brazo clínico HLA-B27)',
    keyLab: 'HLA-B27 orientativo, PCR/VSG, RM sacroilíaca STIR',
    guideline: 'ASAS-EULAR 2022 (ejercicio, AINE, anti-TNF/anti-IL-17/JAKi)',
    vitaminDKeyNote: 'Sin prueba de freno radiográfico; relevante en salud ósea y EII asociada',
  },
  {
    id: 'vasculitis',
    disease: 'Vasculitis sistémicas (AAV)',
    criteria: 'ACR/EULAR 2022 (solo tras diagnóstico clínico de vasculitis)',
    keyLab: 'c-ANCA/PR3, p-ANCA/MPO, sedimento urinario, biopsia',
    guideline: 'EULAR 2022 (rituximab/ciclofosfamida + reducción corticoides)',
    vitaminDKeyNote: 'Disfunción renal y corticoides alteran eje mineral; sin rol inmunosupresor',
  },
  {
    id: 'miopatias-inflamatorias',
    disease: 'Miopatías inflamatorias (MII)',
    criteria: 'EULAR/ACR 2017 (puntuación probabilística +/- biopsia)',
    keyLab: 'CK, aldolasa, panel MSA (Jo-1, MDA5, TIF1γ), EMG/biopsia',
    guideline: 'Consensos actuales (corticoides + ahorradores / IGIV)',
    vitaminDKeyNote: 'Diferenciar debilidad proximal de MII (CK alta) vs. osteomalacia (CK normal)',
  },
];

export function RheumatologyView({
  onNavigate,
  onAskInChat,
}: RheumatologyViewProps) {
  const [activeTab, setActiveTab] = useState<RheumatologyTab>('foundations');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>(
    RHEUMATIC_DISEASES[0].id
  );
  const [diagramLayer, setDiagramLayer] = useState<'endocrine' | 'immune' | 'confounders'>('immune');

  // Glosario
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('Todas');

  // Cuestionario y casos clínicos
  const [questionFilter, setQuestionFilter] = useState<'all' | 'multiple_choice' | 'clinical_case'>('all');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const selectedDisease: RheumaticDiseaseProfile = useMemo(
    () =>
      RHEUMATIC_DISEASES.find((d) => d.id === selectedDiseaseId) ??
      RHEUMATIC_DISEASES[0],
    [selectedDiseaseId]
  );

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return RHEUM_GLOSSARY.filter((item) => {
      const catMatch =
        glossaryCategory === 'Todas' || item.category === glossaryCategory;
      const textMatch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [glossaryCategory, glossaryQuery]);

  const visibleQuestions = useMemo(() => {
    if (questionFilter === 'all') return RHEUM_QUESTIONS;
    return RHEUM_QUESTIONS.filter((q) => q.type === questionFilter);
  }, [questionFilter]);

  const answeredVisibleCount = visibleQuestions.filter(
    (q) => typeof selectedAnswers[q.id] === 'number'
  ).length;

  const quizScore = useMemo(() => {
    if (!quizSubmitted) return 0;
    return visibleQuestions.reduce(
      (acc, q) => (selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
  }, [quizSubmitted, selectedAnswers, visibleQuestions]);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="relative h-full overflow-y-auto bg-solar-canvas">
      <ScientificSolarBackground variant="subtle" />

      {/* Encabezado académico institucional SCIENTIFIC SOLAR */}
      <header className="relative z-10 bg-gradient-to-br from-[#0B1F33] via-solar-navy to-[#153A5C] text-white border-b border-solar-navy-mid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-solar-gold">
                <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Módulo académico especializado</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Reumatología e inmunología
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Fundamentos de inmunidad, señalización celular del receptor VDR y fichas clínicas basadas en guías EULAR, ACR y ASAS con análisis crítico de la evidencia sobre vitamina D.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('metabolism')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
              >
                <Activity className="w-4 h-4 text-solar-cyan" aria-hidden="true" />
                <span>Metabolismo D</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onAskInChat(
                    'Resume la diferencia entre el papel inmunomodulador experimental del calcitriol vía VDR y la evidencia clínica real (como VITAL) en enfermedades reumatológicas.',
                    'Módulo Reumatología e inmunología'
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-solar-teal hover:bg-solar-teal-hover text-solar-navy text-xs sm:text-sm font-semibold transition-colors shadow-xs"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Consultar en Chat científico</span>
              </button>
            </div>
          </div>

          {/* Aviso médico educativo explícito */}
          <div
            role="note"
            className="rounded-xl bg-white/10 border border-solar-gold/35 px-4 py-3 flex items-start gap-3 text-xs text-slate-100"
          >
            <ShieldAlert
              className="w-4 h-4 text-solar-gold shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="text-white">Propósito estrictamente académico:</strong>{' '}
              Los contenidos sobre enfermedades autoinmunes y vitamina D no generan diagnósticos individuales ni prescriben esquemas terapéuticos. Los criterios de clasificación citados (EULAR/ACR/ASAS) no sustituyen la evaluación presencial en reumatología.
            </p>
          </div>

          {/* Barra de navegación interna por pestañas */}
          <nav
            aria-label="Secciones de Reumatología e inmunología"
            className="flex flex-wrap gap-2 pt-1"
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
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan ${
                    isActive
                      ? 'bg-solar-teal text-solar-navy shadow-xs'
                      : 'bg-white/10 text-slate-100 hover:bg-white/15 border border-white/15'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Contenido principal de la pestaña activa */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-8">
        {/* ================================================================
            PESTAÑA A: FUNDAMENTOS DE INMUNOLOGÍA
        ================================================================ */}
        {activeTab === 'foundations' && (
          <section aria-labelledby="immunology-foundations-heading" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-solar-surface rounded-2xl border border-solar-border overflow-hidden shadow-xs">
              <div className="lg:col-span-5 relative min-h-[220px] bg-solar-navy">
                <img
                  src={innateAdaptiveImg}
                  alt="Ilustración médica 3D de inmunidad innata y adaptativa con macrófagos, células dendríticas, linfocitos T, linfocitos B y anticuerpos"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-solar-teal-text">
                    <Microscope className="w-3.5 h-3.5" aria-hidden="true" />
                    Sección A · Fundamentos fisiológicos
                  </span>
                  <h3
                    id="immunology-foundations-heading"
                    className="text-xl sm:text-2xl font-bold text-solar-navy tracking-tight"
                  >
                    Arquitectura del sistema inmunitario y tolerancia
                  </h3>
                  <p className="text-sm text-solar-ink leading-relaxed">
                    La comprensión rigurosa de las enfermedades reumatológicas autoinmunes requiere distinguir cómo cooperan las barreras innatas, el reconocimiento específico de linfocitos T y B, las redes de citocinas y los mecanismos de tolerancia central y periférica cuya ruptura precede a la clínica.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('vitamin_d_immunity')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-solar-navy text-white hover:bg-solar-navy-mid text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Explorar Vitamina D e inmunidad</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('diseases')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-solar-border bg-solar-canvas hover:bg-solar-divider text-solar-navy text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Ir a fichas de enfermedades (7)</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {IMMUNOLOGY_FOUNDATIONS.map((pillar, index) => (
                <article
                  key={pillar.id}
                  className="bg-solar-surface rounded-2xl border border-solar-border p-6 flex flex-col justify-between gap-4 shadow-xs hover:border-solar-cyan/70 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-solar-cyan-text">
                          Pilar 0{index + 1}
                        </span>
                        <h4 className="text-lg font-bold text-solar-navy mt-0.5">
                          {pillar.title}
                        </h4>
                        <p className="text-xs font-medium text-solar-ink-muted mt-0.5">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-solar-ink leading-relaxed">
                      {pillar.summary}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {pillar.keyElements.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-solar-ink leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-solar-teal shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-solar-cyan-soft border border-solar-cyan/30 p-3.5 text-xs text-solar-navy leading-relaxed">
                    <span className="font-semibold text-solar-cyan-text block mb-0.5">
                      Relevancia en reumatología:
                    </span>
                    {pillar.clinicalRelevance}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ================================================================
            PESTAÑA B: VITAMINA D E INMUNIDAD
        ================================================================ */}
        {activeTab === 'vitamin_d_immunity' && (
          <section aria-labelledby="vitamin-d-immunity-heading" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-solar-surface rounded-2xl border border-solar-border overflow-hidden shadow-xs">
              <div className="lg:col-span-5 relative min-h-[220px] bg-solar-navy">
                <img
                  src={vdrMechanismImg}
                  alt="Ilustración molecular 3D de conversión intracelular de 25(OH)D a calcitriol mediante CYP27B1 y unión del complejo VDR-RXR sobre elementos VDRE del ADN"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-solar-teal-text">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Sección B · Mecanismos intracelulares y evidencia
                  </span>
                  <h3
                    id="vitamin-d-immunity-heading"
                    className="text-xl sm:text-2xl font-bold text-solar-navy tracking-tight"
                  >
                    Eje intracrino CYP27B1 – Calcitriol – Receptor VDR en inmunidad
                  </h3>
                  <p className="text-sm text-solar-ink leading-relaxed">
                    Las células inmunitarias expresan tanto la enzima activadora{' '}
                    <strong className="text-solar-navy">CYP27B1</strong> como el receptor nuclear{' '}
                    <strong className="text-solar-navy">VDR</strong>. A diferencia del eje endocrino renal calcio-fósforo, la síntesis local de calcitriol responde a estímulos inmunitarios (TLR, IFN-γ). Esta sección separa con rigor la biología experimental de los hallazgos confirmados en ensayos clínicos aleatorizados.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('metabolism')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-solar-teal hover:bg-solar-teal-hover text-solar-navy text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Activity className="w-4 h-4" aria-hidden="true" />
                    <span>Repasar eje endocrino renal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('resources')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-solar-border bg-solar-canvas hover:bg-solar-divider text-solar-navy text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Ver diagrama renal vs. inmunitario</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {VITAMIN_D_IMMUNITY_TOPICS.map((topic, idx) => (
                <article
                  key={topic.id}
                  className="bg-solar-surface rounded-2xl border border-solar-border p-6 flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-base sm:text-lg font-bold text-solar-navy leading-snug">
                        {idx + 1}. {topic.title}
                      </h4>
                    </div>

                    <p className="text-sm text-solar-ink leading-relaxed">
                      {topic.mechanism}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {topic.cellularTargets.map((target) => (
                        <span
                          key={target}
                          className="px-2.5 py-1 rounded-lg bg-solar-canvas border border-solar-border text-[11px] font-semibold text-solar-navy"
                        >
                          {target}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-solar-gold-soft border border-solar-gold/40 p-3.5 text-xs text-solar-navy leading-relaxed flex items-start gap-2.5">
                    <Info
                      className="w-4 h-4 text-solar-gold-text shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{topic.evidenceNote}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ================================================================
            PESTAÑAS C, D y E: ENFERMEDADES REUMATOLÓGICAS + VITAMINA D
        ================================================================ */}
        {activeTab === 'diseases' && (
          <section aria-labelledby="rheumatic-diseases-heading" className="space-y-6">
            {/* Banner y selector de las 7 enfermedades */}
            <div className="bg-solar-surface rounded-2xl border border-solar-border overflow-hidden shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-4 relative min-h-[190px] bg-solar-navy">
                  <img
                    src={synovialAnatomyImg}
                    alt="Ilustración anatómica 3D de articulación sinovial y microvasculatura en enfermedades reumatológicas autoinmunes"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="lg:col-span-8 p-6 space-y-4">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-solar-teal-text">
                      <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                      Secciones C, D y E · 7 fichas clínicas académicas
                    </span>
                    <h3
                      id="rheumatic-diseases-heading"
                      className="text-xl sm:text-2xl font-bold text-solar-navy tracking-tight"
                    >
                      Enfermedades reumatológicas y relación con vitamina D
                    </h3>
                    <p className="text-sm text-solar-ink">
                      Selecciona una patología para revisar su fisiopatología, criterios de clasificación frente al diagnóstico clínico, pautas de guías oficiales y análisis crítico de evidencia sobre 25(OH)D.
                    </p>
                  </div>

                  {/* Botones de selección de las 7 enfermedades */}
                  <div
                    role="tablist"
                    aria-label="Selector de enfermedades reumatológicas"
                    className="flex flex-wrap gap-2 pt-1"
                  >
                    {RHEUMATIC_DISEASES.map((disease) => {
                      const active = disease.id === selectedDisease.id;
                      return (
                        <button
                          key={disease.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedDiseaseId(disease.id)}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                            active
                              ? 'bg-solar-navy text-white border-solar-navy shadow-xs'
                              : 'bg-solar-canvas text-solar-navy border-solar-border hover:bg-solar-teal-soft hover:border-solar-teal/40'
                          }`}
                        >
                          <span>{disease.name}</span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              active
                                ? 'bg-solar-teal text-solar-navy'
                                : 'bg-white text-solar-ink-muted border border-solar-border'
                            }`}
                          >
                            {disease.acronym}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Ficha completa de la enfermedad seleccionada */}
            <article className="space-y-5">
              {/* Cabecera de ficha */}
              <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="text-xl sm:text-2xl font-bold text-solar-navy">
                      {selectedDisease.name}
                    </h4>
                    <span className="px-2.5 py-0.5 rounded-lg bg-solar-teal-soft border border-solar-teal/35 text-xs font-bold text-solar-teal-text">
                      {selectedDisease.acronym}
                    </span>
                  </div>
                  <p className="text-sm text-solar-ink mt-2 leading-relaxed max-w-4xl">
                    {selectedDisease.definicion}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAskInChat(
                      `Explica la fisiopatología de ${selectedDisease.name} (${selectedDisease.acronym}), sus guías clínicas vigentes y qué evidencia real existe sobre 25(OH)D y vitamina D en esta enfermedad.`,
                      `Ficha: ${selectedDisease.name}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-solar-teal hover:bg-solar-teal-hover text-solar-navy text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Profundizar en Chat</span>
                </button>
              </div>

              {/* Epidemiología y Fisiopatología */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-2.5 shadow-xs">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-solar-navy">
                    Epidemiología
                  </h5>
                  <p className="text-sm text-solar-ink leading-relaxed">
                    {selectedDisease.epidemiologia}
                  </p>
                </div>

                <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-2.5 shadow-xs">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-solar-navy">
                    Fisiopatología inmunológica
                  </h5>
                  <p className="text-sm text-solar-ink leading-relaxed">
                    {selectedDisease.fisiopatologia}
                  </p>
                </div>
              </div>

              {/* Manifestaciones clínicas + Pruebas de laboratorio */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-3 shadow-xs">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-solar-navy">
                    Manifestaciones clínicas principales
                  </h5>
                  <ul className="space-y-2">
                    {selectedDisease.manifestacionesClinicas.map((manif) => (
                      <li
                        key={manif}
                        className="flex items-start gap-2.5 text-sm text-solar-ink leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-solar-teal shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{manif}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2">
                    <FlaskConical
                      className="w-4 h-4 text-solar-cyan-text"
                      aria-hidden="true"
                    />
                    <h5 className="text-sm font-bold uppercase tracking-wider text-solar-navy">
                      Pruebas de laboratorio y estudio complementario
                    </h5>
                  </div>
                  <ul className="space-y-2">
                    {selectedDisease.pruebasLaboratorio.map((test) => (
                      <li
                        key={test}
                        className="flex items-start gap-2.5 text-sm text-solar-ink leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-solar-cyan-text shrink-0 mt-2" />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* BLOQUE CRÍTICO: CRITERIOS DE CLASIFICACIÓN VS. DIAGNÓSTICO CLÍNICO */}
              <div className="bg-solar-surface rounded-2xl border-2 border-solar-cyan/50 p-6 space-y-4 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <Scale className="w-5 h-5 text-solar-cyan-text shrink-0" aria-hidden="true" />
                  <h5 className="text-base sm:text-lg font-bold text-solar-navy">
                    Criterios de clasificación vs. Diagnóstico clínico médico
                  </h5>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 rounded-xl bg-solar-canvas border border-solar-border p-4 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-solar-cyan-text">
                      {selectedDisease.criteriosClasificacion.guidelineLabel}
                    </p>
                    <ul className="space-y-2">
                      {selectedDisease.criteriosClasificacion.keyCriteria.map((crit) => (
                        <li
                          key={crit}
                          className="flex items-start gap-2 text-xs sm:text-sm text-solar-ink leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-solar-teal shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{crit}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 rounded-lg bg-solar-gold-soft border border-solar-gold/45 p-3 text-xs text-solar-navy leading-relaxed">
                      <strong>Distinción metodológica:</strong>{' '}
                      {selectedDisease.criteriosClasificacion.distinctionNote}
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-xl bg-solar-cyan-soft border border-solar-cyan/35 p-4 space-y-2.5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-solar-navy">
                        Diagnóstico clínico médico (práctica asistencial)
                      </p>
                      <p className="text-xs sm:text-sm text-solar-ink leading-relaxed">
                        {selectedDisease.diagnosticoClinico}
                      </p>
                    </div>
                    <p className="text-[11px] font-medium text-solar-cyan-text pt-2 border-t border-solar-cyan/25">
                      Los criterios clasificatorios garantizan especificidad en estudios clínicos; nunca reemplazan el juicio diagnóstico individual.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tratamiento según guías oficiales + Pronóstico */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8 bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-3 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="text-sm font-bold uppercase tracking-wider text-solar-navy">
                      Tratamiento según guías oficiales
                    </h5>
                    <span className="px-2.5 py-1 rounded-lg bg-solar-teal-soft border border-solar-teal/35 text-[11px] font-semibold text-solar-teal-text">
                      {selectedDisease.tratamientoGuias.guidelineLabel}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {selectedDisease.tratamientoGuias.principles.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2.5 text-sm text-solar-ink leading-relaxed"
                      >
                        <ShieldCheck
                          className="w-4 h-4 text-solar-teal shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-xl bg-solar-canvas border border-solar-border p-3 text-xs text-solar-ink-muted flex items-start gap-2">
                    <Info className="w-4 h-4 text-solar-navy shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{selectedDisease.tratamientoGuias.educationalNotice}</span>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-2.5 shadow-xs">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-solar-navy">
                    Pronóstico y seguimiento
                  </h5>
                  <p className="text-sm text-solar-ink leading-relaxed">
                    {selectedDisease.pronostico}
                  </p>
                </div>
              </div>

              {/* SECCIÓN E: RELACIÓN CON VITAMINA D (5 SUBDIMENSIONES) */}
              <div className="bg-gradient-to-br from-[#F8FCFD] to-[#EEF7F9] rounded-2xl border border-solar-teal/40 p-6 space-y-4 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-solar-teal-text">
                      Sección E · Análisis crítico de evidencia
                    </span>
                    <h5 className="text-lg font-bold text-solar-navy">
                      Relación con vitamina D en {selectedDisease.name}
                    </h5>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-solar-gold-soft border border-solar-gold/50 text-[11px] font-semibold text-solar-gold-text self-start sm:self-center">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>No sustituye terapias inmunosupresoras</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-solar-surface rounded-xl border border-solar-border p-4 space-y-1.5">
                    <h6 className="text-xs font-bold uppercase tracking-wider text-solar-navy">
                      1. Concentraciones de 25(OH)D
                    </h6>
                    <p className="text-xs sm:text-sm text-solar-ink leading-relaxed">
                      {selectedDisease.relacionVitaminaD.concentraciones25OHD}
                    </p>
                  </div>

                  <div className="bg-solar-surface rounded-xl border border-solar-border p-4 space-y-1.5">
                    <h6 className="text-xs font-bold uppercase tracking-wider text-solar-navy">
                      2. Mecanismos fisiopatológicos
                    </h6>
                    <p className="text-xs sm:text-sm text-solar-ink leading-relaxed">
                      {selectedDisease.relacionVitaminaD.mecanismosFisiopatologicos}
                    </p>
                  </div>

                  <div className="bg-solar-surface rounded-xl border border-solar-border p-4 space-y-1.5">
                    <h6 className="text-xs font-bold uppercase tracking-wider text-solar-navy">
                      3. Asociaciones observacionales
                    </h6>
                    <p className="text-xs sm:text-sm text-solar-ink leading-relaxed">
                      {selectedDisease.relacionVitaminaD.asociacionesObservacionales}
                    </p>
                  </div>

                  <div className="bg-solar-surface rounded-xl border border-solar-border p-4 space-y-1.5">
                    <h6 className="text-xs font-bold uppercase tracking-wider text-solar-navy">
                      4. Ensayos clínicos reales
                    </h6>
                    <p className="text-xs sm:text-sm text-solar-ink leading-relaxed">
                      {selectedDisease.relacionVitaminaD.ensayosClinicos}
                    </p>
                  </div>
                </div>

                <div className="bg-solar-gold-soft rounded-xl border border-solar-gold/50 p-4 space-y-1">
                  <h6 className="text-xs font-bold uppercase tracking-wider text-solar-gold-text">
                    5. Limitaciones metodológicas y límites terapéuticos
                  </h6>
                  <p className="text-xs sm:text-sm text-solar-navy leading-relaxed">
                    {selectedDisease.relacionVitaminaD.limitacionesEvidencia}
                  </p>
                </div>
              </div>

              {/* Referencias verificadas específicas de la enfermedad */}
              <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-3 shadow-xs">
                <h5 className="text-sm font-bold uppercase tracking-wider text-solar-navy">
                  Referencias bibliográficas verificadas — {selectedDisease.acronym}
                </h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedDisease.referenceIds.map((refId) => {
                    const ref = getRheumReferenceById(refId);
                    if (!ref) return null;
                    return (
                      <a
                        key={ref.id}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group rounded-xl border border-solar-border bg-solar-canvas/70 hover:bg-solar-teal-soft/50 hover:border-solar-teal/50 p-3.5 transition-colors flex flex-col justify-between gap-2"
                      >
                        <div className="space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[11px] font-bold text-solar-teal-text">
                              {ref.organizationOrAuthors} · {ref.yearAndVersion}
                            </span>
                            <ExternalLink
                              className="w-3.5 h-3.5 text-solar-ink-muted group-hover:text-solar-navy shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="text-xs font-semibold text-solar-navy leading-snug">
                            {ref.title}
                          </p>
                        </div>
                        <p className="text-[11px] font-mono text-solar-ink-muted">
                          {ref.identifier}
                        </p>
                      </a>
                    );
                  })}
                </div>
              </div>
            </article>
          </section>
        )}

        {/* ================================================================
            PESTAÑA F: RECURSOS, DIAGRAMAS, TABLAS, GLOSARIO Y EVALUACIÓN
        ================================================================ */}
        {activeTab === 'resources' && (
          <section aria-labelledby="rheum-resources-heading" className="space-y-8">
            {/* 1. Diagrama fisiopatológico interactivo */}
            <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-5 shadow-xs">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-solar-teal-text">
                    Sección F · Diagrama fisiopatológico integrado
                  </span>
                  <h3
                    id="rheum-resources-heading"
                    className="text-xl font-bold text-solar-navy mt-0.5"
                  >
                    Eje renal endocrino vs. Eje inmunológico VDR y causalidad inversa
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'endocrine' as const, label: '1. Eje renal clásico' },
                    { id: 'immune' as const, label: '2. Eje inmunológico local' },
                    { id: 'confounders' as const, label: '3. Causalidad inversa' },
                  ].map((layer) => (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setDiagramLayer(layer.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                        diagramLayer === layer.id
                          ? 'bg-solar-navy text-white border-solar-navy'
                          : 'bg-solar-canvas text-solar-navy border-solar-border hover:bg-solar-teal-soft'
                      }`}
                    >
                      {layer.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-7 bg-solar-canvas rounded-xl border border-solar-border p-4 overflow-x-auto">
                  <svg
                    viewBox="0 0 680 270"
                    className="w-full min-w-[520px] h-auto"
                    role="img"
                    aria-label="Diagrama comparativo de activación renal endocrina y activación inmunológica extrarrenal de la vitamina D"
                  >
                    {/* Nodo Sustrato */}
                    <rect
                      x="20"
                      y="98"
                      width="150"
                      height="74"
                      rx="12"
                      fill="#102A43"
                    />
                    <text x="95" y="128" textAnchor="middle" fill="#F4B942" fontSize="12" fontWeight="700">
                      25(OH)D sérica
                    </text>
                    <text x="95" y="148" textAnchor="middle" fill="#E2E8F0" fontSize="10.5">
                      Sustrato circulante
                    </text>

                    {/* Flechas */}
                    <path d="M 170 116 L 245 64" stroke="#36C5D8" strokeWidth="2.5" fill="none" />
                    <path d="M 170 154 L 245 204" stroke="#00AFA0" strokeWidth="2.5" fill="none" />

                    {/* Rama superior: Eje endocrino renal */}
                    <rect
                      x="248"
                      y="22"
                      width="195"
                      height="82"
                      rx="12"
                      fill={diagramLayer === 'endocrine' ? '#EBF9FB' : '#FFFFFF'}
                      stroke={diagramLayer === 'endocrine' ? '#0E7490' : '#D9E4EA'}
                      strokeWidth={diagramLayer === 'endocrine' ? '2.5' : '1.5'}
                    />
                    <text x="345" y="48" textAnchor="middle" fill="#102A43" fontSize="12" fontWeight="700">
                      Riñón (CYP27B1 renal)
                    </text>
                    <text x="345" y="66" textAnchor="middle" fill="#334E68" fontSize="10.5">
                      Regulada por PTH ↑ y FGF23 ↓
                    </text>
                    <text x="345" y="84" textAnchor="middle" fill="#0E7490" fontSize="10" fontWeight="600">
                      Calcitriol sistémico (calcio/hueso)
                    </text>

                    {/* Rama inferior: Eje inmunitario */}
                    <rect
                      x="248"
                      y="164"
                      width="195"
                      height="82"
                      rx="12"
                      fill={diagramLayer === 'immune' ? '#E6F7F5' : '#FFFFFF'}
                      stroke={diagramLayer === 'immune' ? '#007A70' : '#D9E4EA'}
                      strokeWidth={diagramLayer === 'immune' ? '2.5' : '1.5'}
                    />
                    <text x="345" y="190" textAnchor="middle" fill="#102A43" fontSize="12" fontWeight="700">
                      Macrófago / CD (CYP27B1)
                    </text>
                    <text x="345" y="208" textAnchor="middle" fill="#334E68" fontSize="10.5">
                      Inducida por TLR e IFN-γ
                    </text>
                    <text x="345" y="226" textAnchor="middle" fill="#007A70" fontSize="10" fontWeight="600">
                      Acción paracrina vía VDR–RXR
                    </text>

                    {/* Efectos / Confusores */}
                    <path d="M 443 64 L 495 64" stroke="#36C5D8" strokeWidth="2" fill="none" />
                    <path d="M 443 204 L 495 204" stroke="#00AFA0" strokeWidth="2" fill="none" />

                    <rect
                      x="496"
                      y="22"
                      width="164"
                      height="82"
                      rx="12"
                      fill={diagramLayer === 'confounders' ? '#FEF8EA' : '#FFFFFF'}
                      stroke={diagramLayer === 'confounders' ? '#F4B942' : '#D9E4EA'}
                      strokeWidth={diagramLayer === 'confounders' ? '2.5' : '1.5'}
                    />
                    <text x="578" y="48" textAnchor="middle" fill="#102A43" fontSize="11.5" fontWeight="700">
                      Confusores clínicos
                    </text>
                    <text x="578" y="66" textAnchor="middle" fill="#334E68" fontSize="10">
                      Fotoprotección (LES)
                    </text>
                    <text x="578" y="82" textAnchor="middle" fill="#334E68" fontSize="10">
                      Corticoides / Malabsorción
                    </text>

                    <rect
                      x="496"
                      y="164"
                      width="164"
                      height="82"
                      rx="12"
                      fill="#FFFFFF"
                      stroke="#D9E4EA"
                      strokeWidth="1.5"
                    />
                    <text x="578" y="190" textAnchor="middle" fill="#102A43" fontSize="11.5" fontWeight="700">
                      Respuesta inmune
                    </text>
                    <text x="578" y="208" textAnchor="middle" fill="#334E68" fontSize="10">
                      ↑ LL-37 / ↑ Treg (exp.)
                    </text>
                    <text x="578" y="224" textAnchor="middle" fill="#8A5A00" fontSize="10" fontWeight="600">
                      ECA aún limitados en AR/LES
                    </text>
                  </svg>
                </div>

                <div className="lg:col-span-5 rounded-xl bg-solar-canvas border border-solar-border p-5 space-y-2.5">
                  {diagramLayer === 'endocrine' && (
                    <>
                      <h4 className="text-sm font-bold text-solar-navy">
                        Capa 1: Eje endocrino renal clásico
                      </h4>
                      <p className="text-xs sm:text-sm text-solar-ink leading-relaxed">
                        En el túbulo proximal renal, la enzima CYP27B1 está estrictamente gobernada por PTH (estimuladora), FGF23 (inhibidor), calcio y fósforo para mantener la homeostasis mineral ósea sistémica.
                      </p>
                    </>
                  )}
                  {diagramLayer === 'immune' && (
                    <>
                      <h4 className="text-sm font-bold text-solar-navy">
                        Capa 2: Eje intracrino / paracrino inmunitario
                      </h4>
                      <p className="text-xs sm:text-sm text-solar-ink leading-relaxed">
                        Macrófagos y células dendríticas activan CYP27B1 ante señales microbianas (TLR) o citocinas (IFN-γ), generando calcitriol local que modula transcripción génica vía VDR–RXR en la sinapsis inmunitaria sin depender de PTH.
                      </p>
                    </>
                  )}
                  {diagramLayer === 'confounders' && (
                    <>
                      <h4 className="text-sm font-bold text-solar-navy">
                        Capa 3: Causalidad inversa en reumatología
                      </h4>
                      <p className="text-xs sm:text-sm text-solar-ink leading-relaxed">
                        Una 25(OH)D baja en pacientes reumatológicos suele ser consecuencia secundaria de fotoprotección estricta (LES/dermatomiositis), uso crónico de glucocorticoides, malabsorción intestinal (ES/EII) o menor exposición solar por dolor articular.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* 2. Tablas comparativas */}
            <div className="space-y-5">
              <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-4 shadow-xs">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-solar-teal-text" aria-hidden="true" />
                  <h4 className="text-lg font-bold text-solar-navy">
                    Tabla comparativa: 7 enfermedades reumatológicas y relación con vitamina D
                  </h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                    <thead>
                      <tr className="border-b border-solar-border bg-solar-canvas text-solar-navy">
                        <th className="py-3 px-3 font-bold">Enfermedad</th>
                        <th className="py-3 px-3 font-bold">Criterios de clasificación</th>
                        <th className="py-3 px-3 font-bold">Laboratorio clave</th>
                        <th className="py-3 px-3 font-bold">Guía terapéutica</th>
                        <th className="py-3 px-3 font-bold">Nota clave sobre vitamina D</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-solar-divider">
                      {DISEASE_COMPARISON_SUMMARY.map((row) => (
                        <tr key={row.id} className="hover:bg-solar-canvas/60 align-top">
                          <td className="py-3 px-3 font-semibold text-solar-navy">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDiseaseId(row.id);
                                setActiveTab('diseases');
                              }}
                              className="text-left hover:text-solar-teal-text underline decoration-solar-border underline-offset-2"
                            >
                              {row.disease}
                            </button>
                          </td>
                          <td className="py-3 px-3 text-solar-ink">{row.criteria}</td>
                          <td className="py-3 px-3 text-solar-ink">{row.keyLab}</td>
                          <td className="py-3 px-3 text-solar-ink">{row.guideline}</td>
                          <td className="py-3 px-3 text-solar-ink">{row.vitaminDKeyNote}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-4 shadow-xs">
                <h4 className="text-lg font-bold text-solar-navy">
                  Tabla comparativa: Activación renal endocrina vs. Activación inmunitaria extrarrenal
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                    <thead>
                      <tr className="border-b border-solar-border bg-solar-canvas text-solar-navy">
                        <th className="py-3 px-3 font-bold">Dimensión fisiológica</th>
                        <th className="py-3 px-3 font-bold">Eje endocrino renal</th>
                        <th className="py-3 px-3 font-bold">Eje inmunitario extrarrenal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-solar-divider text-solar-ink">
                      <tr>
                        <td className="py-3 px-3 font-semibold text-solar-navy">Tipo celular principal</td>
                        <td className="py-3 px-3">Células epiteliales del túbulo proximal renal</td>
                        <td className="py-3 px-3">Macrófagos activados y células dendríticas</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-semibold text-solar-navy">Estímulo de CYP27B1</td>
                        <td className="py-3 px-3">PTH alta, hipofosfatemia, hipocalcemia</td>
                        <td className="py-3 px-3">Ligandos TLR, PAMP microbianos, IFN-γ</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-semibold text-solar-navy">Retroalimentación negativa</td>
                        <td className="py-3 px-3">FGF23, hipercalcemia y calcitriol vía CYP24A1</td>
                        <td className="py-3 px-3">No frenada por PTH/FGF23; dependiente de sustrato 25(OH)D</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-semibold text-solar-navy">Alcance de acción</td>
                        <td className="py-3 px-3">Endocrino sistémico (intestino, hueso, paratiroides)</td>
                        <td className="py-3 px-3">Autocrino y paracrino en microambiente inflamatorio</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 3. Glosario académico */}
            <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-4 shadow-xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold text-solar-navy">
                    Glosario de inmunología, reumatología y VDR
                  </h4>
                  <p className="text-xs text-solar-ink-muted">
                    {RHEUM_GLOSSARY.length} conceptos fundamentales con enfoque metodológico y clínico.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-solar-ink-muted absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={glossaryQuery}
                      onChange={(e) => setGlossaryQuery(e.target.value)}
                      placeholder="Filtrar término..."
                      aria-label="Filtrar términos del glosario"
                      className="pl-9 pr-3 py-2 rounded-xl border border-solar-border bg-solar-canvas text-xs text-solar-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-solar-cyan"
                    />
                  </div>
                  {['Todas', 'Inmunología', 'Reumatología', 'Vitamina D y VDR'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGlossaryCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        glossaryCategory === cat
                          ? 'bg-solar-navy text-white border-solar-navy'
                          : 'bg-solar-canvas text-solar-navy border-solar-border hover:bg-solar-teal-soft'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredGlossary.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border border-solar-border bg-solar-canvas/55 p-4 space-y-1.5"
                  >
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-solar-teal-text">
                      {item.category}
                    </span>
                    <h5 className="text-sm font-bold text-solar-navy">{item.term}</h5>
                    <p className="text-xs text-solar-ink leading-relaxed">
                      {item.definition}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Cuestionario y casos clínicos educativos */}
            <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-5 shadow-xs">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="w-5 h-5 text-solar-teal-text" aria-hidden="true" />
                    <h4 className="text-lg font-bold text-solar-navy">
                      Cuestionario y casos clínicos educativos ({visibleQuestions.length} ítems)
                    </h4>
                  </div>
                  <p className="text-xs text-solar-ink-muted mt-0.5">
                    Autoevaluación formativa con retroalimentación sustentada en guías EULAR/ACR/ASAS y ensayo VITAL.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'all' as const, label: 'Todos (8)' },
                    { id: 'multiple_choice' as const, label: 'Teoría (4)' },
                    { id: 'clinical_case' as const, label: 'Casos clínicos (4)' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setQuestionFilter(f.id);
                        setQuizSubmitted(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        questionFilter === f.id
                          ? 'bg-solar-navy text-white border-solar-navy'
                          : 'bg-solar-canvas text-solar-navy border-solar-border hover:bg-solar-teal-soft'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {quizSubmitted && (
                <div className="rounded-xl bg-solar-teal-soft border border-solar-teal/45 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-solar-navy">
                      Resultado formativo: {quizScore} / {visibleQuestions.length} correctas (
                      {Math.round((quizScore / Math.max(1, visibleQuestions.length)) * 100)}%)
                    </p>
                    <p className="text-xs text-solar-ink mt-0.5">
                      Revisa cada explicación y su referencia científica verificada al pie de cada pregunta.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-solar-border text-xs font-semibold text-solar-navy hover:bg-solar-canvas self-start sm:self-center"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Repetir evaluación</span>
                  </button>
                </div>
              )}

              <div className="space-y-4">
                {visibleQuestions.map((q, index) => {
                  const chosen = selectedAnswers[q.id];
                  const isCorrect = quizSubmitted && chosen === q.correctIndex;
                  const ref = getRheumReferenceById(q.referenceId);

                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-solar-border bg-solar-canvas/45 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-solar-teal-text">
                          {q.type === 'clinical_case'
                            ? `Caso clínico educativo · Ítem ${index + 1}`
                            : `Pregunta conceptual · Ítem ${index + 1}`}
                        </span>
                      </div>

                      {q.caseScenario && (
                        <div className="rounded-lg bg-solar-cyan-soft border border-solar-cyan/35 p-3 text-xs sm:text-sm text-solar-navy leading-relaxed">
                          {q.caseScenario}
                        </div>
                      )}

                      <p className="text-sm font-semibold text-solar-navy leading-snug">
                        {q.question}
                      </p>

                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const showAsCorrect = quizSubmitted && optIdx === q.correctIndex;
                          const showAsWrong =
                            quizSubmitted && isSelected && optIdx !== q.correctIndex;

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() => handleSelectOption(q.id, optIdx)}
                              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors flex items-start gap-2.5 ${
                                showAsCorrect
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                                  : showAsWrong
                                    ? 'bg-rose-50 border-rose-400 text-rose-950'
                                    : isSelected
                                      ? 'bg-solar-teal-soft border-solar-teal text-solar-navy font-semibold'
                                      : 'bg-white border-solar-border text-solar-ink hover:border-solar-cyan'
                              }`}
                            >
                              <span className="font-mono text-xs font-bold shrink-0 mt-0.5">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div
                          className={`rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed border ${
                            isCorrect
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                              : 'bg-amber-50 border-amber-300 text-amber-950'
                          }`}
                        >
                          <p>
                            {isCorrect ? q.feedbackCorrect : q.feedbackIncorrect}
                          </p>
                          {ref && (
                            <p className="mt-1.5 text-[11px] font-medium">
                              Fuente verificada:{' '}
                              <a
                                href={ref.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline hover:opacity-80"
                              >
                                {ref.organizationOrAuthors} ({ref.yearAndVersion}) — {ref.identifier}
                              </a>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!quizSubmitted && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <span className="text-xs text-solar-ink-muted">
                    Respondidas: {answeredVisibleCount} de {visibleQuestions.length}
                  </span>
                  <button
                    type="button"
                    disabled={answeredVisibleCount === 0}
                    onClick={() => setQuizSubmitted(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-solar-teal hover:bg-solar-teal-hover disabled:opacity-50 disabled:cursor-not-allowed text-solar-navy text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Calificar evaluación</span>
                  </button>
                </div>
              )}
            </div>

            {/* 5. Referencias científicas verificadas completas */}
            <div className="bg-solar-surface rounded-2xl border border-solar-border p-6 space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-solar-teal-text" aria-hidden="true" />
                  <h4 className="text-lg font-bold text-solar-navy">
                    Bibliografía científica y guías oficiales verificadas ({RHEUM_REFERENCES.length})
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('library')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-solar-teal-text hover:text-solar-navy"
                >
                  <span>Abrir Biblioteca científica general</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {RHEUM_REFERENCES.map((ref) => (
                  <a
                    key={ref.id}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-solar-border bg-solar-canvas/60 hover:bg-solar-teal-soft/50 hover:border-solar-teal/50 p-4 transition-colors flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-bold text-solar-teal-text">
                          {ref.organizationOrAuthors} · {ref.yearAndVersion}
                        </span>
                        <ExternalLink
                          className="w-3.5 h-3.5 text-solar-ink-muted group-hover:text-solar-navy shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <h5 className="text-xs sm:text-sm font-bold text-solar-navy leading-snug">
                        {ref.title}
                      </h5>
                      <p className="text-xs text-solar-ink leading-relaxed">{ref.scope}</p>
                    </div>
                    <p className="text-[11px] font-mono text-solar-ink-muted pt-1 border-t border-solar-divider">
                      {ref.identifier}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

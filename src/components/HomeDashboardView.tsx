import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Database,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  MessageSquare,
  Search,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { AppSection, LibraryResource } from '../types/vitaminD';
import { LIBRARY_RESOURCES } from '../utils/vitaminDCalculations';
import { StaticMetabolismOverviewSvg } from './MetabolismIllustrations';

interface HomeDashboardViewProps {
  onNavigate: (section: AppSection) => void;
  onAskInChat: (prompt: string, contextTag?: string) => void;
}

interface DashboardModuleCard {
  id: AppSection;
  title: string;
  description: string;
  status: 'active' | 'development';
  statusLabel: string;
  actionLabel: string;
  categoryLabel: string;
  icon: typeof MessageSquare;
}

interface LearningPathItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  topics: string[];
  targetSection: AppSection;
  targetLabel: string;
  isDevelopment: boolean;
  chatPrompt: string;
}

interface FeaturedConceptItem {
  id: string;
  title: string;
  summary: string;
  referenceNote: string;
  targetSection: AppSection;
  targetLabel: string;
}

type HighlightFilter = 'todas' | 'guias' | 'agencias' | 'ensayos';

const MODULE_CARDS: DashboardModuleCard[] = [
  {
    id: 'chat',
    title: 'Chat científico',
    description:
      'Consulta conceptos, mecanismos fisiológicos, investigaciones y evidencia científica mediante inteligencia artificial.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    categoryLabel: 'IA & Evidencia RAG',
    icon: MessageSquare,
  },
  {
    id: 'metabolism',
    title: 'Metabolismo de vitamina D',
    description:
      'Explora la síntesis cutánea, activación hepática y renal, metabolismo y regulación endocrina.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    categoryLabel: 'Bioquímica y fisiología',
    icon: Activity,
  },
  {
    id: 'academy',
    title: 'Academia científica',
    description:
      'Aprende mediante evaluaciones, cuestionarios, simuladores y casos clínicos educativos.',
    status: 'development',
    statusLabel: 'En desarrollo',
    actionLabel: 'Ver estado del módulo',
    categoryLabel: 'Formación académica',
    icon: GraduationCap,
  },
  {
    id: 'library',
    title: 'Biblioteca científica',
    description:
      'Accede a documentos, artículos, guías clínicas y publicaciones especializadas.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    categoryLabel: 'Fuentes primarias',
    icon: BookOpen,
  },
  {
    id: 'lab',
    title: 'Analizador de laboratorio',
    description:
      'Comprende los resultados de vitamina D y los parámetros relacionados con el metabolismo mineral.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    categoryLabel: 'Biomarcadores 25(OH)D',
    icon: FlaskConical,
  },
  {
    id: 'rheumatology',
    title: 'Reumatología e inmunología',
    description:
      'Explora los mecanismos inmunológicos y la relación científica entre vitamina D y enfermedades reumatológicas.',
    status: 'development',
    statusLabel: 'En desarrollo',
    actionLabel: 'Ver estado del módulo',
    categoryLabel: 'Inmunología clínica',
    icon: HeartHandshake,
  },
  {
    id: 'risk',
    title: 'Evaluación de factores de riesgo',
    description:
      'Identifica factores fisiológicos, ambientales y farmacológicos relacionados con el estado de vitamina D.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    categoryLabel: 'Determinantes clínicos',
    icon: ShieldCheck,
  },
  {
    id: 'admin',
    title: 'Administrar conocimientos',
    description:
      'Gestiona documentos científicos e incorpora nuevas fuentes a la biblioteca RAG.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    categoryLabel: 'Repositorio documental',
    icon: Database,
  },
];

const LEARNING_PATHS: LearningPathItem[] = [
  {
    id: 'fundamentos',
    stepNumber: '01',
    title: 'Fundamentos de vitamina D',
    description:
      'Bases conceptuales sobre la naturaleza química, origen dietético y funciones fisiológicas de las vitaminas D₂ y D₃.',
    topics: [
      'Introducción',
      'Fuentes de vitamina D',
      'Funciones biológicas',
      'Formas químicas',
    ],
    targetSection: 'lab',
    targetLabel: 'Explorar en Analizador de laboratorio',
    isDevelopment: false,
    chatPrompt:
      'Explícame paso a paso los fundamentos de la vitamina D: introducción, fuentes alimentarias y síntesis, funciones biológicas principales y formas químicas (D2, D3, 25(OH)D y 1,25(OH)2D).',
  },
  {
    id: 'metabolismo-ruta',
    stepNumber: '02',
    title: 'Metabolismo y regulación endocrina',
    description:
      'Secuencia bioquímica de activación enzimática desde la piel hasta el riñón y su control hormonal sistémico.',
    topics: [
      'Síntesis cutánea',
      'Hidroxilación hepática',
      'Activación renal',
      'Regulación por PTH y FGF23',
    ],
    targetSection: 'metabolism',
    targetLabel: 'Explorar en Metabolismo de vitamina D',
    isDevelopment: false,
    chatPrompt:
      'Describe detalladamente el metabolismo y la regulación endocrina de la vitamina D: síntesis cutánea por UVB, hidroxilación hepática (CYP2R1), activación renal (CYP27B1) y regulación por PTH y FGF23.',
  },
  {
    id: 'inmunologia-ruta',
    stepNumber: '03',
    title: 'Vitamina D e inmunología',
    description:
      'Mecanismos celulares mediados por el receptor nuclear VDR en la respuesta inmunitaria y contexto autoinmune.',
    topics: [
      'Receptor VDR',
      'Inmunidad innata',
      'Inmunidad adaptativa',
      'Relación con enfermedades autoinmunes',
    ],
    targetSection: 'rheumatology',
    targetLabel: 'Ver módulo Reumatología e inmunología (En desarrollo)',
    isDevelopment: true,
    chatPrompt:
      'Explica los mecanismos de la vitamina D en inmunología: señalización del receptor VDR, inmunidad innata, inmunidad adaptativa y qué evidencia científica existe en enfermedades autoinmunes y reumatológicas.',
  },
];

const FEATURED_CONCEPTS: FeaturedConceptItem[] = [
  {
    id: 'concept-25ohd',
    title: 'Biomarcador 25(OH)D y conversión exacta de unidades',
    summary:
      'El calcidiol [25(OH)D] es el indicador estándar del estado de vitamina D. Su conversión molecular exacta es 1 ng/mL = 2.496 nmol/L.',
    referenceNote: 'NASEM / IOM 2011 · NIH ODS',
    targetSection: 'lab',
    targetLabel: 'Abrir analizador',
  },
  {
    id: 'concept-endocrine-shift',
    title: 'Evolución de guías: Endocrine Society 2011 vs. 2024',
    summary:
      'La actualización de 2024 dejó de respaldar umbrales universales de 30 ng/mL y el tamizaje rutinario en adultos sanos de 19–74 años.',
    referenceNote: 'JCEM 2024 · Demay MB et al.',
    targetSection: 'library',
    targetLabel: 'Ver en biblioteca',
  },
  {
    id: 'concept-rct-evidence',
    title: 'Evidencia de ensayos clínicos (VITAL y D2d)',
    summary:
      'Los grandes ensayos aleatorizados controlados evalúan eficacia causal real frente a las asociaciones descritas en estudios observacionales.',
    referenceNote: 'NEJM 2019 · PMID: 30415629 / 31173679',
    targetSection: 'chat',
    targetLabel: 'Consultar al asistente',
  },
];

const HIGHLIGHT_TABS: Array<{ id: HighlightFilter; label: string }> = [
  { id: 'todas', label: 'Todos' },
  { id: 'guias', label: 'Guías Clínicas' },
  { id: 'agencias', label: 'Agencias' },
  { id: 'ensayos', label: 'Ensayos y PubMed' },
];

export function HomeDashboardView({
  onNavigate,
  onAskInChat,
}: HomeDashboardViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightFilter, setHighlightFilter] = useState<HighlightFilter>('todas');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredHighlights: LibraryResource[] = useMemo(() => {
    const items =
      highlightFilter === 'todas'
        ? LIBRARY_RESOURCES
        : LIBRARY_RESOURCES.filter((item) => item.category === highlightFilter);
    return items.slice(0, 4);
  }, [highlightFilter]);

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return null;

    const matchedModules = MODULE_CARDS.filter(
      (mod) =>
        mod.title.toLowerCase().includes(normalizedQuery) ||
        mod.description.toLowerCase().includes(normalizedQuery) ||
        mod.categoryLabel.toLowerCase().includes(normalizedQuery)
    );

    const matchedPaths = LEARNING_PATHS.filter(
      (path) =>
        path.title.toLowerCase().includes(normalizedQuery) ||
        path.description.toLowerCase().includes(normalizedQuery) ||
        path.topics.some((t) => t.toLowerCase().includes(normalizedQuery))
    );

    const matchedResources = LIBRARY_RESOURCES.filter(
      (res) =>
        res.title.toLowerCase().includes(normalizedQuery) ||
        res.institution.toLowerCase().includes(normalizedQuery) ||
        res.summary.toLowerCase().includes(normalizedQuery) ||
        res.identifierLabel.toLowerCase().includes(normalizedQuery)
    );

    return {
      modules: matchedModules,
      paths: matchedPaths,
      resources: matchedResources,
      total: matchedModules.length + matchedPaths.length + matchedResources.length,
    };
  }, [normalizedQuery]);

  const handleScrollToContents = () => {
    const target = document.getElementById('dashboard-modules');
    target?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    if (searchResults && searchResults.total === 0) {
      onAskInChat(trimmed, 'Búsqueda desde Dashboard Inicio');
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      {/* A. Encabezado principal */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-blue-800 shrink-0">
              <Sun className="w-5 h-5 text-sky-600" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base sm:text-lg font-bold tracking-tight text-blue-950 truncate">
                VITAMIN D AI
              </div>
              <p className="text-xs text-slate-600 truncate">
                Plataforma académica de investigación y aprendizaje científico
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <form onSubmit={handleSearchSubmit} className="relative flex-1 sm:w-80">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar contenidos, módulos o guías..."
                aria-label="Buscador de contenidos científicos"
                className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-slate-50/80 pl-9 pr-9 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-blue-700 text-white text-xs sm:text-sm font-medium hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Chat científico</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-10">
        {/* Resultados en tiempo real cuando el buscador tiene texto */}
        {searchResults && (
          <section
            aria-label="Resultados de búsqueda"
            className="bg-white rounded-xl border border-sky-200 p-5 sm:p-6 space-y-4 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-semibold text-blue-950">
                  Resultados para &ldquo;{searchQuery.trim()}&rdquo;
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  {searchResults.total}{' '}
                  {searchResults.total === 1
                    ? 'coincidencia encontrada'
                    : 'coincidencias encontradas'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAskInChat(
                    searchQuery.trim(),
                    'Consulta directa desde buscador del Dashboard'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Consultar este término en Chat científico</span>
              </button>
            </div>

            {searchResults.total === 0 ? (
              <p className="text-sm text-slate-600">
                No se encontraron coincidencias directas en los módulos o documentos
                destacados. Puedes enviar esta consulta directamente al{' '}
                <button
                  type="button"
                  onClick={() =>
                    onAskInChat(
                      searchQuery.trim(),
                      'Consulta directa desde buscador del Dashboard'
                    )
                  }
                  className="text-blue-700 font-medium underline underline-offset-2 hover:text-blue-800"
                >
                  Chat científico con RAG
                </button>
                .
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {searchResults.modules.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onNavigate(mod.id)}
                    className="text-left rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-sky-50/70 hover:border-sky-300 p-3.5 transition-colors"
                  >
                    <div className="text-[11px] font-medium text-sky-700 mb-1">
                      Módulo · {mod.statusLabel}
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {mod.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {mod.description}
                    </p>
                  </button>
                ))}

                {searchResults.paths.map((path) => (
                  <button
                    key={path.id}
                    type="button"
                    onClick={() => onNavigate(path.targetSection)}
                    className="text-left rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-sky-50/70 hover:border-sky-300 p-3.5 transition-colors"
                  >
                    <div className="text-[11px] font-medium text-sky-700 mb-1">
                      Ruta {path.stepNumber} · Aprende paso a paso
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {path.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {path.description}
                    </p>
                  </button>
                ))}

                {searchResults.resources.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() =>
                      onAskInChat(res.chatPrompt, 'Consulta desde Biblioteca científica')
                    }
                    className="text-left rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-sky-50/70 hover:border-sky-300 p-3.5 transition-colors"
                  >
                    <div className="text-[11px] font-medium text-sky-700 mb-1">
                      Documento · {res.institution} ({res.year})
                    </div>
                    <div className="text-sm font-semibold text-slate-900 line-clamp-1">
                      {res.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {res.summary}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* B. Sección de bienvenida */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-sky-700 tracking-wide mb-2.5">
                  Vitamina D · Metabolismo · Inmunología · Reumatología
                </p>
                <h1
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-950 tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Explora la ciencia de la vitamina D
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Aprende, investiga y comprende los mecanismos fisiológicos,
                  bioquímicos e inmunológicos de la vitamina D mediante herramientas
                  científicas interactivas.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleScrollToContents}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
                >
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>Explorar contenidos</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('chat')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-sky-50 border border-sky-200 text-blue-800 text-sm font-medium hover:bg-sky-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Consultar al asistente científico</span>
                </button>
              </div>
            </div>

            {/* Static Introductory Visual Illustration */}
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/80 p-4 flex flex-col justify-between gap-3">
              <StaticMetabolismOverviewSvg />
              <p className="text-xs text-slate-600 leading-relaxed px-1">
                Explora el atlas anatómico completo con reacciones bioquímicas, regulación endocrina y evaluación interactiva en el módulo{' '}
                <strong className="text-blue-950">Metabolismo de vitamina D</strong>.
              </p>
            </div>
          </div>
        </motion.section>

        {/* C. Módulos principales (8 tarjetas) */}
        <section id="dashboard-modules" className="space-y-4 scroll-mt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-sky-700 mb-1">
                Herramientas especializadas
              </p>
              <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
                Módulos principales
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              6 módulos operativos · 2 módulos académicos en desarrollo
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MODULE_CARDS.map((mod, idx) => {
              const Icon = mod.icon;
              const isDev = mod.status === 'development';

              return (
                <motion.button
                  key={mod.id}
                  type="button"
                  onClick={() => onNavigate(mod.id)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: prefersReducedMotion ? 0 : idx * 0.025,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  className="group text-left rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-sky-300 hover:shadow-sm transition-all flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                          isDev
                            ? 'bg-slate-50 border-slate-200 text-slate-600 group-hover:border-sky-200 group-hover:text-blue-700'
                            : 'bg-sky-50 border-sky-200 text-blue-700 group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap ${
                          isDev ? 'text-amber-700' : 'text-sky-700'
                        }`}
                      >
                        {isDev ? (
                          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <CheckCircle2
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{mod.statusLabel}</span>
                      </span>
                    </div>

                    <div>
                      <div className="text-[11px] font-medium text-slate-500 mb-0.5">
                        {mod.categoryLabel}
                      </div>
                      <h3 className="text-base font-semibold text-blue-950 leading-snug group-hover:text-blue-700 transition-colors">
                        {mod.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {mod.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-blue-700">
                    <span>{mod.actionLabel}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* D. Rutas de aprendizaje: "Aprende paso a paso" */}
        <section className="space-y-4">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-1">
              Itinerarios académicos estructurados
            </p>
            <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
              Aprende paso a paso
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-2xl">
              Rutas formativas diseñadas para comprender progresivamente los
              fundamentos químicos, el metabolismo endocrino y la inmunología de la
              vitamina D.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {LEARNING_PATHS.map((path, idx) => (
              <motion.article
                key={path.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.2,
                  delay: prefersReducedMotion ? 0 : idx * 0.035,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-700">
                      Ruta {path.stepNumber}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        path.isDevelopment ? 'text-amber-700' : 'text-sky-700'
                      }`}
                    >
                      {path.isDevelopment ? (
                        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {path.isDevelopment ? 'En desarrollo' : 'Disponible'}
                      </span>
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-blue-950 leading-snug">
                    {path.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {path.description}
                  </p>

                  <div className="pt-1">
                    <p className="text-xs font-semibold text-slate-800 mb-2">
                      Temas de la ruta
                    </p>
                    <ul className="space-y-1.5">
                      {path.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                        >
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(path.targetSection)}
                    className="w-full inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-sky-50 border border-sky-200 text-xs font-medium text-blue-800 hover:bg-sky-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    <span className="truncate">{path.targetLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onAskInChat(path.chatPrompt, `Ruta académica: ${path.title}`)
                    }
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    <span>Consultar esta ruta al asistente</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* E. Contenido científico destacado (solo fuentes reales de LIBRARY_RESOURCES) */}
        <section className="space-y-6 pb-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-sky-700 mb-1">
                Fuentes verificadas de LIBRARY_RESOURCES
              </p>
              <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
                Contenido científico destacado
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
                role="tablist"
                aria-label="Filtrar contenido científico destacado"
              >
                {HIGHLIGHT_TABS.map((tab) => {
                  const active = highlightFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setHighlightFilter(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-blue-700 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('library')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap"
              >
                <span>Ver biblioteca completa ({LIBRARY_RESOURCES.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Conceptos científicos destacados */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FEATURED_CONCEPTS.map((concept) => (
              <div
                key={concept.id}
                className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div>
                  <div className="text-[11px] font-mono text-sky-700 mb-1.5">
                    {concept.referenceNote}
                  </div>
                  <h3 className="text-sm font-semibold text-blue-950 leading-snug">
                    {concept.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {concept.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onNavigate(concept.targetSection)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900"
                  >
                    <span>{concept.targetLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Guías clínicas, publicaciones e investigaciones de LIBRARY_RESOURCES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredHighlights.map((res) => (
              <article
                key={res.id}
                className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between gap-4 shadow-xs hover:border-sky-300 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-1.5">
                    <span className="font-medium text-sky-700">{res.institution}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{res.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-600">
                      {res.identifierLabel}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-blue-950 leading-snug">
                    {res.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {res.summary}
                  </p>

                  <div className="mt-3 rounded-lg bg-slate-50 border border-slate-200/80 p-3 text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">Punto clave:</strong>{' '}
                    {res.keyTakeaway}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-700 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Consultar documento</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onAskInChat(res.chatPrompt, 'Consulta desde Biblioteca científica')
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Preguntar a VITAMIN D AI</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

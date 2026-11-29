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

const MODULE_CARDS: DashboardModuleCard[] = [
  {
    id: 'chat',
    title: 'Chat científico',
    description:
      'Asistente especializado en vitamina D con recuperación documental RAG, citas verificables y nomenclatura bioquímica.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Abrir módulo',
    categoryLabel: 'IA & Evidencia',
    icon: MessageSquare,
  },
  {
    id: 'metabolism',
    title: 'Metabolismo de vitamina D',
    description:
      'Recorrido visual por la síntesis cutánea UVB, transporte por VDBP, hidroxilaciones CYP2R1/CYP27B1 y regulación endocrina.',
    status: 'development',
    statusLabel: 'En desarrollo',
    actionLabel: 'Ver módulo',
    categoryLabel: 'Bioquímica',
    icon: Activity,
  },
  {
    id: 'academy',
    title: 'Academia científica',
    description:
      'Unidades formativas paso a paso y lectura crítica de guías internacionales, metaanálisis y ensayos aleatorizados.',
    status: 'development',
    statusLabel: 'En desarrollo',
    actionLabel: 'Ver módulo',
    categoryLabel: 'Formación',
    icon: GraduationCap,
  },
  {
    id: 'library',
    title: 'Biblioteca científica',
    description:
      'Acceso directo a guías de Endocrine Society (2011 y 2024), NASEM, NIH ODS, OMS y ensayos clínicos en PubMed.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Abrir módulo',
    categoryLabel: 'Fuentes primarias',
    icon: BookOpen,
  },
  {
    id: 'lab',
    title: 'Analizador de laboratorio',
    description:
      'Conversión exacta de 25(OH)D (ng/mL ↔ nmol/L), contraste de criterios NASEM/Endocrine Society y síntesis educativa.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Abrir módulo',
    categoryLabel: 'Biomarcadores',
    icon: FlaskConical,
  },
  {
    id: 'rheumatology',
    title: 'Reumatología e inmunología',
    description:
      'Regulación inmunitaria mediada por el receptor VDR, CYP27B1 extrarrenal y evidencia en patología reumatológica.',
    status: 'development',
    statusLabel: 'En desarrollo',
    actionLabel: 'Ver módulo',
    categoryLabel: 'Inmunología',
    icon: HeartHandshake,
  },
  {
    id: 'risk',
    title: 'Evaluación de factores de riesgo',
    description:
      'Cuestionario educativo sobre determinantes fotobiológicos, absorción intestinal, composición corporal e interacciones CYP.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Abrir módulo',
    categoryLabel: 'Determinantes',
    icon: ShieldCheck,
  },
  {
    id: 'admin',
    title: 'Administrar conocimientos',
    description:
      'Gestión protegida de PDFs, TXT y Markdown con indexación semántica en Vectorize (@cf/baai/bge-m3) y D1.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Abrir módulo',
    categoryLabel: 'Repositorio RAG',
    icon: Database,
  },
];

const LEARNING_PATHS: LearningPathItem[] = [
  {
    id: 'fundamentos',
    stepNumber: '01',
    title: 'Fundamentos de vitamina D',
    description:
      'Comprende la naturaleza secosteroidea de las vitaminas D2 y D3, sus fuentes dietéticas y la interpretación básica del biomarcador 25(OH)D.',
    topics: [
      'Ergocalciferol (D2) frente a colecalciferol (D3)',
      'Ingestas Dietéticas de Referencia (600–800 UI/día) y límite UL (4,000 UI/día)',
      'Equivalencia molecular 1 ng/mL = 2.496 nmol/L en laboratorio',
    ],
    targetSection: 'lab',
    targetLabel: 'Explorar en Analizador de laboratorio',
    isDevelopment: false,
    chatPrompt:
      'Explícame los fundamentos científicos de la vitamina D: diferencias entre D2 y D3, fuentes alimentarias, Ingestas Dietéticas de Referencia de NASEM y qué mide 25(OH)D.',
  },
  {
    id: 'metabolismo-ruta',
    stepNumber: '02',
    title: 'Metabolismo y regulación endocrina',
    description:
      'Analiza el eje piel-hígado-riñón que transforma el 7-dehidrocolesterol en calcitriol activo y su retroalimentación mineral.',
    topics: [
      'Síntesis epidérmica por UVB (290–315 nm) y transporte por VDBP',
      'Hidroxilaciones secuenciales: CYP2R1 (hepática) y CYP27B1 (renal)',
      'Regulación por PTH, FGF23, calcio, fósforo y degradación vía CYP24A1',
    ],
    targetSection: 'metabolism',
    targetLabel: 'Ver módulo Metabolismo (en desarrollo)',
    isDevelopment: true,
    chatPrompt:
      'Describe en detalle las enzimas CYP2R1, CYP27B1 y CYP24A1 en el metabolismo de la vitamina D y cómo interactúan PTH y FGF23.',
  },
  {
    id: 'inmunologia-ruta',
    stepNumber: '03',
    title: 'Vitamina D e inmunología',
    description:
      'Estudia la señalización autocrina/paracrina del receptor VDR en células inmunitarias y los límites de la evidencia en reumatología.',
    topics: [
      'Expresión extrarrenal de CYP27B1 en macrófagos y células dendríticas',
      'Receptor nuclear VDR y regulación transcripcional de respuesta inmune',
      'Diferencia entre asociación observacional y eficacia clínica en ECA',
    ],
    targetSection: 'rheumatology',
    targetLabel: 'Ver módulo Reumatología e inmunología (en desarrollo)',
    isDevelopment: true,
    chatPrompt:
      '¿Cómo actúa el calcitriol mediante el receptor VDR en el sistema inmunológico y qué evidencia clínica existe en enfermedades reumatológicas?',
  },
];

const FEATURED_CONCEPTS: FeaturedConceptItem[] = [
  {
    id: 'concept-25ohd',
    title: 'Biomarcador 25(OH)D y conversión exacta de unidades',
    summary:
      'El calcidiol [25(OH)D] refleja las reservas sistémicas por su vida media prolongada; su conversión molecular exacta es 1 ng/mL = 2.496 nmol/L.',
    referenceNote: 'NASEM / IOM 2011 · NIH ODS',
    targetSection: 'lab',
    targetLabel: 'Abrir analizador',
  },
  {
    id: 'concept-endocrine-shift',
    title: 'Cambio metodológico: Endocrine Society 2011 vs. 2024',
    summary:
      'La guía de 2024 abandonó los umbrales universales de 30 ng/mL y el tamizaje rutinario en adultos sanos de 19–74 años, priorizando subgrupos con evidencia de ECA.',
    referenceNote: 'JCEM 2024 · Demay MB et al.',
    targetSection: 'library',
    targetLabel: 'Ver en biblioteca',
  },
  {
    id: 'concept-rct-evidence',
    title: 'Estudios observacionales frente a grandes ensayos (VITAL y D2d)',
    summary:
      'Los ECA doble ciego evaluaron causalidad clínica directa en cáncer, riesgo cardiovascular y progresión a diabetes tipo 2 frente a asociaciones observacionales.',
    referenceNote: 'NEJM 2019 · PMID: 30415629 / 31173679',
    targetSection: 'chat',
    targetLabel: 'Consultar al asistente',
  },
];

const FEATURED_LIBRARY_IDS = ['endocrine-2024', 'nasem-2011', 'nih-ods', 'vital-trial'] as const;

export function HomeDashboardView({
  onNavigate,
  onAskInChat,
}: HomeDashboardViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const featuredResources: LibraryResource[] = useMemo(() => {
    const selected = FEATURED_LIBRARY_IDS.map((id) =>
      LIBRARY_RESOURCES.find((item) => item.id === id)
    ).filter((item): item is LibraryResource => Boolean(item));
    return selected.length > 0 ? selected : LIBRARY_RESOURCES.slice(0, 4);
  }, []);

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
      {/* Academic Dashboard Header */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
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
                placeholder="Buscar módulos, guías, rutas o temas..."
                aria-label="Buscar contenidos científicos en el dashboard"
                className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-slate-50/70 pl-9 pr-9 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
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
        {/* Live Filtered Search Results Panel (when query active) */}
        {searchResults && (
          <section
            aria-label="Resultados de búsqueda en el dashboard"
            className="bg-white rounded-xl border border-sky-200 p-5 sm:p-6 space-y-4 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-semibold text-blue-950">
                  Resultados para &ldquo;{searchQuery.trim()}&rdquo;
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  {searchResults.total}{' '}
                  {searchResults.total === 1 ? 'coincidencia encontrada' : 'coincidencias encontradas'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAskInChat(searchQuery.trim(), 'Consulta directa desde buscador del Dashboard')
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Consultar este término en Chat científico</span>
              </button>
            </div>

            {searchResults.total === 0 ? (
              <p className="text-sm text-slate-600">
                No hay coincidencias directas en los módulos o guías indexadas localmente. Puedes enviar la consulta directamente al{' '}
                <button
                  type="button"
                  onClick={() =>
                    onAskInChat(searchQuery.trim(), 'Consulta directa desde buscador del Dashboard')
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
                    <div className="text-sm font-semibold text-slate-900">{mod.title}</div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{mod.description}</p>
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
                    <div className="text-sm font-semibold text-slate-900">{path.title}</div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{path.description}</p>
                  </button>
                ))}

                {searchResults.resources.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => onAskInChat(res.chatPrompt, 'Consulta desde Biblioteca científica')}
                    className="text-left rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-sky-50/70 hover:border-sky-300 p-3.5 transition-colors"
                  >
                    <div className="text-[11px] font-medium text-sky-700 mb-1">
                      Documento · {res.institution} ({res.year})
                    </div>
                    <div className="text-sm font-semibold text-slate-900 line-clamp-1">
                      {res.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{res.summary}</p>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Hero Section */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-sky-700 tracking-wide mb-2.5">
                  Investigación Científica · Endocrinología · Inmunología · Metabolismo
                </p>
                <h1
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-950 tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Explora la ciencia de la vitamina D
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Aprende, investiga y comprende los mecanismos fisiológicos, bioquímicos e
                  inmunológicos de la vitamina D mediante herramientas científicas interactivas.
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

            {/* Scientific Pathway Schematic Card */}
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/80 p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
                <span className="text-xs font-semibold text-blue-950">
                  Eje bioquímico de la vitamina D
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  Síntesis y activación
                </span>
              </div>

              <div className="my-4 space-y-2.5">
                <div className="flex items-center justify-between gap-3 rounded-lg bg-white border border-slate-200 px-3.5 py-2.5">
                  <div>
                    <div className="text-xs font-semibold text-slate-900">
                      1. Piel · Fotólisis UVB (290–315 nm)
                    </div>
                    <div className="text-[11px] text-slate-600">
                      7-Dehidrocolesterol → Colecalciferol (D₃)
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-sky-700 shrink-0">UVB</span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg bg-white border border-slate-200 px-3.5 py-2.5">
                  <div>
                    <div className="text-xs font-semibold text-slate-900">
                      2. Hígado · 25-hidroxilación
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Enzima <span className="font-mono">CYP2R1</span> → 25(OH)D (Calcidiol)
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-blue-700 shrink-0">Biomarcador</span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg bg-white border border-slate-200 px-3.5 py-2.5">
                  <div>
                    <div className="text-xs font-semibold text-slate-900">
                      3. Riñón y tejido inmune · 1α-hidroxilación
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Enzima <span className="font-mono">CYP27B1</span> → 1,25(OH)₂D₃ → Receptor VDR
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-blue-900 shrink-0">Calcitriol</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed">
                Equivalencia analítica estándar: <span className="font-mono">1 ng/mL = 2.496 nmol/L</span> · Catabolismo regulado por <span className="font-mono">CYP24A1</span>.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Modules Grid (8 Cards) */}
        <section id="dashboard-modules" className="space-y-4 scroll-mt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-sky-700 mb-1">
                Arquitectura modular de la plataforma
              </p>
              <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
                Módulos científicos y herramientas interactivas
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              5 módulos operativos · 3 módulos académicos en desarrollo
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
                    delay: prefersReducedMotion ? 0 : idx * 0.03,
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
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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

        {/* Learning Paths Section: "Aprende paso a paso" */}
        <section className="space-y-4">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-1">
              Secuencia formativa sugerida
            </p>
            <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
              Aprende paso a paso
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-2xl">
              Itinerarios estructurados para avanzar desde los principios bioquímicos hasta la
              regulación endocrina y la inmunología basada en evidencia.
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
                  delay: prefersReducedMotion ? 0 : idx * 0.04,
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
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {path.isDevelopment ? 'Módulo en desarrollo' : 'Contenido activo'}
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
                      Temas principales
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
                      onAskInChat(path.chatPrompt, `Ruta de aprendizaje: ${path.title}`)
                    }
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    <span>Estudiar ruta con el Chat científico</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Featured Scientific Content (Strictly from LIBRARY_RESOURCES & Real Guidelines) */}
        <section className="space-y-6 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-sky-700 mb-1">
                Base documental verificada
              </p>
              <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
                Contenido científico destacado
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap self-start sm:self-auto"
            >
              <span>Ver los {LIBRARY_RESOURCES.length} documentos de la biblioteca</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Highlighted Scientific Concepts */}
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

          {/* Featured Documents, Clinical Guidelines & Trials from LIBRARY_RESOURCES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredResources.map((res) => (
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
                    <span className="font-mono text-slate-600">{res.identifierLabel}</span>
                  </div>

                  <h3 className="text-base font-semibold text-blue-950 leading-snug">
                    {res.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {res.summary}
                  </p>

                  <div className="mt-3 rounded-lg bg-slate-50 border border-slate-200/80 p-3 text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">Punto clave:</strong> {res.keyTakeaway}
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

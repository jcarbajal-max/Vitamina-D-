import {
  Activity,
  ArrowLeft,
  BookOpen,
  Clock,
  GraduationCap,
  HeartHandshake,
  MessageSquare,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { AppSection } from '../types/vitaminD';

export type UpcomingModuleId = 'metabolism' | 'academy' | 'rheumatology';

interface ModuleUnderDevelopmentViewProps {
  moduleId: UpcomingModuleId;
  onNavigate: (section: AppSection) => void;
  onAskInChat: (prompt: string) => void;
}

interface UpcomingModuleSpec {
  title: string;
  subtitle: string;
  icon: typeof Activity;
  description: string;
  plannedTopics: string[];
  suggestedChatPrompt: string;
  suggestedChatLabel: string;
}

const UPCOMING_MODULE_SPECS: Record<UpcomingModuleId, UpcomingModuleSpec> = {
  metabolism: {
    title: 'Metabolismo de vitamina D',
    subtitle: 'Ruta fotobiológica, hidroxilación hepática/renal y regulación endocrina',
    icon: Activity,
    description:
      'Este módulo académico se encuentra actualmente en desarrollo. En las próximas etapas integrará un recorrido visual interactivo sobre la síntesis cutánea, el transporte plasmático y la activación enzimática de la vitamina D.',
    plannedTopics: [
      'Fotoconversión epidérmica de 7-dehidrocolesterol por radiación UVB (290–315 nm) a previtamina D3 y colecalciferol.',
      'Transporte sistémico mediante la proteína fijadora de vitamina D (VDBP) y albúmina.',
      '25-hidroxilación hepática (CYP2R1) hacia 25(OH)D [calcidiol] y 1α-hidroxilación renal/extrarrenal (CYP27B1) hacia 1,25(OH)₂D₃ [calcitriol].',
      'Regulación por paratohormona (PTH), FGF23, calcio sérico, fósforo y catabolismo por CYP24A1.',
    ],
    suggestedChatPrompt:
      'Explica paso a paso la ruta metabólica de la vitamina D desde la síntesis cutánea por UVB hasta la activación por CYP2R1 y CYP27B1 y su regulación por PTH, FGF23 y CYP24A1.',
    suggestedChatLabel: 'Consultar metabolismo en el Chat científico',
  },
  academy: {
    title: 'Academia científica',
    subtitle: 'Rutas formativas estructuradas y lectura crítica de evidencia',
    icon: GraduationCap,
    description:
      'Este módulo académico se encuentra actualmente en desarrollo. Reunirá unidades secuenciales de aprendizaje universitario para estudiar desde los fundamentos bioquímicos hasta la interpretación metodológica de ensayos clínicos.',
    plannedTopics: [
      'Fundamentos bioquímicos y diferencias cinéticas entre vitamina D2 (ergocalciferol) y vitamina D3 (colecalciferol).',
      'Lectura crítica de guías internacionales (NASEM/IOM 2011, Endocrine Society 2011 vs. 2024 y OMS).',
      'Interpretación metodológica de diseños de estudio: ensayos clínicos aleatorizados (VITAL, D2d) frente a estudios observacionales.',
      'Actividades de autoevaluación conceptual basadas en literatura científica verificada.',
    ],
    suggestedChatPrompt:
      '¿Cómo se estructuran los niveles de evidencia científica sobre vitamina D desde estudios observacionales hasta ensayos clínicos aleatorizados y guías clínicas como Endocrine Society 2024 y NASEM?',
    suggestedChatLabel: 'Explorar metodología en el Chat científico',
  },
  rheumatology: {
    title: 'Reumatología e inmunología',
    subtitle: 'Regulación inmunitaria mediada por VDR y contexto reumatológico',
    icon: HeartHandshake,
    description:
      'Este módulo académico se encuentra actualmente en desarrollo. Presentará el análisis científico de la vitamina D en la inmunidad innata y adaptativa, restringido estrictamente a la relación documentada con patologías reumatológicas.',
    plannedTopics: [
      'Expresión local de 1α-hidroxilasa (CYP27B1) en monocitos, macrófagos y células dendríticas.',
      'Señalización genómica del receptor de vitamina D (VDR) y síntesis de péptidos antimicrobianos.',
      'Modulación de perfiles linfocitarios T (Th1, Th17, Treg) y citoquinas proinflamatorias en modelos experimentales.',
      'Diferenciación entre hallazgos observacionales, causalidad inversa y eficacia comprobada en enfermedades reumatológicas autoinmunes.',
    ],
    suggestedChatPrompt:
      '¿Cuál es la evidencia científica actual sobre el papel de la vitamina D y el receptor VDR en inmunología y enfermedades reumatológicas, diferenciando asociación observacional de eficacia en ensayos clínicos?',
    suggestedChatLabel: 'Consultar inmunología y reumatología en el Chat',
  },
};

export function ModuleUnderDevelopmentView({
  moduleId,
  onNavigate,
  onAskInChat,
}: ModuleUnderDevelopmentViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const spec = UPCOMING_MODULE_SPECS[moduleId];
  const Icon = spec.icon;

  return (
    <div className="h-full overflow-y-auto bg-slate-50 px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto space-y-6"
      >
        {/* Top back bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a Inicio</span>
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800">
            <Clock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
            <span>Módulo en desarrollo</span>
          </span>
        </div>

        {/* Main informative notice card */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-blue-800 shrink-0">
              <Icon className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-sky-700 mb-1">
                Estado del módulo · Próxima etapa académica
              </p>
              <h2
                className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {spec.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{spec.subtitle}</p>
            </div>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950 leading-relaxed flex items-start gap-3">
            <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{spec.description}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              Contenidos científicos planificados para este módulo
            </h3>
            <ul className="space-y-2.5">
              {spec.plannedTopics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                >
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onAskInChat(spec.suggestedChatPrompt)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>{spec.suggestedChatLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Ir a Biblioteca científica</span>
            </button>
          </div>
        </section>
      </motion.div>
    </div>
  );
}

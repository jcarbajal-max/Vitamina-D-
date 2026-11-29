import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Database,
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
import type { AppSection } from '../types/vitaminD';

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
  icon: typeof MessageSquare;
}

const MODULE_CARDS: DashboardModuleCard[] = [
  {
    id: 'chat',
    title: 'Chat científico',
    description:
      'Consulta conceptos, mecanismos fisiológicos y evidencia científica sobre vitamina D.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    icon: MessageSquare,
  },
  {
    id: 'metabolism',
    title: 'Metabolismo de vitamina D',
    description:
      'Recorrido anatómico interactivo de síntesis, activación enzimática y regulación endocrina.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    icon: Activity,
  },
  {
    id: 'lab',
    title: 'Analizador de laboratorio',
    description:
      'Interpreta concentraciones de 25(OH)D y conversión entre unidades ng/mL y nmol/L.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    icon: FlaskConical,
  },
  {
    id: 'risk',
    title: 'Evaluación de factores de riesgo',
    description:
      'Identifica factores fisiológicos, ambientales y farmacológicos asociados al estado de vitamina D.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    icon: ShieldCheck,
  },
  {
    id: 'library',
    title: 'Biblioteca científica',
    description:
      'Accede a guías clínicas internacionales, agencias sanitarias y ensayos publicados.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    icon: BookOpen,
  },
  {
    id: 'admin',
    title: 'Administrar conocimientos',
    description:
      'Gestiona documentos científicos e incorpora nuevas fuentes en la base documental RAG.',
    status: 'active',
    statusLabel: 'Disponible',
    actionLabel: 'Ingresar al módulo',
    icon: Database,
  },
  {
    id: 'academy',
    title: 'Academia científica',
    description:
      'Rutas formativas, lectura crítica de estudios y casos clínicos educativos.',
    status: 'development',
    statusLabel: 'En desarrollo',
    actionLabel: 'Ver estado del módulo',
    icon: GraduationCap,
  },
  {
    id: 'rheumatology',
    title: 'Reumatología e inmunología',
    description:
      'Mecanismos inmunitarios mediados por VDR en enfermedades reumatológicas.',
    status: 'development',
    statusLabel: 'En desarrollo',
    actionLabel: 'Ver estado del módulo',
    icon: HeartHandshake,
  },
];

export function HomeDashboardView({
  onNavigate,
  onAskInChat,
}: HomeDashboardViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleModules = useMemo(() => {
    if (!normalizedQuery) return MODULE_CARDS;
    return MODULE_CARDS.filter(
      (mod) =>
        mod.title.toLowerCase().includes(normalizedQuery) ||
        mod.description.toLowerCase().includes(normalizedQuery) ||
        mod.statusLabel.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    if (visibleModules.length === 1) {
      onNavigate(visibleModules[0].id);
      return;
    }
    if (visibleModules.length === 0) {
      onAskInChat(trimmed, 'Consulta desde buscador de Inicio');
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      {/* Encabezado breve de identidad y búsqueda */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-blue-800 shrink-0">
              <Sun className="w-5 h-5 text-sky-600" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base sm:text-lg font-bold tracking-tight text-blue-950">
                VITAMIN D AI
              </div>
              <p className="text-xs text-slate-600">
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
                placeholder="Buscar módulo..."
                aria-label="Buscar módulo de la plataforma"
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

      {/* Cuadrícula exclusiva de los 8 módulos */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <section aria-labelledby="dashboard-modules-title" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h1
                id="dashboard-modules-title"
                className="text-xl sm:text-2xl font-bold text-blue-950 tracking-tight"
              >
                Módulos principales
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Selecciona una herramienta o módulo académico de la plataforma.
              </p>
            </div>
            <p className="text-xs text-slate-500 tabular-nums">
              6 disponibles · 2 en desarrollo
            </p>
          </div>

          {visibleModules.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 text-center space-y-3 shadow-xs">
              <p className="text-sm text-slate-600">
                No se encontraron módulos para &ldquo;{searchQuery.trim()}&rdquo;.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Mostrar todos los módulos
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAskInChat(
                      searchQuery.trim(),
                      'Consulta desde buscador de Inicio'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Consultar en Chat científico</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleModules.map((mod, idx) => {
                const Icon = mod.icon;
                const isDev = mod.status === 'development';

                return (
                  <motion.button
                    key={mod.id}
                    type="button"
                    onClick={() => onNavigate(mod.id)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: prefersReducedMotion ? 0 : idx * 0.02,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="group text-left rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-sky-300 hover:shadow-sm transition-all flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    <div className="space-y-3.5">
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

                      <div className="space-y-1.5">
                        <h2 className="text-base font-semibold text-blue-950 leading-snug group-hover:text-blue-700 transition-colors">
                          {mod.title}
                        </h2>
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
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
          )}
        </section>
      </div>
    </div>
  );
}

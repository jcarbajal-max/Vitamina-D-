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
    <div className="h-full overflow-y-auto bg-solar-canvas">
      {/* Encabezado breve de identidad y búsqueda */}
      <header className="bg-solar-surface border-b border-solar-border px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-solar-navy flex items-center justify-center shrink-0 shadow-xs">
              <Sun className="w-5 h-5 text-solar-gold" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-base sm:text-lg font-bold tracking-tight text-solar-navy">
                VITAMIN D AI
              </div>
              <p className="text-xs text-solar-ink-muted">
                Plataforma académica de investigación y aprendizaje científico
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <form onSubmit={handleSearchSubmit} className="relative flex-1 sm:w-80">
              <Search
                className="w-4 h-4 text-solar-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar módulo..."
                aria-label="Buscar módulo de la plataforma"
                className="w-full min-h-[42px] rounded-lg border border-solar-border bg-solar-canvas/70 pl-9 pr-9 py-2 text-sm text-solar-navy placeholder:text-solar-ink-muted focus:bg-solar-surface focus:border-solar-teal focus:outline-none focus:ring-2 focus:ring-solar-cyan/25"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-solar-ink-muted hover:text-solar-navy rounded"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-solar-teal text-solar-navy text-xs sm:text-sm font-semibold hover:bg-solar-teal-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan whitespace-nowrap shrink-0"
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
                className="text-xl sm:text-2xl font-bold text-solar-navy tracking-tight"
              >
                Módulos principales
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-solar-ink">
                Selecciona una herramienta o módulo académico de la plataforma.
              </p>
            </div>
            <p className="text-xs text-solar-ink-muted tabular-nums">
              6 disponibles · 2 en desarrollo
            </p>
          </div>

          {visibleModules.length === 0 ? (
            <div className="bg-solar-surface rounded-xl border border-solar-border p-6 sm:p-8 text-center space-y-3 shadow-xs">
              <p className="text-sm text-solar-ink">
                No se encontraron módulos para &ldquo;{searchQuery.trim()}&rdquo;.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 rounded-lg border border-solar-border bg-solar-surface text-xs font-medium text-solar-navy hover:bg-solar-canvas transition-colors"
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-solar-teal text-solar-navy text-xs font-semibold hover:bg-solar-teal-hover transition-colors"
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
                    className="group text-left rounded-xl border border-solar-border bg-solar-surface p-5 shadow-xs hover:border-solar-cyan hover:shadow-sm transition-all flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                            isDev
                              ? 'bg-solar-canvas border-solar-border text-solar-ink-muted group-hover:border-solar-cyan/50 group-hover:text-solar-navy'
                              : 'bg-solar-cyan-soft border-solar-cyan/35 text-solar-cyan-text group-hover:bg-solar-navy group-hover:text-solar-gold group-hover:border-solar-navy'
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap ${
                            isDev ? 'text-amber-700' : 'text-solar-teal-text'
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
                        <h2 className="text-base font-semibold text-solar-navy leading-snug group-hover:text-solar-teal-text transition-colors">
                          {mod.title}
                        </h2>
                        <p className="text-xs sm:text-[13px] text-solar-ink leading-relaxed">
                          {mod.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-solar-divider flex items-center justify-between text-xs font-semibold text-solar-navy group-hover:text-solar-teal-text transition-colors">
                      <span>{mod.actionLabel}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-solar-teal-text transition-transform group-hover:translate-x-0.5"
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

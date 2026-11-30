import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Menu,
  MessageSquare,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { AppSection } from '../types/vitaminD';
import { ScientificSolarBackground } from './ScientificSolarBackground';

import showcaseChatImg from '../assets/images/showcase_chat_ai_1796071301823.jpg';
import showcaseMetabolismImg from '../assets/images/showcase_metabolism_d3_1796071300568.jpg';
import showcaseLabImg from '../assets/images/showcase_lab_analyzer_1796071302372.jpg';
import showcaseRiskImg from '../assets/images/showcase_risk_factors_1796071303193.jpg';
import showcaseLibraryImg from '../assets/images/showcase_library_research_1796071303340.jpg';
import showcaseAdminImg from '../assets/images/showcase_admin_repository_1796071303621.jpg';
import showcaseAcademyImg from '../assets/images/showcase_academy_lms_1796072740665.jpg';
import showcaseRheumImg from '../assets/images/showcase_rheumatology_vdr_1796072319191.jpg';

interface HomeDashboardViewProps {
  onNavigate: (section: AppSection) => void;
  onAskInChat: (prompt: string, contextTag?: string) => void;
  isSidebarVisible?: boolean;
  onToggleSidebar?: () => void;
}

interface ShowcaseModuleCard {
  id: AppSection;
  title: string;
  status: 'active' | 'development';
  statusLabel: 'Disponible' | 'En desarrollo';
  imageSrc: string;
  imageAlt: string;
}

const SHOWCASE_MODULES: ShowcaseModuleCard[] = [
  {
    id: 'chat',
    title: 'Chat científico',
    status: 'active',
    statusLabel: 'Disponible',
    imageSrc: showcaseChatImg,
    imageAlt:
      'Ilustración médica 3D de inteligencia artificial biomédica y redes neuronales de análisis científico',
  },
  {
    id: 'metabolism',
    title: 'Metabolismo de vitamina D',
    status: 'active',
    statusLabel: 'Disponible',
    imageSrc: showcaseMetabolismImg,
    imageAlt:
      'Ilustración anatómica 3D de síntesis cutánea de vitamina D por radiación UVB y activación en hígado y riñones',
  },
  {
    id: 'lab',
    title: 'Analizador de laboratorio',
    status: 'active',
    statusLabel: 'Disponible',
    imageSrc: showcaseLabImg,
    imageAlt:
      'Ilustración 3D de laboratorio clínico y análisis óptico de biomarcadores séricos 25(OH)D',
  },
  {
    id: 'risk',
    title: 'Evaluación de factores de riesgo',
    status: 'active',
    statusLabel: 'Disponible',
    imageSrc: showcaseRiskImg,
    imageAlt:
      'Ilustración 3D de salud fisiológica, estructura molecular de vitamina D y factores ambientales',
  },
  {
    id: 'library',
    title: 'Biblioteca científica',
    status: 'active',
    statusLabel: 'Disponible',
    imageSrc: showcaseLibraryImg,
    imageAlt:
      'Ilustración científica de investigación biomédica, microscopía óptica y literatura académica',
  },
  {
    id: 'admin',
    title: 'Administrar conocimientos',
    status: 'active',
    statusLabel: 'Disponible',
    imageSrc: showcaseAdminImg,
    imageAlt:
      'Ilustración 3D de repositorio digital de documentos científicos y nodos vectoriales',
  },
  {
    id: 'academy',
    title: 'Academia científica',
    status: 'active',
    statusLabel: 'Disponible',
    imageSrc: showcaseAcademyImg,
    imageAlt:
      'Ilustración médica 3D de formación académica sobre vitamina D, estructura molecular y literatura científica',
  },
  {
    id: 'rheumatology',
    title: 'Reumatología e inmunología',
    status: 'development',
    statusLabel: 'En desarrollo',
    imageSrc: showcaseRheumImg,
    imageAlt:
      'Ilustración médica 3D de células inmunitarias y señalización molecular mediante receptor nuclear VDR',
  },
];

export function HomeDashboardView({
  onNavigate,
  onAskInChat,
  isSidebarVisible = true,
  onToggleSidebar,
}: HomeDashboardViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleModules = useMemo(() => {
    if (!normalizedQuery) return SHOWCASE_MODULES;
    return SHOWCASE_MODULES.filter(
      (mod) =>
        mod.title.toLowerCase().includes(normalizedQuery) ||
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
    <div className="relative h-full overflow-y-auto bg-solar-canvas">
      <ScientificSolarBackground variant="dashboard" />

      {/* Encabezado principal azul profundo (#102A43) con acentos solares, buscador y acceso al Chat */}
      <header className="relative z-10 overflow-hidden bg-gradient-to-br from-[#0B1F33] via-solar-navy to-[#153A5C] text-white border-b border-solar-navy-mid shadow-sm">
        {/* Halos de luz solar UVB y detalle molecular científico sutil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 w-96 h-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(244, 185, 66, 0.22) 0%, rgba(54, 197, 216, 0.08) 48%, rgba(16, 42, 67, 0) 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/4 w-96 h-72 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 175, 160, 0.18) 0%, rgba(16, 42, 67, 0) 70%)',
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 260"
          className="pointer-events-none hidden md:block absolute right-0 top-0 h-full w-auto opacity-25"
          fill="none"
        >
          <circle cx="520" cy="40" r="110" stroke="#F4B942" strokeOpacity="0.45" strokeWidth="1" />
          <circle
            cx="520"
            cy="40"
            r="165"
            stroke="#36C5D8"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="4 7"
          />
          <g transform="translate(335, 95) rotate(-10)" stroke="#36C5D8" strokeWidth="1.2">
            <polygon points="0,42 26,27 52,42 52,72 26,87 0,72" />
            <polyline points="52,72 80,82 106,62 134,72" />
            <polygon points="134,42 160,27 186,42 186,72 160,87 134,72" />
            <polygon points="186,42 214,34 232,57 214,80 186,72" />
            <circle cx="26" cy="27" r="3" fill="#F4B942" stroke="none" />
            <circle cx="134" cy="72" r="3" fill="#00AFA0" stroke="none" />
          </g>
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 lg:py-7 space-y-6">
          {/* Fila superior: menú lateral, logotipo VITAMIN D AI, buscador y acceso al Chat */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {onToggleSidebar && (
                <button
                  type="button"
                  onClick={onToggleSidebar}
                  aria-label={
                    isSidebarVisible
                      ? 'Ocultar barra lateral'
                      : 'Mostrar barra lateral'
                  }
                  aria-expanded={isSidebarVisible}
                  title={
                    isSidebarVisible
                      ? 'Ocultar barra lateral'
                      : 'Mostrar barra lateral'
                  }
                  className="hidden lg:inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/15 hover:border-solar-cyan/60 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan"
                >
                  <Menu className="w-5 h-5" aria-hidden="true" />
                </button>
              )}

              <div className="w-10 h-10 rounded-xl bg-[#0A1E31] border border-solar-gold/45 flex items-center justify-center shrink-0 shadow-xs">
                <Sun className="w-5 h-5 text-solar-gold" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="block text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap">
                  VITAMIN D AI
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full xl:w-auto">
              <form
                onSubmit={handleSearchSubmit}
                className="relative flex-1 sm:min-w-[260px] xl:w-80"
              >
                <Search
                  className="w-4 h-4 text-solar-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar módulo o tema..."
                  aria-label="Buscar módulo o contenido de la plataforma"
                  className="w-full min-h-[44px] rounded-xl border border-white/20 bg-white/95 pl-10 pr-9 py-2 text-sm text-solar-navy placeholder:text-solar-ink-muted shadow-xs focus:bg-white focus:border-solar-cyan focus:outline-none focus:ring-2 focus:ring-solar-cyan/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-solar-ink-muted hover:text-solar-navy rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </form>

              <button
                type="button"
                onClick={() => onNavigate('chat')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-solar-teal text-solar-navy text-sm font-semibold hover:bg-solar-teal-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan whitespace-nowrap shrink-0 shadow-xs"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chat científico</span>
              </button>
            </div>
          </div>

          {/* Fila principal: título destacado, subtítulo y controles de vista */}
          <div className="pt-5 border-t border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-solar-gold">
                <Sun className="w-3.5 h-3.5 text-solar-gold shrink-0" aria-hidden="true" />
                <span>Plataforma científica especializada</span>
              </div>

              <h1
                className="text-2xl sm:text-3xl lg:text-[2.35rem] font-bold tracking-tight text-white leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Explora la ciencia de la vitamina D
              </h1>

              <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
                Investigación, metabolismo e inmunología
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <span className="text-xs font-medium text-slate-100 tabular-nums px-3 py-2 rounded-lg bg-white/10 border border-white/15 whitespace-nowrap">
                7 disponibles · 1 en desarrollo
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Cuadrícula Showcase de los 7 módulos */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-9">
        <section aria-labelledby="showcase-modules-title" className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="showcase-modules-title"
              className="text-base sm:text-lg font-bold text-solar-navy tracking-tight"
            >
              Módulos de la plataforma
            </h2>
          </div>

          {visibleModules.length === 0 ? (
            <div className="bg-solar-surface rounded-2xl border border-solar-border p-8 text-center space-y-3 shadow-xs">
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
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Consultar en Chat científico</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleModules.map((mod, idx) => {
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
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className="group relative overflow-hidden rounded-2xl border border-solar-navy/25 bg-solar-navy text-left shadow-md hover:shadow-xl hover:border-solar-cyan/75 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan w-full aspect-[3/4] min-h-[320px]"
                  >
                    {/* Ilustración médica 3D de fondo */}
                    <img
                      src={mod.imageSrc}
                      alt={mod.imageAlt}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Degradado oscuro calibrado para contraste y profundidad */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061523]/95 via-[#0D253C]/55 to-[#0B1E30]/20 transition-opacity duration-300 group-hover:from-[#05121F]/95 group-hover:via-[#0D253C]/45"
                    />

                    {/* Contenido exclusivo de tarjeta showcase: estado arriba, título y enlace abajo */}
                    <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                      <div className="flex items-center justify-end">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold backdrop-blur-md border whitespace-nowrap ${
                            isDev
                              ? 'bg-[#102A43]/85 border-solar-gold/50 text-solar-gold'
                              : 'bg-[#081C2E]/85 border-solar-cyan/45 text-[#88EDF7]'
                          }`}
                        >
                          {isDev ? (
                            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <CheckCircle2
                              className="w-3.5 h-3.5 shrink-0 text-solar-teal"
                              aria-hidden="true"
                            />
                          )}
                          <span>{mod.statusLabel}</span>
                        </span>
                      </div>

                      <div className="space-y-3 pt-6">
                        <h3 className="text-xl sm:text-[22px] font-bold text-white leading-snug tracking-tight">
                          {mod.title}
                        </h3>

                        <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs sm:text-sm font-semibold text-solar-cyan group-hover:text-solar-gold transition-colors">
                          <span>Explorar módulo</span>
                          <ArrowUpRight
                            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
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

import { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Droplets,
  ExternalLink,
  FlaskConical,
  HelpCircle,
  Layers,
  MessageSquare,
  Microscope,
  Minus,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Sun,
  XCircle,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ANATOMICAL_METABOLISM_STAGES,
  HORMONE_SCENARIOS,
  METABOLISM_QUIZ_QUESTIONS,
  METABOLITE_COMPARISON,
  REGULATOR_FACTORS,
  SCIENTIFIC_GLOSSARY,
  type AnatomicalMetabolismStage,
  type AnatomicalStageId,
  type RegulatorId,
} from '../data/vitaminDMetabolismData';
import type { AppSection } from '../types/vitaminD';
import { LIBRARY_RESOURCES } from '../utils/vitaminDCalculations';
import {
  EndocrineNetworkSvg,
  HumanMetabolismAtlasSvg,
  OrganDetailIllustrationSvg,
} from './MetabolismIllustrations';

interface MetabolismViewProps {
  onNavigate: (section: AppSection) => void;
  onAskInChat: (prompt: string, contextTag?: string) => void;
}

const REFERENCE_IDS = ['nih-ods', 'nasem-2011', 'endocrine-2024', 'endocrine-2011'];

function getStageIcon(id: AnatomicalStageId) {
  switch (id) {
    case 'skin':
      return Sun;
    case 'blood':
      return Droplets;
    case 'liver':
      return Layers;
    case 'kidney':
      return FlaskConical;
    case 'extrarenal':
      return Activity;
    case 'target':
      return Microscope;
  }
}

function getVariantAccent(variant: AnatomicalMetabolismStage['chemicalFormVariant']) {
  switch (variant) {
    case 'precursor':
      return {
        labelText: 'text-amber-800',
        border: 'border-amber-200',
        softBg: 'bg-amber-50/70',
        iconColor: 'text-amber-700',
      };
    case 'circulating':
      return {
        labelText: 'text-sky-800',
        border: 'border-sky-200',
        softBg: 'bg-sky-50/70',
        iconColor: 'text-sky-700',
      };
    case 'extrarenal':
      return {
        labelText: 'text-teal-800',
        border: 'border-teal-200',
        softBg: 'bg-teal-50/70',
        iconColor: 'text-teal-700',
      };
    case 'hormone':
      return {
        labelText: 'text-emerald-800',
        border: 'border-emerald-200',
        softBg: 'bg-emerald-50/70',
        iconColor: 'text-emerald-700',
      };
  }
}

function DirectionIndicator({
  direction,
  label,
}: {
  direction: 'up' | 'down' | 'balanced';
  label: string;
}) {
  if (direction === 'up') {
    return (
      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
        <ArrowUp className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </div>
    );
  }
  if (direction === 'down') {
    return (
      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800">
        <ArrowDown className="w-3.5 h-3.5 text-rose-700 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </div>
    );
  }
  return (
    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
      <Minus className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function MetabolismView({ onNavigate, onAskInChat }: MetabolismViewProps) {
  const prefersReducedMotion = useReducedMotion();

  // Single unified active anatomical/biochemical stage (1..6)
  const [selectedStageId, setSelectedStageId] = useState<AnatomicalStageId>('skin');
  const [showAllDeepStages, setShowAllDeepStages] = useState(false);

  // Hormonal regulation interactive panel state
  const [selectedScenarioId, setSelectedScenarioId] = useState(HORMONE_SCENARIOS[0].id);
  const [selectedRegulatorId, setSelectedRegulatorId] = useState<RegulatorId>('pth');

  // Glossary state
  const [openGlossaryTerms, setOpenGlossaryTerms] = useState<Record<string, boolean>>({
    CYP2R1: true,
    CYP27B1: true,
  });

  // Quiz state (10 questions)
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const selectedStageIndex = useMemo(() => {
    const idx = ANATOMICAL_METABOLISM_STAGES.findIndex((s) => s.id === selectedStageId);
    return idx >= 0 ? idx : 0;
  }, [selectedStageId]);

  const activeStage =
    ANATOMICAL_METABOLISM_STAGES[selectedStageIndex] ?? ANATOMICAL_METABOLISM_STAGES[0];

  const activeScenario =
    HORMONE_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? HORMONE_SCENARIOS[0];

  const activeRegulator =
    REGULATOR_FACTORS.find((r) => r.id === selectedRegulatorId) ?? REGULATOR_FACTORS[0];

  const metabolismReferences = useMemo(
    () => LIBRARY_RESOURCES.filter((res) => REFERENCE_IDS.includes(res.id)),
    []
  );

  const quizStats = useMemo(() => {
    const total = METABOLISM_QUIZ_QUESTIONS.length;
    let answered = 0;
    let correct = 0;
    for (const q of METABOLISM_QUIZ_QUESTIONS) {
      if (typeof quizAnswers[q.id] === 'number') {
        answered += 1;
        if (quizAnswers[q.id] === q.correctIndex) {
          correct += 1;
        }
      }
    }
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    return {
      total,
      answered,
      correct,
      percentage,
      completed: answered === total,
    };
  }, [quizAnswers]);

  const handlePrevStage = () => {
    if (selectedStageIndex > 0) {
      setSelectedStageId(ANATOMICAL_METABOLISM_STAGES[selectedStageIndex - 1].id);
    }
  };

  const handleNextStage = () => {
    if (selectedStageIndex < ANATOMICAL_METABOLISM_STAGES.length - 1) {
      setSelectedStageId(ANATOMICAL_METABOLISM_STAGES[selectedStageIndex + 1].id);
    }
  };

  const handleSelectStageAndScroll = (id: AnatomicalStageId) => {
    setSelectedStageId(id);
    const target = document.getElementById('anatomical-journey');
    target?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const toggleGlossaryTerm = (term: string) => {
    setOpenGlossaryTerms((prev) => ({
      ...prev,
      [term]: !prev[term],
    }));
  };

  const allGlossaryExpanded = SCIENTIFIC_GLOSSARY.every(
    (entry) => Boolean(openGlossaryTerms[entry.term])
  );

  const handleToggleAllGlossary = () => {
    const nextState = !allGlossaryExpanded;
    const mapped: Record<string, boolean> = {};
    for (const entry of SCIENTIFIC_GLOSSARY) {
      mapped[entry.term] = nextState;
    }
    setOpenGlossaryTerms(mapped);
  };

  const handleSelectQuizOption = (questionId: number, optionIndex: number) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
  };

  const activeAccent = getVariantAccent(activeStage.chemicalFormVariant);

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-10">
        {/* A. Encabezado académico */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver a Inicio</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Atlas anatómico y bioquímico · 6 etapas</span>
              </span>
              <button
                type="button"
                onClick={() =>
                  onAskInChat(
                    'Explica de forma integrada el recorrido anatómico y bioquímico completo de la vitamina D: síntesis cutánea, transporte en DBP, CYP2R1 hepática, CYP27B1 renal y extrarrenal, señalización VDR–RXR y catabolismo por CYP24A1.',
                    'Consulta desde Módulo Metabolismo de la vitamina D'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Consultar en Chat científico</span>
              </button>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-blue-700 shrink-0">
              <Activity className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-2 min-w-0">
              <p className="text-xs font-medium text-sky-700">
                Atlas médico interactivo · Bioquímica · Fisiología endocrina
              </p>
              <h1
                className="text-2xl sm:text-3xl font-bold text-blue-950 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Metabolismo de la vitamina D
              </h1>
              <p className="text-sm sm:text-base font-medium text-slate-700">
                Síntesis, transporte, activación enzimática, regulación endocrina y acción biológica
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                Explora paso a paso el recorrido anatómico de la vitamina D desde la epidermis y el
                torrente sanguíneo hasta el hígado, los riñones, las células inmunitarias y el
                núcleo de la célula diana. Selecciona cualquier órgano en el atlas para inspeccionar
                su reacción bioquímica, enzimas y regulación fisiológica.
              </p>
            </div>
          </div>

          {/* Barra visual de progreso de las 6 etapas anatómicas */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-blue-950">
                Secuencia anatómica del metabolismo
              </span>
              <span className="font-mono text-slate-500 tabular-nums">
                Etapa activa: {activeStage.number} / {ANATOMICAL_METABOLISM_STAGES.length}
              </span>
            </div>

            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
              role="navigation"
              aria-label="Etapas anatómicas del metabolismo de la vitamina D"
            >
              {ANATOMICAL_METABOLISM_STAGES.map((stage, index) => {
                const Icon = getStageIcon(stage.id);
                const isSelected = stage.id === activeStage.id;
                const isCompleted = index < selectedStageIndex;

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleSelectStageAndScroll(stage.id)}
                    className={`text-left rounded-lg border px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      isSelected
                        ? 'bg-sky-50 border-blue-600 text-blue-950 shadow-xs'
                        : isCompleted
                        ? 'bg-white border-sky-200 text-slate-800 hover:bg-sky-50/50'
                        : 'bg-slate-50/70 border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[11px] font-mono tabular-nums mb-0.5">
                      <span className={isSelected ? 'text-blue-700 font-semibold' : 'text-slate-500'}>
                        Etapa {stage.number}
                      </span>
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-blue-700' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="text-xs font-semibold leading-snug truncate">
                      {stage.organLabel}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {stage.pathwayTypeLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* B. Sección principal: Recorrido anatómico del metabolismo de la vitamina D */}
        <section id="anatomical-journey" className="space-y-4 scroll-mt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-sky-700 mb-1">
                Atlas anatómico y bioquímico interactivo
              </p>
              <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
                Recorrido anatómico del metabolismo de la vitamina D
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Haz clic sobre cualquier órgano en la figura humana o en la barra de etapas
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-6">
            {/* Leyenda de diferenciación química y fisiológica */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-4 border-b border-slate-100 text-xs">
              <span className="inline-flex items-center gap-1.5 text-amber-800 font-medium">
                <Sun className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
                <span>Síntesis cutánea y transporte · D₃ / DBP</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sky-800 font-medium">
                <FlaskConical className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                <span>Hidroxilación hepática · 25(OH)D (biomarcador)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-800 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Activación renal y acción VDR · 1,25(OH)₂D (hormona activa)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-teal-800 font-medium">
                <Activity className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Activación extrarrenal local · Inmunidad</span>
              </span>
            </div>

            {/* Layout principal: Atlas anatómico central (izq) + Panel bioquímico interactivo (der) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Columna Izquierda: Figura anatómica interactiva + selector rápido */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
                  <HumanMetabolismAtlasSvg
                    selectedStageId={activeStage.id}
                    onSelectStage={setSelectedStageId}
                  />
                </div>

                {/* Ilustración médica detallada del órgano/tejido seleccionado */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-blue-950">
                      Ilustración anatómica y celular · {activeStage.organLabel}
                    </span>
                    <span className="text-[11px] font-mono text-sky-700 tabular-nums">
                      Etapa {activeStage.stepNumber}
                    </span>
                  </div>
                  <OrganDetailIllustrationSvg stageId={activeStage.id} />
                </div>
              </div>

              {/* Columna Derecha: Panel bioquímico interactivo completo */}
              <motion.div
                key={activeStage.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-5"
              >
                {/* Encabezado del panel + Botones Etapa anterior / Siguiente etapa */}
                <div className="space-y-3 pb-4 border-b border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-blue-700 tabular-nums">
                        Etapa {activeStage.stepNumber} de 0{ANATOMICAL_METABOLISM_STAGES.length}
                      </span>
                      <span className="text-slate-400" aria-hidden="true">
                        ·
                      </span>
                      <span className={`font-semibold ${activeAccent.labelText}`}>
                        {activeStage.chemicalFormTag}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={selectedStageIndex === 0}
                        onClick={handlePrevStage}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Etapa anterior</span>
                      </button>
                      <button
                        type="button"
                        disabled={
                          selectedStageIndex === ANATOMICAL_METABOLISM_STAGES.length - 1
                        }
                        onClick={handleNextStage}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-700 text-xs font-medium text-white hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                      >
                        <span>Siguiente etapa</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-blue-950">
                      {activeStage.organLabel} — {activeStage.shortTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {activeStage.metabolicFunction}
                    </p>
                  </div>
                </div>

                {/* Diagrama visual vertical de reacción bioquímica */}
                <div className="rounded-xl bg-white border border-sky-200 p-4 space-y-2">
                  <div className="text-[11px] font-semibold text-sky-700">
                    Diagrama de reacción bioquímica
                  </div>

                  <div className="flex flex-col items-stretch gap-1.5">
                    {activeStage.reactionDiagram.map((step, idx) => (
                      <div key={step.label} className="flex flex-col items-center">
                        <div
                          className={`w-full rounded-lg border px-3.5 py-2.5 text-center ${
                            step.role === 'substrate'
                              ? 'bg-slate-50 border-slate-200'
                              : step.role === 'enzyme'
                              ? 'bg-sky-50 border-sky-200'
                              : 'bg-blue-50/70 border-blue-300'
                          }`}
                        >
                          <div
                            className={`text-xs font-bold tracking-wide ${
                              step.role === 'enzyme'
                                ? 'text-blue-800 font-mono'
                                : step.role === 'product'
                                ? 'text-blue-950'
                                : 'text-slate-900'
                            }`}
                          >
                            {step.label}
                          </div>
                          {step.sublabel && (
                            <div className="text-[11px] text-slate-600 mt-0.5">
                              {step.sublabel}
                            </div>
                          )}
                        </div>
                        {idx < activeStage.reactionDiagram.length - 1 && (
                          <ArrowDown
                            className="w-4 h-4 text-sky-600 my-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ficha bioquímica y anatómica completa (todos los campos solicitados) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                    <div className="text-[11px] font-semibold text-slate-500">
                      Localización anatómica
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      {activeStage.anatomicalLocation}
                    </p>
                  </div>

                  <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                    <div className="text-[11px] font-semibold text-slate-500">
                      Sustrato inicial
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      {activeStage.substrate}
                    </p>
                  </div>

                  <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                    <div className="text-[11px] font-semibold text-slate-500">
                      Enzima o mecanismo responsable
                    </div>
                    <p className="text-xs font-medium text-blue-950 leading-relaxed">
                      {activeStage.enzyme}
                    </p>
                  </div>

                  <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                    <div className="text-[11px] font-semibold text-slate-500">
                      Producto formado
                    </div>
                    <p className="text-xs font-medium text-blue-950 leading-relaxed">
                      {activeStage.product}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Fórmula bioquímica
                  </div>
                  <p className="text-xs font-mono text-blue-950 leading-relaxed">
                    {activeStage.biochemicalFormula}
                  </p>
                </div>

                <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                  <div className="text-xs font-semibold text-slate-900">
                    Mecanismo de regulación
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    {activeStage.regulationMechanism}
                  </p>
                </div>

                <div className="rounded-lg bg-sky-50/70 border border-sky-200 p-3.5 space-y-1">
                  <div className="text-xs font-semibold text-blue-950">
                    Importancia fisiológica y clínica
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    {activeStage.clinicalImportance}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onAskInChat(
                        `Explica en detalle la etapa ${activeStage.number} (${activeStage.organLabel}: ${activeStage.shortTitle}) del metabolismo de la vitamina D, incluyendo sustrato (${activeStage.substrate}), enzima (${activeStage.enzyme}), producto (${activeStage.product}) y regulación.`,
                        `Atlas anatómico · ${activeStage.organLabel}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-xs font-medium text-blue-800 hover:bg-sky-50 hover:border-sky-300 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Consultar esta etapa en Chat científico</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={selectedStageIndex === 0}
                      onClick={handlePrevStage}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Anterior</span>
                    </button>
                    <button
                      type="button"
                      disabled={
                        selectedStageIndex === ANATOMICAL_METABOLISM_STAGES.length - 1
                      }
                      onClick={handleNextStage}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-700 text-xs font-medium text-white hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <span>Siguiente</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Aclaración clínica esencial D3 vs 25(OH)D vs 1,25(OH)2D */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs text-amber-950 leading-relaxed">
                <strong className="font-semibold">Diferenciación clínica esencial:</strong> no debe
                confundirse el precursor{' '}
                <span className="font-semibold">colecalciferol (D₃)</span> con el metabolito
                circulante de reserva{' '}
                <span className="font-semibold">25(OH)D (calcidiol)</span> —que es el biomarcador
                solicitado en laboratorio clínico—, ni este último con{' '}
                <span className="font-semibold">1,25(OH)₂D (calcitriol)</span>, que es la hormona
                activa de vida media corta y puede permanecer normal o elevada por PTH alta incluso
                en presencia de deficiencia de reservas.
              </div>
            </div>
          </div>
        </section>

        {/* C. Desarrollo detallado de las 6 etapas del recorrido */}
        <section id="metabolism-stages" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-sky-700 mb-1">
                Contenidos detallados de la etapa seleccionada y vista completa
              </p>
              <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
                Fundamentos bioquímicos de las 6 etapas
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllDeepStages((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-700" />
              <span>
                {showAllDeepStages
                  ? 'Mostrar solo etapa seleccionada'
                  : 'Ver las 6 etapas desplegadas'}
              </span>
            </button>
          </div>

          {!showAllDeepStages ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-mono font-semibold text-blue-700 tabular-nums">
                    Etapa {activeStage.number} de {ANATOMICAL_METABOLISM_STAGES.length} ·{' '}
                    {activeStage.organLabel}
                  </span>
                  <h3 className="text-lg font-semibold text-blue-950 mt-0.5">
                    {activeStage.shortTitle}
                  </h3>
                </div>
                <span className="text-xs text-slate-500">
                  Sincronizado con el órgano seleccionado en el atlas
                </span>
              </div>

              <div className="rounded-lg bg-sky-50/70 border border-sky-200 p-4 text-xs sm:text-sm text-blue-950 leading-relaxed">
                <strong className="font-semibold">Idea central:</strong>{' '}
                {activeStage.keyTakeaway}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {activeStage.deepBlocks.map((block) => (
                  <div
                    key={block.heading}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 space-y-2.5"
                  >
                    <h4 className="text-sm font-semibold text-blue-950">
                      {block.heading}
                    </h4>
                    <ul className="space-y-2">
                      {block.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {ANATOMICAL_METABOLISM_STAGES.map((stage) => (
                <article
                  key={stage.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-mono font-semibold text-blue-700 tabular-nums">
                        Etapa {stage.number} de {ANATOMICAL_METABOLISM_STAGES.length} ·{' '}
                        {stage.organLabel}
                      </span>
                      <h3 className="text-lg font-semibold text-blue-950 mt-0.5">
                        {stage.shortTitle}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectStageAndScroll(stage.id)}
                      className="text-xs font-medium text-blue-700 hover:text-blue-900"
                    >
                      Inspeccionar en el atlas
                    </button>
                  </div>

                  <div className="rounded-lg bg-sky-50/70 border border-sky-200 p-3.5 text-xs sm:text-sm text-blue-950 leading-relaxed">
                    <strong className="font-semibold">Idea central:</strong>{' '}
                    {stage.keyTakeaway}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {stage.deepBlocks.map((block) => (
                      <div
                        key={block.heading}
                        className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2"
                      >
                        <h4 className="text-sm font-semibold text-blue-950">
                          {block.heading}
                        </h4>
                        <ul className="space-y-1.5">
                          {block.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                            >
                              <span
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* D. Panel de regulación endocrina (con esquema gráfico interactivo) */}
        <section id="hormone-regulation" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-sky-700 mb-1">
                Control endocrino renal · Flechas estimuladoras (+) e inhibidoras (−)
              </p>
              <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
                Panel de regulación endocrina
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Selecciona un escenario fisiológico o haz clic sobre cualquier regulador en el diagrama
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-6">
            {/* Selector de escenario fisiológico */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-800">
                1. Selecciona un escenario fisiológico interactivo
              </div>
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
                role="tablist"
                aria-label="Escenarios de regulación hormonal"
              >
                {HORMONE_SCENARIOS.map((scenario) => {
                  const isActive = scenario.id === activeScenario.id;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedScenarioId(scenario.id)}
                      className={`text-left rounded-xl border p-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        isActive
                          ? 'bg-sky-50 border-blue-600 text-blue-950 shadow-xs'
                          : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white hover:border-sky-300'
                      }`}
                    >
                      <div className="text-xs font-semibold leading-snug">
                        {scenario.label}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {scenario.triggerSummary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Esquema gráfico interactivo de regulación endocrina */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-4">
              <EndocrineNetworkSvg
                scenario={activeScenario}
                selectedRegulatorId={selectedRegulatorId}
                onSelectRegulator={setSelectedRegulatorId}
              />
            </div>

            {/* Indicadores direccionales del escenario seleccionado */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    Hormona paratiroidea (PTH)
                  </div>
                  <div className="text-xs font-semibold text-blue-950">
                    {activeScenario.pthEffect}
                  </div>
                </div>

                <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    Factor FGF23
                  </div>
                  <div className="text-xs font-semibold text-blue-950">
                    {activeScenario.fgf23Effect}
                  </div>
                </div>

                <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    Activación renal (CYP27B1)
                  </div>
                  <DirectionIndicator
                    direction={activeScenario.cyp27b1Direction}
                    label={activeScenario.cyp27b1Label}
                  />
                </div>

                <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    Catabolismo (CYP24A1)
                  </div>
                  <DirectionIndicator
                    direction={activeScenario.cyp24a1Direction}
                    label={activeScenario.cyp24a1Label}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-lg bg-white border border-sky-200 p-4 space-y-1">
                  <div className="text-xs font-semibold text-blue-950">
                    Efecto neto sobre 1,25(OH)₂D (calcitriol)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {activeScenario.calcitriolNetEffect}
                  </p>
                </div>

                <div className="rounded-lg bg-white border border-slate-200 p-4 space-y-1">
                  <div className="text-xs font-semibold text-slate-900">
                    Mecanismo de retroalimentación negativa
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {activeScenario.feedbackMechanism}
                  </p>
                </div>
              </div>
            </div>

            {/* Desglose de los 7 reguladores clave */}
            <div className="pt-2 space-y-3">
              <div className="text-xs font-semibold text-slate-800">
                2. Detalle de cada regulador del eje endocrino (7 factores)
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-5 space-y-1.5">
                  {REGULATOR_FACTORS.map((factor) => {
                    const isSelected = factor.id === activeRegulator.id;
                    return (
                      <button
                        key={factor.id}
                        type="button"
                        onClick={() => setSelectedRegulatorId(factor.id)}
                        className={`w-full text-left rounded-lg border px-3.5 py-2.5 transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                          isSelected
                            ? 'bg-sky-50 border-blue-600 text-blue-950'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">
                            {factor.name}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {factor.roleType}
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-blue-700' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div>
                      <div className="text-xs font-medium text-sky-700">
                        {activeRegulator.roleType}
                      </div>
                      <h3 className="text-base font-semibold text-blue-950 mt-0.5">
                        {activeRegulator.name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-lg bg-white border border-slate-200 p-3.5">
                        <div className="text-[11px] font-semibold text-slate-500 mb-1">
                          Acción sobre CYP27B1
                        </div>
                        <p className="text-xs font-medium text-slate-900 leading-relaxed">
                          {activeRegulator.effectOnCyp27b1}
                        </p>
                      </div>

                      <div className="rounded-lg bg-white border border-slate-200 p-3.5">
                        <div className="text-[11px] font-semibold text-slate-500 mb-1">
                          Acción sobre CYP24A1
                        </div>
                        <p className="text-xs font-medium text-slate-900 leading-relaxed">
                          {activeRegulator.effectOnCyp24a1}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-lg bg-white border border-slate-200 p-4">
                      <div className="text-xs font-semibold text-slate-900 mb-1">
                        Mecanismo fisiológico
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {activeRegulator.mechanism}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* E. Comparación de metabolitos */}
        <section id="metabolite-comparison" className="space-y-4">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-1">
              Diferenciación bioquímica y diagnóstica
            </p>
            <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
              Comparación de metabolitos de la vitamina D
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-3xl">
              Contrasta el precursor inicial, el biomarcador circulante de laboratorio y la
              hormona biológicamente activa para evitar errores frecuentes de interpretación.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {METABOLITE_COMPARISON.map((card) => {
              const accent = getVariantAccent(card.variant);
              return (
                <article
                  key={card.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="pb-3 border-b border-slate-100">
                      <div className={`text-xs font-semibold ${accent.labelText} mb-1`}>
                        {card.classification}
                      </div>
                      <h3 className="text-lg font-bold text-blue-950">{card.name}</h3>
                      <div className="text-xs font-mono text-slate-600 mt-0.5">
                        {card.chemicalSymbol}
                      </div>
                    </div>

                    <dl className="space-y-3 text-xs sm:text-[13px]">
                      <div>
                        <dt className="font-semibold text-slate-900">Origen</dt>
                        <dd className="text-slate-600 mt-0.5 leading-relaxed">
                          {card.origin}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-900">Lugar de formación</dt>
                        <dd className="text-slate-600 mt-0.5 leading-relaxed">
                          {card.formationSite}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-900">Función biológica</dt>
                        <dd className="text-slate-600 mt-0.5 leading-relaxed">
                          {card.biologicalFunction}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-900">Relevancia clínica</dt>
                        <dd className="text-slate-600 mt-0.5 leading-relaxed">
                          {card.clinicalRelevance}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div
                    className={`rounded-lg border p-3 text-xs leading-relaxed ${accent.softBg} ${accent.border} ${accent.labelText}`}
                  >
                    <strong>Nota clave:</strong> {card.clarificationNote}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* F. Glosario científico */}
        <section id="scientific-glossary" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-sky-700 mb-1">
                Terminología esencial ({SCIENTIFIC_GLOSSARY.length} términos)
              </p>
              <h2 className="text-xl font-semibold text-blue-950 tracking-tight">
                Glosario científico del metabolismo
              </h2>
            </div>

            <button
              type="button"
              onClick={handleToggleAllGlossary}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>{allGlossaryExpanded ? 'Contraer todos' : 'Expandir todos'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SCIENTIFIC_GLOSSARY.map((entry) => {
              const isOpen = Boolean(openGlossaryTerms[entry.term]);
              return (
                <div
                  key={entry.term}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleGlossaryTerm(entry.term)}
                    className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-blue-950 font-mono">
                          {entry.term}
                        </span>
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-xs font-medium text-sky-700">
                          {entry.category}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 truncate mt-0.5">
                        {entry.fullName}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50/50">
                      {entry.definition}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* G. Evaluación del aprendizaje (Quiz interactivo de 10 preguntas) */}
        <section id="metabolism-quiz" className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <p className="text-xs font-medium text-sky-700 mb-1">
                  Autoevaluación formativa
                </p>
                <h2 className="text-xl font-semibold text-blue-950 tracking-tight flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                  <span>Evaluación del aprendizaje</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Responde las {quizStats.total} preguntas de opción múltiple para verificar tu
                  comprensión de las enzimas, los metabolitos y la regulación endocrina.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs tabular-nums">
                  <span className="text-slate-600">Respondidas: </span>
                  <strong className="text-blue-950">
                    {quizStats.answered} / {quizStats.total}
                  </strong>
                  <span className="mx-2 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-600">Aciertos: </span>
                  <strong className="text-emerald-700">{quizStats.correct}</strong>
                </div>

                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar evaluación</span>
                </button>
              </div>
            </div>

            {/* Resultado final cuando todas las preguntas fueron respondidas */}
            {quizStats.completed && (
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-sky-800">
                    Resultado de la autoevaluación
                  </div>
                  <div className="text-lg font-bold text-blue-950 tabular-nums">
                    Puntuación final: {quizStats.correct} de {quizStats.total} (
                    {quizStats.percentage}%)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700">
                    {quizStats.percentage >= 80
                      ? 'Dominio sólido del metabolismo de la vitamina D, sus enzimas clave y su control hormonal.'
                      : 'Revisa las explicaciones retroalimentadas de las preguntas marcadas y vuelve a repasar las etapas en el atlas anatómico.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Volver a realizar el cuestionario</span>
                </button>
              </div>
            )}

            {/* Lista de 10 preguntas interactivas con retroalimentación inmediata */}
            <div className="space-y-4">
              {METABOLISM_QUIZ_QUESTIONS.map((q) => {
                const chosen = quizAnswers[q.id];
                const isAnswered = typeof chosen === 'number';
                const isCorrect = isAnswered && chosen === q.correctIndex;

                return (
                  <article
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-semibold text-blue-950 leading-snug">
                        <span className="font-mono text-blue-700 mr-1.5 tabular-nums">
                          {q.id}.
                        </span>
                        {q.question}
                      </h3>
                      {isAnswered && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          )}
                          <span>{isCorrect ? 'Correcta' : 'Revisar'}</span>
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {q.options.map((option, optionIdx) => {
                        const isOptionSelected = chosen === optionIdx;
                        const isOptionCorrect = optionIdx === q.correctIndex;

                        let optionClasses =
                          'bg-white border-slate-200 text-slate-800 hover:border-sky-300 hover:bg-sky-50/40';
                        if (isAnswered) {
                          if (isOptionCorrect) {
                            optionClasses =
                              'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                          } else if (isOptionSelected && !isOptionCorrect) {
                            optionClasses = 'bg-rose-50 border-rose-400 text-rose-950';
                          } else {
                            optionClasses =
                              'bg-white/70 border-slate-200 text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => handleSelectQuizOption(q.id, optionIdx)}
                            className={`text-left rounded-lg border px-3.5 py-2.5 text-xs sm:text-[13px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 flex items-start gap-2 ${optionClasses}`}
                          >
                            <span className="font-mono font-semibold shrink-0">
                              {String.fromCharCode(65 + optionIdx)}.
                            </span>
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`rounded-lg border p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                            : 'bg-sky-50/70 border-sky-200 text-blue-950'
                        }`}
                      >
                        <strong>Explicación científica:</strong> {q.explanation}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* H. Fuentes reales de la plataforma (LIBRARY_RESOURCES) y aviso educativo */}
        <section className="space-y-4 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-sky-700 mb-1">
                Referencias verificadas de LIBRARY_RESOURCES
              </p>
              <h2 className="text-lg font-semibold text-blue-950 tracking-tight">
                Fuentes científicas de respaldo
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap"
            >
              <span>Explorar Biblioteca científica</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {metabolismReferences.map((res) => (
              <div
                key={res.id}
                className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 mb-1">
                    <span className="font-semibold text-sky-700">{res.institution}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{res.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{res.identifierLabel}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-blue-950 leading-snug">
                    {res.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Consultar documento</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onAskInChat(res.chatPrompt, 'Consulta desde Metabolismo de vitamina D')
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-blue-800"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Preguntar al asistente</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-slate-800">Uso educativo y rigor clínico:</strong> este
              módulo presenta fisiología y bioquímica establecidas en literatura médica revisada
              por pares. No interpreta casos clínicos individuales ni sustituye la valoración
              médica presencial.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

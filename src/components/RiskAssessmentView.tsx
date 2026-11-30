import { useRef, useState } from 'react';
import {
  CheckSquare,
  ExternalLink,
  MessageSquarePlus,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import type { GroundingSource } from '../types/vitaminD';
import { RISK_FACTOR_OPTIONS } from '../utils/vitaminDCalculations';
import { consumeSseStream } from '../utils/streamClient';
import { ScientificMarkdown } from './ScientificMarkdown';

interface RiskAssessmentViewProps {
  onContinueInChat: (
    userPrompt: string,
    assistantResponse: string,
    sources?: GroundingSource[]
  ) => void;
}

export function RiskAssessmentView({ onContinueInChat }: RiskAssessmentViewProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [additionalContext, setAdditionalContext] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [aiSources, setAiSources] = useState<GroundingSource[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const selectedFactors = RISK_FACTOR_OPTIONS.filter((opt) =>
    selectedIds.includes(opt.id)
  );

  const toggleFactor = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setSelectedIds([]);
    setAdditionalContext('');
    setAiAnalysis('');
    setAiSources([]);
    setErrorMsg(null);
    setIsAnalyzing(false);
  };

  const handleAnalyzeWithAI = async () => {
    if (selectedFactors.length === 0) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setAiAnalysis('');
    setAiSources([]);
    setErrorMsg(null);
    setIsAnalyzing(true);

    await consumeSseStream(
      '/api/risk-interpret',
      {
        selectedFactors: selectedFactors.map((f) => ({
          label: f.label,
          category: f.category,
          mechanism: f.mechanism,
        })),
        additionalContext,
      },
      {
        onChunk: (chunk) => setAiAnalysis((prev) => prev + chunk),
        onSources: (sources) => setAiSources(sources),
        onDone: () => setIsAnalyzing(false),
        onError: (msg) => {
          setErrorMsg(msg);
          setIsAnalyzing(false);
        },
      },
      controller.signal
    );
  };

  const handleTransferToChat = () => {
    if (selectedFactors.length === 0 || !aiAnalysis.trim()) return;
    const summaryPrompt = `Factores educativos identificados sobre vitamina D: ${selectedFactors
      .map((f) => f.label)
      .join('; ')}.${additionalContext.trim() ? ` Contexto: ${additionalContext.trim()}` : ''}`;
    onContinueInChat(summaryPrompt, aiAnalysis, aiSources);
  };

  return (
    <div className="h-full overflow-y-auto bg-solar-canvas px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-solar-surface rounded-xl border border-solar-border shadow-xs p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-solar-teal-text mb-1">
                Cuestionario Educativo · Determinantes Fisiológicos y Ambientales
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-solar-navy tracking-tight">
                Evaluación de factores relacionados con deficiencia de vitamina D
              </h2>
              <p className="mt-1.5 text-sm text-solar-ink max-w-2xl leading-relaxed">
                Identifica factores biológicos, dietéticos, ambientales o farmacológicos
                descritos en la literatura médica. Este cuestionario{' '}
                <strong className="text-solar-navy">no calcula puntuaciones clínicas no validadas</strong> ni
                predice concentraciones séricas exactas; su finalidad es exclusivamente
                educativa.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-solar-navy bg-solar-canvas border border-solar-border hover:bg-solar-divider rounded-lg transition-colors shrink-0 self-start"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar selección</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Checklist */}
          <div className="lg:col-span-7 bg-solar-surface rounded-xl border border-solar-border shadow-xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-solar-divider pb-3">
              <h3 className="text-base font-semibold text-solar-navy">
                Marca los factores presentes
              </h3>
              <span className="text-xs font-mono tabular-nums text-solar-ink-muted">
                {selectedFactors.length} de {RISK_FACTOR_OPTIONS.length} seleccionados
              </span>
            </div>

            <div className="space-y-3">
              {RISK_FACTOR_OPTIONS.map((factor) => {
                const isSelected = selectedIds.includes(factor.id);
                return (
                  <label
                    key={factor.id}
                    className={`block rounded-xl border p-4 cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-solar-teal bg-solar-teal-soft/75'
                        : 'border-solar-border bg-solar-surface hover:bg-solar-canvas'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleFactor(factor.id)}
                        className="mt-1 h-4 w-4 rounded border-solar-border accent-[#00AFA0] focus:ring-solar-cyan shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-solar-teal-text mb-0.5">
                          {factor.category}
                        </div>
                        <div className="text-sm font-semibold text-solar-navy leading-snug">
                          {factor.label}
                        </div>
                        <p className="mt-1 text-xs sm:text-sm text-solar-ink leading-relaxed">
                          {factor.description}
                        </p>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="pt-2">
              <label
                htmlFor="risk-context"
                className="block text-sm font-medium text-solar-navy mb-1.5"
              >
                Contexto adicional (opcional)
              </label>
              <textarea
                id="risk-context"
                rows={2}
                value={additionalContext}
                onChange={(e) => setAdditionalContext(e.target.value)}
                placeholder="Ej. ciudad o latitud aproximada, estación del año, medicamentos específicos..."
                className="w-full rounded-lg border border-solar-border bg-solar-surface px-3.5 py-2 text-sm text-solar-navy placeholder:text-solar-ink-muted focus:border-solar-teal focus:outline-none focus:ring-2 focus:ring-solar-cyan/25"
              />
            </div>
          </div>

          {/* Identified Factors & Scientific Analysis */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-solar-surface rounded-xl border border-solar-border shadow-xs p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-solar-navy">
                <CheckSquare className="w-4 h-4 text-solar-teal-text" />
                <h3 className="text-base font-semibold">
                  Factores identificados ({selectedFactors.length})
                </h3>
              </div>

              <div className="rounded-lg border border-solar-border bg-solar-canvas p-3.5 text-xs text-solar-ink leading-relaxed">
                <strong className="text-solar-navy">Criterio metodológico:</strong> No se asigna ningún puntaje
                numérico ni porcentaje de probabilidad porque la evidencia científica
                no respalda un índice único validado para estimar la 25(OH)D sérica
                sin medición directa en laboratorio.
              </div>

              {selectedFactors.length === 0 ? (
                <p className="text-sm text-solar-ink-muted py-4 text-center">
                  Selecciona uno o más factores en la lista para consultar su
                  mecanismo bioquímico y respaldo científico.
                </p>
              ) : (
                <>
                  <div className="space-y-3">
                    {selectedFactors.map((factor) => (
                      <div
                        key={factor.id}
                        className="rounded-lg border border-solar-border bg-solar-surface p-3.5 space-y-1.5"
                      >
                        <div className="text-xs font-semibold text-solar-teal-text">
                          {factor.category}
                        </div>
                        <div className="text-sm font-semibold text-solar-navy">
                          {factor.label}
                        </div>
                        <p className="text-xs text-solar-ink leading-relaxed">
                          <strong className="text-solar-navy">Mecanismo:</strong> {factor.mechanism}
                        </p>
                        <p className="text-xs text-solar-ink-muted leading-relaxed">
                          <strong className="text-solar-navy">Evidencia:</strong> {factor.evidenceNote}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleAnalyzeWithAI}
                    disabled={isAnalyzing}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-solar-teal text-solar-navy text-sm font-semibold hover:bg-solar-teal-hover disabled:bg-solar-divider disabled:text-solar-ink-muted transition-colors"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>
                      {isAnalyzing
                        ? 'Sintetizando evidencia científica...'
                        : 'Analizar factores con VITAMIN D AI'}
                    </span>
                  </button>
                </>
              )}
            </div>

            {(isAnalyzing || aiAnalysis || errorMsg) && (
              <div className="bg-solar-surface rounded-xl border border-solar-border shadow-xs p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-solar-divider">
                  <div>
                    <p className="text-xs font-semibold text-solar-teal-text">
                      VITAMIN D AI · Síntesis Educativa
                    </p>
                    <h3 className="text-base font-semibold text-solar-navy">
                      Análisis de los factores seleccionados
                    </h3>
                  </div>

                  {aiAnalysis.trim().length > 0 && !isAnalyzing && (
                    <button
                      type="button"
                      onClick={handleTransferToChat}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-solar-navy bg-solar-teal-soft border border-solar-teal/35 rounded-lg hover:bg-solar-teal transition-colors"
                    >
                      <MessageSquarePlus className="w-3.5 h-3.5" />
                      <span>Llevar al Chat</span>
                    </button>
                  )}
                </div>

                {errorMsg && (
                  <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900 mb-3">
                    {errorMsg}
                  </div>
                )}

                {isAnalyzing && !aiAnalysis && (
                  <div className="flex items-center gap-3 py-3 text-sm text-solar-ink">
                    <div className="w-4 h-4 border-2 border-solar-teal border-t-transparent rounded-full animate-spin shrink-0" />
                    <span>Evaluando interacción fisiológica y literatura...</span>
                  </div>
                )}

                {aiAnalysis && <ScientificMarkdown content={aiAnalysis} />}

                {aiSources.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-solar-divider">
                    <p className="text-xs font-semibold text-solar-navy mb-2">
                      Fuentes consultadas
                    </p>
                    <ul className="space-y-1.5">
                      {aiSources.map((src) => (
                        <li key={src.uri}>
                          <a
                            href={src.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-solar-teal-text hover:text-solar-navy hover:underline break-all"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span>{src.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

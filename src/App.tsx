/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Database,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Home,
  Menu,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import type { AppSection, ChatMessage, GroundingSource } from './types/vitaminD';
import { consumeSseStream } from './utils/streamClient';
import { HomeDashboardView } from './components/HomeDashboardView';
import { ChatView } from './components/ChatView';
import { LabAnalyzerView } from './components/LabAnalyzerView';
import { RiskAssessmentView } from './components/RiskAssessmentView';
import { LibraryView } from './components/LibraryView';
import { AdminKnowledgeView } from './components/AdminKnowledgeView';
import { MetabolismView } from './components/MetabolismView';
import { AcademyView } from './components/AcademyView';
import { ModuleUnderDevelopmentView } from './components/ModuleUnderDevelopmentView';

const NAV_ITEMS: Array<{
  id: AppSection;
  label: string;
  shortLabel: string;
  icon: typeof MessageSquare;
}> = [
  {
    id: 'home',
    label: 'Inicio',
    shortLabel: 'Inicio',
    icon: Home,
  },
  {
    id: 'chat',
    label: 'Chat científico',
    shortLabel: 'Chat científico',
    icon: MessageSquare,
  },
  {
    id: 'metabolism',
    label: 'Metabolismo de vitamina D',
    shortLabel: 'Metabolismo',
    icon: Activity,
  },
  {
    id: 'academy',
    label: 'Academia científica',
    shortLabel: 'Academia científica',
    icon: GraduationCap,
  },
  {
    id: 'lab',
    label: 'Analizador de laboratorio',
    shortLabel: 'Analizador 25(OH)D',
    icon: FlaskConical,
  },
  {
    id: 'risk',
    label: 'Evaluación de factores de riesgo',
    shortLabel: 'Factores de riesgo',
    icon: ShieldCheck,
  },
  {
    id: 'library',
    label: 'Biblioteca científica',
    shortLabel: 'Biblioteca científica',
    icon: BookOpen,
  },
  {
    id: 'admin',
    label: 'ADMINISTRAR CONOCIMIENTOS',
    shortLabel: 'ADMINISTRAR CONOCIMIENTOS',
    icon: Database,
  },
];

const UPCOMING_NAV_ITEMS: Array<{
  id: 'rheumatology';
  label: string;
  icon: typeof HeartHandshake;
}> = [
  {
    id: 'rheumatology',
    label: 'Reumatología e inmunología',
    icon: HeartHandshake,
  },
];

const MAX_USER_MESSAGE_CHARS = 4000;
const MAX_CLIENT_HISTORY_MESSAGES = 20;
const MAX_CLIENT_MODEL_HISTORY_CHARS = 4500;
const MAX_CLIENT_PAYLOAD_CHARS = 75_000;

function compactClientModelMessage(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  const marker = '\n\n[...contenido previo resumido por límite de contexto...]\n\n';
  const available = maxChars - marker.length;
  if (available <= 80) return text.slice(0, maxChars);
  const headLen = Math.ceil(available * 0.6);
  const tailLen = available - headLen;
  return `${text.slice(0, headLen)}${marker}${text.slice(text.length - tailLen)}`;
}

function buildApiConversationHistory(
  conversationHistory: ChatMessage[]
): Array<{ role: 'user' | 'model'; text: string }> {
  const nonEmpty = conversationHistory
    .filter((m) => m.text.trim().length > 0)
    .slice(-MAX_CLIENT_HISTORY_MESSAGES);

  const result: Array<{ role: 'user' | 'model'; text: string }> = [];
  let totalChars = 0;

  for (let i = nonEmpty.length - 1; i >= 0; i--) {
    const msg = nonEmpty[i];
    const isLatestTurn = i === nonEmpty.length - 1;
    const candidateText =
      msg.role === 'model' && !isLatestTurn
        ? compactClientModelMessage(msg.text, MAX_CLIENT_MODEL_HISTORY_CHARS)
        : msg.text;

    if (result.length > 0 && totalChars + candidateText.length > MAX_CLIENT_PAYLOAD_CHARS) {
      break;
    }

    result.unshift({
      role: msg.role,
      text: candidateText,
    });
    totalChars += candidateText.length;
  }

  return result;
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [sidebarCompact, setSidebarCompact] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [canRetry, setCanRetry] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const lastSubmittedMessagesRef = useRef<ChatMessage[]>([]);

  const executeChatRequest = useCallback(
    async (conversationHistory: ChatMessage[], assistantMessageId: string) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsStreaming(true);
      setChatError(null);
      setCanRetry(false);

      const apiMessages = buildApiConversationHistory(conversationHistory);

      await consumeSseStream(
        '/api/chat',
        { messages: apiMessages },
        {
          onChunk: (chunk) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMessageId ? { ...m, text: m.text + chunk } : m
              )
            );
          },
          onSources: (sources) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMessageId ? { ...m, sources } : m
              )
            );
          },
          onDone: () => {
            setIsStreaming(false);
            setCanRetry(false);
          },
          onError: (errMsg) => {
            setChatError(errMsg);
            setIsStreaming(false);
            setCanRetry(true);
            setMessages((prev) =>
              prev.filter(
                (m) => !(m.id === assistantMessageId && m.text.trim().length === 0)
              )
            );
          },
        },
        controller.signal
      );
    },
    []
  );

  const handleSendMessage = useCallback(
    (text: string, contextTag?: string) => {
      const trimmed = text.trim();
      if (!trimmed || isStreaming) return;

      if (trimmed.length > MAX_USER_MESSAGE_CHARS) {
        setChatError(
          `Cada mensaje del usuario no puede superar los ${MAX_USER_MESSAGE_CHARS} caracteres (tu consulta tiene ${trimmed.length}).`
        );
        setCanRetry(false);
        setActiveSection('chat');
        setMobileMenuOpen(false);
        return;
      }

      const userMsg: ChatMessage = {
        id: createId(),
        role: 'user',
        text: trimmed,
        timestamp: Date.now(),
        contextTag,
      };
      const assistantMsg: ChatMessage = {
        id: createId(),
        role: 'model',
        text: '',
        timestamp: Date.now(),
      };

      const historyForApi = [...messages, userMsg];
      lastSubmittedMessagesRef.current = historyForApi;
      setMessages([...historyForApi, assistantMsg]);
      setActiveSection('chat');
      setMobileMenuOpen(false);

      void executeChatRequest(historyForApi, assistantMsg.id);
    },
    [executeChatRequest, isStreaming, messages]
  );

  const handleStopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
  }, []);

  const handleRetryLast = useCallback(() => {
    const history = lastSubmittedMessagesRef.current;
    if (history.length === 0 || isStreaming) return;

    const assistantMsg: ChatMessage = {
      id: createId(),
      role: 'model',
      text: '',
      timestamp: Date.now(),
    };
    setMessages([...history, assistantMsg]);
    void executeChatRequest(history, assistantMsg.id);
  }, [executeChatRequest, isStreaming]);

  const handleNewConversation = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
    setChatError(null);
    setCanRetry(false);
    setMessages([]);
    lastSubmittedMessagesRef.current = [];
    setActiveSection('chat');
    setMobileMenuOpen(false);
  }, []);

  const handleContinueInChat = useCallback(
    (
      userPrompt: string,
      assistantResponse: string,
      sources?: GroundingSource[]
    ) => {
      abortControllerRef.current?.abort();
      setIsStreaming(false);
      setChatError(null);
      setCanRetry(false);

      const userMsg: ChatMessage = {
        id: createId(),
        role: 'user',
        text: userPrompt,
        timestamp: Date.now(),
        contextTag: 'Contexto importado del módulo clínico-educativo',
      };
      const modelMsg: ChatMessage = {
        id: createId(),
        role: 'model',
        text: assistantResponse,
        sources,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMsg, modelMsg]);
      setActiveSection('chat');
      setMobileMenuOpen(false);
    },
    []
  );

  const handleAskFromLibrary = useCallback(
    (prompt: string) => {
      handleSendMessage(prompt, 'Consulta desde Biblioteca científica');
    },
    [handleSendMessage]
  );

  const activeNav =
    NAV_ITEMS.find((item) => item.id === activeSection) ??
    UPCOMING_NAV_ITEMS.find((item) => item.id === activeSection) ??
    NAV_ITEMS[0];

  return (
    <div className="h-screen w-full flex flex-col lg:flex-row bg-solar-canvas text-solar-navy overflow-hidden">
      {/* Mobile / Tablet Top Header */}
      <header className="lg:hidden h-14 px-4 bg-solar-surface border-b border-solar-border flex items-center justify-between gap-3 shrink-0 z-30">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú de navegación"
            className="inline-flex items-center justify-center w-10 h-10 -ml-1.5 rounded-lg text-solar-ink hover:bg-solar-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan"
          >
            <Menu className="w-5 h-5" />
          </button>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('home');
            }}
            className="inline-flex items-center gap-2 font-bold text-base tracking-tight text-solar-navy whitespace-nowrap shrink-0"
          >
            <span className="w-6 h-6 rounded-md bg-solar-navy flex items-center justify-center shrink-0">
              <Sun className="w-3.5 h-3.5 text-solar-gold" aria-hidden="true" />
            </span>
            <span>VITAMIN D AI</span>
          </a>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeSection !== 'home' && (
            <button
              type="button"
              onClick={() => setActiveSection('home')}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-solar-ink bg-solar-canvas hover:bg-solar-divider rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Inicio</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleNewConversation}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-solar-navy bg-solar-teal hover:bg-solar-teal-hover rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nueva</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-solar-navy/40 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Navigation Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-solar-surface border-r border-solar-border flex flex-col transition-all duration-200 shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } ${
          sidebarVisible
            ? `lg:static lg:translate-x-0 ${sidebarCompact ? 'lg:w-20' : 'lg:w-72'}`
            : 'lg:hidden'
        }`}
        aria-label="Navegación principal"
      >
        {/* Sidebar Header with VITAMIN D AI wordmark & collapse control */}
        <div
          className={`h-16 border-b border-solar-border flex items-center shrink-0 ${
            sidebarCompact
              ? 'px-4 lg:px-2 lg:justify-center justify-between gap-2'
              : 'px-5 justify-between gap-3'
          }`}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('home');
              setMobileMenuOpen(false);
            }}
            title="VITAMIN D AI — Inicio"
            className={`inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-solar-navy whitespace-nowrap shrink-0 ${
              sidebarCompact ? 'lg:hidden' : ''
            }`}
          >
            <span className="w-8 h-8 rounded-lg bg-solar-navy flex items-center justify-center shrink-0">
              <Sun className="w-4 h-4 text-solar-gold" aria-hidden="true" />
            </span>
            <span>VITAMIN D AI</span>
          </a>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSidebarCompact((prev) => !prev)}
              aria-label={
                sidebarCompact
                  ? 'Expandir barra lateral'
                  : 'Compactar barra lateral'
              }
              title={
                sidebarCompact
                  ? 'Expandir barra lateral'
                  : 'Compactar barra lateral'
              }
              className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-lg text-solar-ink-muted hover:text-solar-navy hover:bg-solar-canvas transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan"
            >
              {sidebarCompact ? (
                <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Cerrar menú"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-solar-ink-muted hover:bg-solar-canvas"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Primary Action: New Conversation */}
        <div
          className={`border-b border-solar-divider ${
            sidebarCompact ? 'p-4 lg:p-3' : 'p-4'
          }`}
        >
          <button
            type="button"
            onClick={handleNewConversation}
            title="Nueva conversación"
            aria-label="Nueva conversación"
            className={`w-full inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg bg-solar-teal text-solar-navy text-sm font-semibold hover:bg-solar-teal-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan whitespace-nowrap ${
              sidebarCompact ? 'px-4 py-2.5 lg:px-0' : 'px-4 py-2.5'
            }`}
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span className={sidebarCompact ? 'lg:hidden' : ''}>
              Nueva conversación
            </span>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                aria-current={isActive ? 'page' : undefined}
                title={item.label}
                aria-label={item.label}
                className={`w-full flex items-center min-h-[44px] py-2.5 rounded-lg text-sm font-medium text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan ${
                  sidebarCompact
                    ? 'gap-3 px-3.5 lg:justify-center lg:px-0'
                    : 'gap-3 px-3.5'
                } ${
                  isActive
                    ? 'bg-solar-teal-soft text-solar-navy font-semibold border border-solar-teal/35'
                    : 'text-solar-ink hover:bg-solar-canvas hover:text-solar-navy border border-transparent'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-solar-teal-text' : 'text-solar-ink-muted'
                  }`}
                  aria-hidden="true"
                />
                <span className={`truncate ${sidebarCompact ? 'lg:hidden' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}

          <div className="pt-3 mt-3 border-t border-solar-divider">
            <p
              className={`px-3.5 pb-1.5 text-[11px] font-semibold text-solar-ink-muted ${
                sidebarCompact ? 'lg:hidden' : ''
              }`}
            >
              Módulos en desarrollo
            </p>
            <div className="space-y-1">
              {UPCOMING_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    title={`${item.label} (En desarrollo)`}
                    aria-label={`${item.label} — En desarrollo`}
                    className={`w-full flex items-center min-h-[40px] py-2 rounded-lg text-xs font-medium text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan ${
                      sidebarCompact
                        ? 'justify-between gap-2 px-3.5 lg:justify-center lg:px-0'
                        : 'justify-between gap-2 px-3.5'
                    } ${
                      isActive
                        ? 'bg-solar-teal-soft text-solar-navy font-semibold border border-solar-teal/35'
                        : 'text-solar-ink-muted hover:bg-solar-canvas hover:text-solar-navy border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-solar-teal-text' : 'text-solar-ink-muted'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`truncate ${sidebarCompact ? 'lg:hidden' : ''}`}
                      >
                        {item.label}
                      </span>
                    </span>
                    <span
                      className={`text-[10px] text-amber-700 shrink-0 ${
                        sidebarCompact ? 'lg:hidden' : ''
                      }`}
                    >
                      En desarrollo
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Sidebar Educational Disclaimer */}
        <div
          className={`p-4 border-t border-solar-border bg-solar-canvas/80 ${
            sidebarCompact ? 'lg:hidden' : ''
          }`}
        >
          <p className="text-xs font-semibold text-solar-navy mb-1">
            Aviso educativo
          </p>
          <p className="text-xs text-solar-ink-muted leading-relaxed">
            VITAMIN D AI es una herramienta educativa basada en literatura
            científica. No diagnostica enfermedades, no prescribe tratamientos y
            no sustituye la evaluación médica presencial.
          </p>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Desktop Header (shown on inner modules; HomeDashboardView provides its own academic header) */}
        {activeSection !== 'home' && (
          <header className="hidden lg:flex h-16 px-8 bg-solar-surface border-b border-solar-border items-center justify-between gap-8 shrink-0">
            <div className="flex items-center gap-3 min-w-0 shrink-0">
              <button
                type="button"
                onClick={() => setSidebarVisible((prev) => !prev)}
                aria-label={
                  sidebarVisible
                    ? 'Ocultar barra lateral'
                    : 'Mostrar barra lateral'
                }
                aria-expanded={sidebarVisible}
                title={
                  sidebarVisible
                    ? 'Ocultar barra lateral'
                    : 'Mostrar barra lateral'
                }
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-solar-border bg-solar-canvas hover:bg-solar-teal-soft hover:border-solar-teal/40 text-solar-navy transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan"
              >
                <Menu className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('home')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-solar-navy bg-solar-canvas hover:bg-solar-divider border border-solar-border rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-cyan"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Inicio</span>
              </button>
              <h1 className="text-base font-semibold text-solar-navy whitespace-nowrap shrink-0">
                {activeNav.label}
              </h1>
            </div>

            <p className="text-xs text-solar-ink-muted truncate">
              Herramienta educativa científica · No sustituye la evaluación médica
            </p>

            <div className="shrink-0">
              <button
                type="button"
                onClick={handleNewConversation}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-solar-navy bg-solar-teal-soft border border-solar-teal/35 hover:bg-solar-teal hover:border-solar-teal rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Nueva conversación</span>
              </button>
            </div>
          </header>
        )}

        {/* Mobile/Tablet Educational Notice Strip */}
        <div className="lg:hidden px-4 py-2 bg-solar-cyan-soft border-b border-solar-cyan/30 text-[11px] text-solar-navy text-center shrink-0">
          Herramienta educativa científica · No sustituye la evaluación médica.
        </div>

        {/* Active Section Viewport */}
        <main className="flex-1 min-h-0 overflow-hidden">
          {activeSection === 'home' && (
            <HomeDashboardView
              isSidebarVisible={sidebarVisible}
              onToggleSidebar={() => setSidebarVisible((prev) => !prev)}
              onNavigate={(section) => {
                setActiveSection(section);
                setMobileMenuOpen(false);
              }}
              onAskInChat={(prompt, contextTag) =>
                handleSendMessage(prompt, contextTag)
              }
            />
          )}

          {activeSection === 'chat' && (
            <ChatView
              messages={messages}
              isStreaming={isStreaming}
              errorMessage={chatError}
              canRetry={canRetry}
              onSendMessage={(txt) => handleSendMessage(txt)}
              onStopStreaming={handleStopStreaming}
              onRetryLast={handleRetryLast}
              onNewConversation={handleNewConversation}
            />
          )}

          {activeSection === 'lab' && (
            <LabAnalyzerView onContinueInChat={handleContinueInChat} />
          )}

          {activeSection === 'risk' && (
            <RiskAssessmentView onContinueInChat={handleContinueInChat} />
          )}

          {activeSection === 'library' && (
            <LibraryView onAskAboutResource={handleAskFromLibrary} />
          )}

          {activeSection === 'admin' && <AdminKnowledgeView />}

          {activeSection === 'metabolism' && (
            <MetabolismView
              onNavigate={(section) => {
                setActiveSection(section);
                setMobileMenuOpen(false);
              }}
              onAskInChat={(prompt, contextTag) =>
                handleSendMessage(prompt, contextTag)
              }
            />
          )}

          {activeSection === 'academy' && (
            <AcademyView
              onNavigate={(section) => {
                setActiveSection(section);
                setMobileMenuOpen(false);
              }}
              onAskInChat={(prompt, contextTag) =>
                handleSendMessage(prompt, contextTag)
              }
            />
          )}

          {activeSection === 'rheumatology' && (
            <ModuleUnderDevelopmentView
              moduleId="rheumatology"
              onNavigate={(section) => {
                setActiveSection(section);
                setMobileMenuOpen(false);
              }}
              onAskInChat={(prompt) =>
                handleSendMessage(prompt, 'Consulta desde módulo académico')
              }
            />
          )}
        </main>
      </div>
    </div>
  );
}

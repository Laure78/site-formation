'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, Loader2, Plus, X } from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { SUGGESTED_QUESTIONS } from '@/lib/agent/suggestions';
import { LINKS } from '@/lib/internal-links';
import { SITE_CONFIG } from '@/lib/seo';

const HIDDEN_PREFIXES = ['/admin', '/auth', '/acces-admin'] as const;

const BOTTOM_OVERLAY_LABELS = [
  'Contact rapide',
  'Actions rapides catalogue',
  'Formation IA pour les pros du BTP — prise de rendez-vous',
] as const;

function measureBottomOverlayInset(): number {
  if (typeof window === 'undefined') return 0;
  const vh = window.innerHeight;
  let inset = 0;

  const consider = (el: Element | null) => {
    if (!(el instanceof HTMLElement)) return;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return;
    if (Number(style.opacity) === 0) return;
    const rect = el.getBoundingClientRect();
    if (rect.height < 8) return;
    if (rect.top >= vh - 4) return;
    if (rect.bottom < vh - 120) return;
    inset = Math.max(inset, Math.ceil(vh - rect.top));
  };

  consider(document.getElementById('cookie-consent-title')?.closest('[role="dialog"]') ?? null);
  for (const label of BOTTOM_OVERLAY_LABELS) {
    consider(document.querySelector(`[aria-label="${label}"]`));
  }
  return inset;
}

function shouldHideChatWidget(pathname: string | null): boolean {
  if (!pathname) return false;
  const p = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  return HIDDEN_PREFIXES.some((prefix) => p === prefix || p.startsWith(`${prefix}/`));
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function formatAssistantContent(text: string) {
  const email = SITE_CONFIG.email;
  const urlPattern = /(https?:\/\/[^\s]+)/g;
  const chunks = text.split(urlPattern);
  return chunks.map((chunk, i) => {
    if (/^https?:\/\//.test(chunk)) {
      const href = chunk.replace(/[),.;]+$/, '');
      const trailing = chunk.slice(href.length);
      const internal = href.startsWith(SITE_CONFIG.url.replace(/\/$/, ''));
      return (
        <span key={`u-${i}`}>
          {internal ? (
            <Link href={href.replace(SITE_CONFIG.url.replace(/\/$/, ''), '') || '/'} className="font-medium text-[#377CF3] underline underline-offset-2">
              {href}
            </Link>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-[#377CF3] underline underline-offset-2">
              {href}
            </a>
          )}
          {trailing}
        </span>
      );
    }
    const parts = chunk.split(new RegExp(`(${escapeRegExp(email)})`, 'gi'));
    return (
      <span key={`t-${i}`}>
        {parts.map((part, j) =>
          part.toLowerCase() === email.toLowerCase() ? (
            <a
              key={j}
              href={`mailto:${email}`}
              className="font-medium text-[#377CF3] underline underline-offset-2"
            >
              {part}
            </a>
          ) : (
            part
          ),
        )}
      </span>
    );
  });
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: { url: string; title: string }[];
}

export function ChatWidget() {
  const pathname = usePathname();
  const hidden = shouldHideChatWidget(pathname);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const [bottomInset, setBottomInset] = useState(0);

  useEffect(() => {
    let frame = 0;
    let settle = 0;
    const measure = () => setBottomInset(measureBottomOverlayInset());
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
      window.clearTimeout(settle);
      settle = window.setTimeout(measure, 360);
    };
    schedule();
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style', 'aria-hidden'],
    });
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule);
    };
  }, [pathname]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    } else if (wasOpenRef.current) {
      launcherRef.current?.focus();
    }
    wasOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const resetConversation = () => {
    setMessages([]);
    setInput('');
    setLoading(false);
    inputRef.current?.focus();
  };

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMessage: Message = { role: 'user', content: text.trim() };
    const history = messages.map(({ role, content }) => ({ role, content }));
    setMessages((m) => [...m, userMessage]);
    setInput('');
    setLoading(true);
    setOpen(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text.trim(),
          messages: history,
        }),
      });
      const data = (await res.json()) as { error?: string; message?: string; sources?: Message['sources'] };
      if (!res.ok) throw new Error(data.error || 'Erreur');

      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content: data.message || `Je n’ai pas pu répondre. Écrivez à ${SITE_CONFIG.email}.`,
          sources: data.sources,
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content: `Désolé, une erreur est survenue. Réessayez ou écrivez à ${SITE_CONFIG.email}.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (hidden) return null;

  const spacerStyle = {
    height: bottomInset > 0 ? `calc(${bottomInset}px + 5.75rem)` : '5.75rem',
  } as const;
  const dockStyle = {
    bottom:
      bottomInset > 0
        ? `calc(${bottomInset}px + 0.75rem)`
        : 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
  } as const;

  return (
    <>
    <div aria-hidden style={spacerStyle} />
    <div
      className="pointer-events-none fixed left-0 right-0 z-[70] flex justify-center px-3"
      style={dockStyle}
    >
      <div className="pointer-events-auto w-full max-w-[560px]">
        {!open ? (
          <button
            ref={launcherRef}
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-14 w-full items-center gap-3 rounded-[22px] border border-[#DAE3F0] bg-white px-3 text-left shadow-[0_10px_32px_rgba(15,23,42,0.14)] transition hover:border-[#377CF3]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            aria-haspopup="dialog"
            aria-expanded={false}
            aria-label="Ouvrir l’assistant IA de Laure Olivié"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#377CF3] text-xs font-bold tracking-tight text-white">
              LO
            </span>
            <span className="min-w-0 flex-1 truncate text-sm text-slate-500">Écrivez votre question...</span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#0B1220] text-white">
              <ArrowUp size={18} strokeWidth={2.25} aria-hidden />
            </span>
          </button>
        ) : (
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex max-h-[min(68dvh,560px)] flex-col overflow-hidden rounded-[24px] border border-[#E6EAF0] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.18)]"
          >
            <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#377CF3] text-[11px] font-bold tracking-tight text-white">
                  LO
                </span>
                <h2 id={titleId} className="truncate text-[15px] font-semibold text-[#0B1220]">
                  Laure · l’assistant IA
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[#0B1220] text-[#0B1220] transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                aria-label="Fermer l’assistant"
              >
                <X size={20} strokeWidth={2.25} />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-2">
              {messages.length === 0 && (
                <div className="space-y-3 pb-1">
                  <p className="text-sm leading-relaxed text-[#42526B]">
                    Bonjour, je réponds aux questions sur les formations IA pour le BTP : formats,
                    tarifs, présentiel en Île-de-France et financement OPCO selon éligibilité.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_QUESTIONS.slice(0, 4).map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => send(q)}
                        className="rounded-full bg-[#F2F2F2] px-3 py-1.5 text-left text-xs text-[#0B1220] hover:bg-[#EFF6FF] hover:text-[#377CF3]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2 ${
                      m.role === 'user' ? 'bg-[#377CF3] text-white' : 'bg-[#F2F2F2] text-[#0B1220]'
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">
                      {m.role === 'assistant' ? formatAssistantContent(m.content) : m.content}
                    </p>
                    {m.sources && m.sources.length > 0 && (
                      <div className="mt-2 space-y-1 border-t border-slate-200/70 pt-2">
                        {m.sources.map((s) => (
                          <a
                            key={s.url}
                            href={s.url}
                            className="block text-xs text-[#377CF3] hover:underline"
                          >
                            {s.title}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl bg-[#F2F2F2] px-3.5 py-2">
                    <Loader2 size={18} className="animate-spin text-slate-500" aria-label="Réponse en cours" />
                  </div>
                </div>
              )}
              {messages.length > 0 && !loading && (
                <div className="flex flex-wrap gap-2 pt-1">
                  <CtaVisio src="chat-widget" variant="compact" />
                  <CtaDevis variant="secondary" className="!min-h-10 !px-4 !py-2 !text-sm" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              className="px-4 pb-2 pt-1"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <div className="flex items-end gap-2 rounded-[22px] border border-[#C9D4E5] bg-white p-1.5 shadow-[0_4px_16px_rgba(15,23,42,0.06)]">
                <button
                  type="button"
                  onClick={resetConversation}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#DAE3F0] text-[#0B1220] hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                  aria-label="Nouvelle conversation"
                >
                  <Plus size={20} strokeWidth={2.25} />
                </button>
                <label className="sr-only" htmlFor="chat-widget-input">
                  Écrivez votre question
                </label>
                <textarea
                  id="chat-widget-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  placeholder="Écrivez votre question..."
                  rows={1}
                  className="max-h-28 min-h-11 flex-1 resize-none bg-transparent px-1 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 focus:outline-none"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#0B1220] text-white disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                  aria-label="Envoyer la question"
                >
                  <ArrowUp size={18} strokeWidth={2.25} />
                </button>
              </div>
            </form>

            <p className="shrink-0 px-5 pb-4 pt-1 text-[12px] leading-snug text-[#42526B]">
              Réponses générées par IA, supervisées par Laure. Le site n’enregistre pas le texte de
              vos questions.{' '}
              <Link href={LINKS.politiqueConfidentialite} className="underline underline-offset-2 hover:text-[#377CF3]">
                Confidentialité
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
    </>
  );
}

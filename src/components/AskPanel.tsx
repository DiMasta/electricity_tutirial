import { useEffect, useRef, useState } from 'preact/hooks';
import type Anthropic from '@anthropic-ai/sdk';
import type { BetaContentBlockParam, BetaMessageParam } from '@anthropic-ai/sdk/resources/beta/messages/messages';
import { t, type Lang } from '../i18n/ui';
import type { AskRequest } from '../scripts/ask-bus';

const KEY_STORAGE = 'sts-api-key';
const MODEL_STORAGE = 'sts-model';

const MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5 (best explanations)' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5 (faster, cheaper)' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 (fastest, cheapest)' },
];
const DEFAULT_MODEL = MODELS[0].id;

interface ChatMessage {
  role: 'user' | 'assistant';
  /** What we show. */
  text: string;
  /** Quoted passage shown above a user message. */
  quote?: string;
  /** Exact content blocks to send back to the API (assistant turns keep thinking blocks unchanged). */
  api?: BetaContentBlockParam[] | string;
  note?: string;
}

function storageKey() {
  return 'sts-chat:' + location.pathname;
}

function loadChat(): ChatMessage[] {
  try {
    return JSON.parse(localStorage.getItem(storageKey()) || '[]');
  } catch {
    return [];
  }
}

function pageContext(): { title: string; text: string } {
  const article = document.querySelector<HTMLElement>('article') ?? document.querySelector<HTMLElement>('main');
  return { title: document.title, text: (article?.innerText ?? '').trim() };
}

function systemPrompt(lang: Lang, page: { title: string; text: string }) {
  const language = lang === 'bg' ? 'Bulgarian (use correct Bulgarian technical terms, e.g. напрежение, ток, съпротивление, кондензатор, макетна платка)' : 'English';
  return `You are a friendly, patient tutor inside an interactive course called "Sparks to Silicon". The course explains what electricity physically is, its history, how electricity is generated and reaches homes, and how it powers computers, building up to the Ben Eater 8-bit breadboard computer (SAP-1 style, 74LS-series chips).

About the learner: an adult who is building the Ben Eater 8-bit computer and also teaches children to build it. They want real understanding, not just formulas.

How to answer:
- Answer in ${language}.
- Start from physical intuition, then add numbers or formulas when they help. Small worked examples are great.
- Be concise: usually one to four short paragraphs, unless the learner asks for more depth. Use Markdown (lists, **bold**, \`code\`) where it helps; no top-level headings.
- If the lesson simplified something, say so and give the fuller picture.
- For questions about a physical build, give concrete troubleshooting steps (what to measure, where, what reading to expect).
- When useful, suggest how to explain the idea to a child.
- Warn clearly about mains voltage whenever relevant. Never suggest opening or working on mains-powered equipment.
- If a question is unrelated to the course, answer briefly and kindly.

The learner is reading this page right now:
<page title="${page.title.replace(/"/g, "'")}">
${page.text}
</page>`;
}

export default function AskPanel({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [keyDraft, setKeyDraft] = useState('');
  const [model, setModel] = useState(DEFAULT_MODEL);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [quote, setQuote] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [selectionBtn, setSelectionBtn] = useState<{ x: number; y: number; text: string } | null>(null);
  const streamRef = useRef<{ abort(): void } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Load settings and this page's conversation.
  useEffect(() => {
    const k = localStorage.getItem(KEY_STORAGE) ?? '';
    setApiKey(k);
    setKeyDraft(k);
    setModel(localStorage.getItem(MODEL_STORAGE) ?? DEFAULT_MODEL);
    setMessages(loadChat());
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey(), JSON.stringify(messages));
    } catch {}
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  // Open requests from quizzes and other widgets.
  useEffect(() => {
    const onAsk = (e: Event) => {
      const req = (e as CustomEvent<AskRequest>).detail;
      setOpen(true);
      setQuote(req.quote);
      if (req.prompt) setInput(req.prompt);
      setTimeout(() => inputRef.current?.focus(), 50);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('sts-ask', onAsk);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('sts-ask', onAsk);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // "Ask about this" button for text selected inside the lesson.
  useEffect(() => {
    const onUp = () => {
      setTimeout(() => {
        const sel = window.getSelection();
        const text = sel?.toString().trim() ?? '';
        const article = document.querySelector('article');
        if (!sel || !text || text.length < 3 || !article || !sel.anchorNode || !article.contains(sel.anchorNode)) {
          setSelectionBtn(null);
          return;
        }
        const rect = sel.getRangeAt(0).getBoundingClientRect();
        setSelectionBtn({ x: rect.left + rect.width / 2, y: rect.top, text: text.slice(0, 1500) });
      }, 10);
    };
    const onScroll = () => setSelectionBtn(null);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('touchend', onUp);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('touchend', onUp);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  function saveSettings() {
    const k = keyDraft.trim();
    if (k) localStorage.setItem(KEY_STORAGE, k);
    else localStorage.removeItem(KEY_STORAGE);
    localStorage.setItem(MODEL_STORAGE, model);
    setApiKey(k);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1500);
    if (k) setShowSettings(false);
  }

  function removeKey() {
    localStorage.removeItem(KEY_STORAGE);
    setApiKey('');
    setKeyDraft('');
  }

  async function send() {
    const question = input.trim();
    if (!question || busy) return;
    if (!apiKey) {
      setShowSettings(true);
      return;
    }
    const userText = quote ? `${t(lang, 'ask.quote')}:\n"""\n${quote}\n"""\n\n${question}` : question;
    const history: ChatMessage[] = [...messages, { role: 'user', text: question, quote, api: userText }];
    setMessages([...history, { role: 'assistant', text: '' }]);
    setInput('');
    setQuote(undefined);
    setBusy(true);

    const update = (patch: Partial<ChatMessage>) =>
      setMessages((prev) => prev.map((m, i) => (i === prev.length - 1 ? { ...m, ...patch } : m)));

    let sdk: typeof import('@anthropic-ai/sdk') | undefined;
    try {
      sdk = await import('@anthropic-ai/sdk');
      const client: Anthropic = new sdk.default({ apiKey, dangerouslyAllowBrowser: true });
      const apiMessages: BetaMessageParam[] = history.map((m) => ({ role: m.role, content: m.api ?? m.text }));
      // Opus and Sonnet can fall back to another model if a safety classifier declines; Haiku has no fallback.
      const fallback = model === 'claude-haiku-5-5' ? {} : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const };

      const stream = client.beta.messages.stream({
        model,
        max_tokens: 16000,
        output_config: { effort: 'medium' },
        cache_control: { type: 'ephemeral' },
        system: systemPrompt(lang, pageContext()),
        messages: apiMessages,
        ...fallback,
      });
      streamRef.current = stream;

      let text = '';
      for await (const event of stream) {
        if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
          text += event.delta.text;
          update({ text });
        }
      }
      const final = await stream.finalMessage();
      const note = final.stop_reason === 'refusal' ? t(lang, 'ask.refusal') : undefined;
      update({ text, api: final.content as BetaContentBlockParam[], note });
    } catch (err: any) {
      if (sdk && err instanceof sdk.APIUserAbortError) {
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          return last?.text ? prev.map((m, i) => (i === prev.length - 1 ? { ...m, api: m.text } : m)) : prev.slice(0, -2);
        });
      } else {
        const msg = sdk && err instanceof sdk.AuthenticationError ? t(lang, 'ask.badKey') : `${t(lang, 'ask.error')}: ${err?.message ?? err}`;
        // Drop the failed exchange so the next request starts from a clean history.
        setMessages((prev) => prev.slice(0, -2));
        setInput(question);
        setQuote(quote);
        alertInPanel(msg);
      }
    } finally {
      setBusy(false);
      streamRef.current = null;
    }
  }

  const [error, setError] = useState<string | null>(null);
  function alertInPanel(msg: string) {
    setError(msg);
    setTimeout(() => setError(null), 8000);
  }

  return (
    <>
      {selectionBtn && !open && (
        <button
          class="ask-selection"
          style={{ left: `${selectionBtn.x}px`, top: `${selectionBtn.y}px` }}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setQuote(selectionBtn.text);
            setSelectionBtn(null);
            setOpen(true);
            setTimeout(() => inputRef.current?.focus(), 50);
          }}
        >
          💬 {t(lang, 'ask.aboutSelection')}
        </button>
      )}

      {!open && (
        <button class="ask-fab" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <span aria-hidden="true">💬</span> {t(lang, 'ask.button')}
        </button>
      )}

      {open && (
        <section class="ask-panel" role="dialog" aria-label={t(lang, 'ask.title')}>
          <header>
            <b>{t(lang, 'ask.title')}</b>
            <div class="ask-tools">
              {messages.length > 0 && (
                <button class="icon-btn" title={t(lang, 'ask.clear')} onClick={() => setMessages([])} disabled={busy}>
                  🗑
                </button>
              )}
              <button class={`icon-btn ${showSettings ? 'on' : ''}`} title={t(lang, 'ask.settings')} onClick={() => setShowSettings(!showSettings)}>
                ⚙
              </button>
              <button class="icon-btn" title={t(lang, 'ask.close')} onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>
          </header>

          {showSettings && (
            <div class="ask-settings">
              <label>
                {t(lang, 'ask.key')}
                <input type="password" value={keyDraft} placeholder="sk-ant-..." autoComplete="off" onInput={(e) => setKeyDraft((e.target as HTMLInputElement).value)} />
              </label>
              <small>{t(lang, 'ask.keyHelp')}</small>
              <label>
                {t(lang, 'ask.model')}
                <select value={model} onChange={(e) => setModel((e.target as HTMLSelectElement).value)}>
                  {MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </label>
              <div class="row">
                <button class="btn btn-primary btn-small" onClick={saveSettings}>
                  {savedFlash ? `✓ ${t(lang, 'ask.saved')}` : t(lang, 'ask.save')}
                </button>
                {apiKey && (
                  <button class="btn btn-small" onClick={removeKey}>
                    {t(lang, 'ask.removeKey')}
                  </button>
                )}
              </div>
            </div>
          )}

          <div class="ask-messages" ref={listRef}>
            <div class="msg assistant intro">{apiKey ? t(lang, 'ask.intro') : t(lang, 'ask.needKey')}</div>
            {messages.map((m, i) => (
              <div key={i} class={`msg ${m.role}`}>
                {m.quote && <blockquote>{m.quote.length > 300 ? m.quote.slice(0, 300) + '…' : m.quote}</blockquote>}
                {m.role === 'assistant' ? (
                  m.text ? <Markdown text={m.text} /> : <span class="typing">{t(lang, 'ask.thinking')}</span>
                ) : (
                  <span>{m.text}</span>
                )}
                {m.note && <div class="note">{m.note}</div>}
              </div>
            ))}
            {error && <div class="msg error">{error}</div>}
          </div>

          <div class="ask-input">
            {quote && (
              <div class="ask-quote">
                <span>
                  {t(lang, 'ask.quote')}: “{quote.length > 140 ? quote.slice(0, 140) + '…' : quote}”
                </span>
                <button class="icon-btn" onClick={() => setQuote(undefined)} aria-label="Remove quote">
                  ✕
                </button>
              </div>
            )}
            <div class="row">
              <textarea
                ref={inputRef}
                rows={2}
                value={input}
                placeholder={t(lang, 'ask.placeholder')}
                onInput={(e) => setInput((e.target as HTMLTextAreaElement).value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
              />
              {busy ? (
                <button class="btn btn-small" onClick={() => streamRef.current?.abort()}>
                  ■ {t(lang, 'ask.stop')}
                </button>
              ) : (
                <button class="btn btn-primary btn-small" onClick={send} disabled={!input.trim()}>
                  {t(lang, 'ask.send')}
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Markdown({ text }: { text: string }) {
  const [html, setHtml] = useState('');
  useEffect(() => {
    let alive = true;
    Promise.all([import('marked'), import('dompurify')]).then(([{ marked }, { default: DOMPurify }]) => {
      if (alive) setHtml(DOMPurify.sanitize(marked.parse(text, { async: false }) as string));
    });
    return () => {
      alive = false;
    };
  }, [text]);
  return html ? <div class="md" dangerouslySetInnerHTML={{ __html: html }} /> : <div class="md">{text}</div>;
}

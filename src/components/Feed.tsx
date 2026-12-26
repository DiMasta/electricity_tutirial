import { useEffect, useRef, useState } from 'preact/hooks';
import Diagram from './diagrams/Diagrams';
import TopBar, { useLang } from './TopBar';
import type { CardText } from '../data/prologue';
import { t, type Lang, type Localized } from '../i18n/ui';
import { href } from '../i18n/paths';

export interface FeedImage {
  src: string;
  title: string;
  author: string;
  license: string;
  licenseUrl?: string;
  page: string;
  source: string;
}

export interface FeedCard {
  id: string;
  emoji?: string;
  text: Localized<CardText>;
  img?: FeedImage;
  diagram?: boolean; // draw the hand-built diagram named after the card id
}

interface Props {
  lang: Lang;
  moduleId: string;
  title: Localized;
  done: Localized;
  cards: FeedCard[];
}

const HINT_KEY = 'sts-hint-flip-done';

export default function Feed({ moduleId, title, done, cards, lang: startLang }: Props) {
  const [lang, setLang] = useLang(startLang, title);
  const feedRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);
  const [burst, setBurst] = useState<{ id: string; x: number; y: number; key: number } | null>(null);
  const lastTap = useRef<{ t: number; x: number; y: number }>({ t: 0, x: 0, y: 0 });
  const lastToggle = useRef(0);
  const storeKey = `sts-feed-${moduleId}`;
  const total = cards.length + 1; // + final card

  // Open the card named in the address (#thales), or else the last card seen.
  // Show the flip hint until the learner has flipped once.
  useEffect(() => {
    let saved = 0;
    try {
      const s = JSON.parse(localStorage.getItem(storeKey) || '{}');
      const byId = cards.findIndex((c) => c.id === s.id);
      saved = byId >= 0 ? byId : (s.index ?? 0);
      setShowHint(!localStorage.getItem(HINT_KEY));
    } catch {}
    const asked = cards.findIndex((c) => c.id === location.hash.slice(1));
    if (asked >= 0) {
      saved = asked;
      history.replaceState(null, '', location.pathname);
    }
    if (saved > 0 && saved < total) {
      const el = feedRef.current?.children[saved] as HTMLElement | undefined;
      el?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
    }
    feedRef.current?.focus({ preventScroll: true });
  }, []);

  // Track the card in view: save progress, and flip a card back when it leaves the screen.
  useEffect(() => {
    const feed = feedRef.current!;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const index = Number((e.target as HTMLElement).dataset.index);
          setCurrent(index);
          setFlipped({});
          try {
            const prev = JSON.parse(localStorage.getItem(storeKey) || '{}');
            localStorage.setItem(storeKey, JSON.stringify({ index, id: cards[index]?.id, max: Math.max(prev.max ?? 0, index), total }));
          } catch {}
        }
      },
      { root: feed, threshold: 0.6 },
    );
    Array.from(feed.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // Run diagram animations only on the card in view and its neighbours.
  useEffect(() => {
    const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    feedRef.current?.querySelectorAll<SVGSVGElement>('svg.diagram').forEach((svg) => {
      const i = Number((svg.closest('.slot') as HTMLElement | null)?.dataset.index);
      if (!still && Math.abs(i - current) <= 1) svg.unpauseAnimations();
      else svg.pauseAnimations();
    });
  }, [current]);

  function toggle(id: string, x: number, y: number) {
    const now = Date.now();
    if (now - lastToggle.current < 400) return; // ignore the dblclick that follows a touch double-tap
    lastToggle.current = now;
    setFlipped((f) => ({ ...f, [id]: !f[id] }));
    setBurst({ id, x, y, key: now });
    if (showHint) {
      setShowHint(false);
      try {
        localStorage.setItem(HINT_KEY, '1');
      } catch {}
    }
  }

  function onTouchEnd(e: TouchEvent, id: string, el: HTMLElement) {
    if ((e.target as HTMLElement).closest('a')) return;
    const t = e.changedTouches[0];
    const now = Date.now();
    const prev = lastTap.current;
    if (now - prev.t < 320 && Math.hypot(t.clientX - prev.x, t.clientY - prev.y) < 40) {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      toggle(id, t.clientX - r.left, t.clientY - r.top);
      lastTap.current = { t: 0, x: 0, y: 0 };
    } else {
      lastTap.current = { t: now, x: t.clientX, y: t.clientY };
    }
  }

  function onKey(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === 'f') {
      const card = cards[current];
      if (card) toggle(card.id, 0, 0);
    }
  }

  return (
    <>
      <TopBar lang={lang} onLang={setLang} moduleId={moduleId} page="cards" progress={(current + 1) / total} />
      <div class="feed" ref={feedRef} tabIndex={0} onKeyDown={onKey}>
        {cards.map((c, i) => {
          const text = c.text[lang];
          return (
          <section class="slot" data-index={i} key={c.id} aria-roledescription="card">
            <div
              class={`card ${flipped[c.id] ? 'flipped' : ''}`}
              onDblClick={(e) => {
                const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
                toggle(c.id, e.clientX - r.left, e.clientY - r.top);
              }}
              onTouchEnd={(e) => onTouchEnd(e, c.id, e.currentTarget as HTMLElement)}
            >
              <div class="card-inner">
                <div class="face front" aria-hidden={flipped[c.id] ? 'true' : undefined}>
                  <div class={`media ${c.diagram ? 'drawn' : ''}`}>
                    {c.diagram ? (
                      <Diagram name={c.id} lang={lang} label={text.front} />
                    ) : c.img ? (
                      <>
                        <img class="blur" src={c.img.src} alt="" aria-hidden="true" loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
                        <img class="photo" src={c.img.src} alt={c.img.title} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" draggable={false} />
                      </>
                    ) : (
                      <div class="placeholder" aria-hidden="true">{c.emoji ?? '⚡'}</div>
                    )}
                    {i === 0 && showHint && <div class="hint flip">👆👆 {t(lang, 'feed.flipHint')}</div>}
                  </div>
                  <div class="caption">
                    {text.year && <span class="year">{text.year}</span>}
                    <p class="sentence">{text.front}</p>
                  </div>
                  {i === 0 && <div class="swipe-cue" aria-hidden="true">︽</div>}
                </div>

                <div class="face back" aria-hidden={flipped[c.id] ? undefined : 'true'}>
                  {c.img && <img class="back-bg" src={c.img.src} alt="" aria-hidden="true" loading="lazy" />}
                  <div class="back-content">
                    {text.year && <span class="year">{text.year}</span>}
                    <p class="back-sentence">{text.front}</p>
                    <p class="paragraph">{text.back}</p>
                  </div>
                  {c.img && (
                    <div class="credit">
                      {t(lang, 'feed.imageBy')}:{' '}
                      <a href={c.img.page} target="_blank" rel="noopener">
                        {c.img.author}
                      </a>
                      {' · '}
                      {c.img.licenseUrl ? (
                        <a href={c.img.licenseUrl} target="_blank" rel="noopener">
                          {c.img.license}
                        </a>
                      ) : (
                        c.img.license
                      )}
                      {!c.img.author.includes(c.img.source) && ` · ${c.img.source}`}
                    </div>
                  )}
                </div>
              </div>
              {burst?.id === c.id && <span key={burst.key} class="tap-burst" style={{ left: `${burst.x}px`, top: `${burst.y}px` }} />}
            </div>
          </section>
          );
        })}

        <section class="slot" data-index={cards.length} key="done">
          <div class="done">
            <div class="big">🎉</div>
            <h2>{t(lang, 'feed.doneTitle')}</h2>
            <p>{done[lang]}</p>
            <a class="btn primary" href={href(lang, `${moduleId}/quiz`)}>{t(lang, 'feed.takeQuiz')}</a>
            <button class="btn" onClick={() => feedRef.current?.children[0]?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })}>{t(lang, 'feed.again')}</button>
            <a class="btn" href={href(lang)}>{t(lang, 'feed.doneLink')}</a>
          </div>
        </section>
      </div>
    </>
  );
}

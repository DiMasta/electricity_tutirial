// A quiz of ten random questions, one per screen, with the explanation right after each answer.
import { useEffect, useRef, useState } from 'preact/hooks';
import Diagram from './diagrams/Diagrams';
import TopBar, { useLang } from './TopBar';
import type { FeedCard } from './Feed';
import { t, type Lang, type Localized } from '../i18n/ui';
import { href } from '../i18n/paths';
import { emptyStats, newQuiz, quizBanks, quizKey, type QuizStats } from '../data/quiz';
import type { Question } from '../data/quiz/types';

interface Props {
  lang: Lang;
  moduleId: string;
  title: Localized;
  cards: FeedCard[];
}

export default function Quiz({ lang: startLang, moduleId, title, cards }: Props) {
  const [lang, setLang] = useLang(startLang, title);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<number[]>([]); // chosen option for each answered question
  const [index, setIndex] = useState(0); // === questions.length on the result screen
  const nextRef = useRef<HTMLButtonElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const key = quizKey(moduleId);

  function load(): QuizStats {
    try {
      return { ...emptyStats(), ...JSON.parse(localStorage.getItem(key) || '{}') };
    } catch {
      return emptyStats();
    }
  }
  function save(change: (s: QuizStats) => void) {
    const s = load();
    change(s);
    try {
      localStorage.setItem(key, JSON.stringify(s));
    } catch {}
  }

  function start() {
    const quiz = newQuiz(quizBanks[moduleId], load());
    save((s) => (s.lastIds = quiz.map((q) => q.id)));
    setQuestions(quiz);
    setAnswers([]);
    setIndex(0);
    window.scrollTo(0, 0);
  }
  useEffect(start, []); // random, so it is made in the browser

  const q = questions[index];
  const chosen = answers[index];
  const answered = chosen !== undefined;
  const isRight = (i: number) => questions[i].options[answers[i]]?.ok;
  const finished = questions.length > 0 && index === questions.length;
  const score = questions.filter((_, i) => isRight(i)).length;

  function answer(i: number) {
    if (!q || answered) return;
    setAnswers([...answers, i]);
    save((s) => (s.seen[q.id] = { ok: q.options[i].ok, at: Date.now() }));
  }
  function next() {
    if (!answered) return;
    if (index + 1 === questions.length) {
      save((s) => {
        s.last = { score, total: questions.length, at: Date.now() };
        s.best = Math.max(s.best ?? 0, score);
      });
    }
    setIndex(index + 1);
    window.scrollTo(0, 0);
  }

  // Move the focus along with the quiz, for keyboard and screen-reader users.
  useEffect(() => {
    if (!answered) return;
    nextRef.current?.focus({ preventScroll: true });
    // Bring the whole explanation above the Next button.
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: still ? 'auto' : 'smooth' });
  }, [answered, index]);
  useEffect(() => {
    if (index > 0) headRef.current?.focus({ preventScroll: true });
  }, [index]);

  // Keys 1 to 4 choose an answer.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key) - 1;
      if (q && n >= 0 && n < q.options.length) answer(n);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const cardOf = (id: string) => cards.find((c) => c.id === id);
  const picture = q?.picture ? cardOf(q.card) : undefined;
  const missed = finished ? questions.filter((_, i) => !isRight(i)) : [];
  const share = questions.length ? score / questions.length : 0;

  return (
    <>
      <TopBar
        lang={lang}
        onLang={setLang}
        moduleId={moduleId}
        page="quiz"
        progress={questions.length ? (index + (answered ? 1 : 0)) / questions.length : 0}
      />
      <main class="quiz">
        {q && (
          <section class="question" key={index}>
            <p class="count">
              {title[lang]} · {index + 1} / {questions.length}
            </p>
            {picture && (
              <div class={`quiz-pic ${picture.diagram ? 'drawn' : ''}`}>
                {picture.diagram ? <Diagram name={picture.id} lang={lang} label="" /> : <img src={picture.img?.src} alt="" draggable={false} />}
              </div>
            )}
            <h1 ref={headRef} tabIndex={-1}>
              {q.q[lang]}
            </h1>
            <div class="options">
              {q.options.map((o, i) => {
                const state = !answered ? '' : o.ok ? 'right' : i === chosen ? 'wrong' : 'dim';
                return (
                  <button key={i} class={`option ${state}`} disabled={answered} onClick={() => answer(i)}>
                    <span>{o.text[lang]}</span>
                    {state === 'right' && <b aria-hidden="true">✓</b>}
                    {state === 'wrong' && <b aria-hidden="true">✗</b>}
                  </button>
                );
              })}
            </div>
            <div aria-live="polite">
              {answered && (
                <div class={`verdict ${isRight(index) ? 'right' : 'wrong'}`}>
                  <strong>{t(lang, isRight(index) ? 'quiz.correct' : 'quiz.wrong')}</strong>
                  <p>{q.why[lang]}</p>
                </div>
              )}
            </div>
            {answered && (
              <button class="btn primary next" ref={nextRef} onClick={next}>
                {t(lang, index + 1 === questions.length ? 'quiz.finish' : 'quiz.next')}
              </button>
            )}
          </section>
        )}

        {finished && (
          <section class="result">
            <p class="count">{title[lang]}</p>
            <h1 ref={headRef} tabIndex={-1}>
              {score} / {questions.length}
            </h1>
            <p class="message">{t(lang, share >= 0.9 ? 'quiz.great' : share >= 0.6 ? 'quiz.good' : 'quiz.low')}</p>
            <div class="actions">
              <button class="btn primary" onClick={start}>
                {t(lang, 'quiz.new')}
              </button>
              <a class="btn" href={href(lang, moduleId)}>
                {t(lang, 'quiz.toCards')}
              </a>
            </div>
            {missed.length > 0 && (
              <div class="missed">
                <h2>{t(lang, 'quiz.missed')}</h2>
                {missed.map((m) => {
                  const text = cardOf(m.card)?.text[lang];
                  return (
                    <details key={m.id}>
                      <summary>
                        <span>{m.picture ? text?.front : m.q[lang]}</span>
                        <b>{m.options.find((o) => o.ok)!.text[lang]}</b>
                      </summary>
                      <p>{m.why[lang]}</p>
                      <p>{text?.back}</p>
                      <a href={`${href(lang, moduleId)}#${m.card}`}>{t(lang, 'quiz.openCard')} ›</a>
                    </details>
                  );
                })}
                <p class="count">{t(lang, 'quiz.returns')}</p>
              </div>
            )}
          </section>
        )}
      </main>
    </>
  );
}

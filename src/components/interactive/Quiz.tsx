import { useState, useEffect } from 'preact/hooks';
import { t, type Lang } from '../../i18n/ui';
import { markComplete, recordQuiz, load, currentLessonSlug } from '../../scripts/progress';
import { askTutor } from '../../scripts/ask-bus';

export type Question =
  | { type?: 'choice'; q: string; options: string[]; answer: number; explain: string }
  | { type: 'number'; q: string; answer: number; tolerance?: number; unit?: string; explain: string };

interface Props {
  id: string;
  lang: Lang;
  questions: Question[];
  title?: string;
}

const PASS = 0.7;

function isCorrect(q: Question, given: number | string | null): boolean {
  if (given === null || given === '') return false;
  if (q.type === 'number') {
    const v = parseFloat(String(given).replace(',', '.'));
    if (!isFinite(v)) return false;
    const tol = q.tolerance ?? 0.02;
    return Math.abs(v - q.answer) <= Math.abs(q.answer) * tol + 1e-12;
  }
  return given === q.answer;
}

export default function Quiz({ id, lang, questions, title }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | string | null)[]>(() => questions.map(() => null));
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState<{ best: number; total: number } | undefined>();

  useEffect(() => setBest(load().quizzes[id]), [id, done]);

  const q = questions[index];
  const given = answers[index];
  const correct = checked && isCorrect(q, given);
  const score = answers.filter((a, i) => isCorrect(questions[i], a)).length;

  function setAnswer(v: number | string) {
    if (checked) return;
    setAnswers((prev) => prev.map((a, i) => (i === index ? v : a)));
  }

  function next() {
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setChecked(false);
    } else {
      recordQuiz(id, score, questions.length);
      const slug = currentLessonSlug();
      if (slug && score / questions.length >= PASS) markComplete(slug);
      setDone(true);
    }
  }

  function restart() {
    setAnswers(questions.map(() => null));
    setIndex(0);
    setChecked(false);
    setDone(false);
  }

  function askAbout(question: Question, answer: number | string | null) {
    const yourAnswer =
      question.type === 'number' ? String(answer ?? '') : answer === null ? '' : question.options[answer as number];
    const right = question.type === 'number' ? `${question.answer} ${question.unit ?? ''}` : question.options[question.answer];
    askTutor({
      quote: `${t(lang, 'quiz.question')}: ${question.q}\n${t(lang, 'quiz.yourAnswer')}: ${yourAnswer}\n✓ ${right}\n${question.explain}`,
      prompt: lang === 'bg' ? 'Можеш ли да ми обясниш този въпрос по-подробно?' : 'Can you explain this question in more depth?',
    });
  }

  const head = (
    <div class="widget-head">
      <span class="badge">Quiz</span> {title ?? t(lang, 'quiz.title')}
      {best && (
        <span style="margin-left:auto;font-weight:400;font-size:0.85em;color:var(--text-soft)">
          {t(lang, 'quiz.best')}: {best.best}/{best.total}
        </span>
      )}
    </div>
  );

  if (done) {
    const passed = score / questions.length >= PASS;
    return (
      <div class="widget quiz">
        {head}
        <div class="widget-body">
          <p class="quiz-score">
            {t(lang, 'quiz.score')} <b>{score}</b> {t(lang, 'quiz.of')} <b>{questions.length}</b>
          </p>
          <p class={passed ? 'quiz-ok' : 'quiz-bad'}>{t(lang, passed ? 'quiz.passed' : 'quiz.failed')}</p>
          <ol class="quiz-review">
            {questions.map((qq, i) => {
              const ok = isCorrect(qq, answers[i]);
              return (
                <li key={i} class={ok ? 'ok' : 'bad'}>
                  <span>{ok ? '✓' : '✗'} {qq.q}</span>
                  {!ok && (
                    <div class="quiz-explain">
                      <b>✓ {qq.type === 'number' ? `${qq.answer} ${qq.unit ?? ''}` : qq.options[qq.answer]}</b>
                      <br />
                      {qq.explain}{' '}
                      <button class="linklike" onClick={() => askAbout(qq, answers[i])}>
                        {t(lang, 'quiz.ask')} →
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          <button class="btn" onClick={restart}>
            ↻ {t(lang, 'quiz.retry')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div class="widget quiz">
      {head}
      <div class="widget-body">
        <div class="quiz-progress" aria-hidden="true">
          {questions.map((_, i) => (
            <span key={i} class={i < index ? 'past' : i === index ? 'now' : ''} />
          ))}
        </div>
        <p class="quiz-q">
          <small>
            {t(lang, 'quiz.question')} {index + 1}/{questions.length}
          </small>
          <br />
          {q.q}
        </p>

        {q.type === 'number' ? (
          <div class="quiz-number">
            <input
              type="text"
              inputMode="decimal"
              value={(given as string) ?? ''}
              disabled={checked}
              onInput={(e) => setAnswer((e.target as HTMLInputElement).value)}
              onKeyDown={(e) => e.key === 'Enter' && given !== null && !checked && setChecked(true)}
              aria-label={t(lang, 'quiz.yourAnswer')}
            />
            {q.unit && <span>{q.unit}</span>}
          </div>
        ) : (
          <div class="quiz-options" role="radiogroup">
            {q.options.map((opt, i) => {
              let cls = 'quiz-option';
              if (given === i) cls += ' selected';
              if (checked && i === q.answer) cls += ' right';
              if (checked && given === i && i !== q.answer) cls += ' wrong';
              return (
                <button key={i} class={cls} role="radio" aria-checked={given === i} onClick={() => setAnswer(i)} disabled={checked}>
                  <span class="letter">{String.fromCharCode(65 + i)}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {checked && (
          <div class={`quiz-feedback ${correct ? 'ok' : 'bad'}`}>
            <b>{t(lang, correct ? 'quiz.correct' : 'quiz.incorrect')}</b>{' '}
            {!correct && q.type === 'number' && (
              <span>
                ✓ {q.answer} {q.unit}.{' '}
              </span>
            )}
            {q.explain}
            {!correct && (
              <div>
                <button class="linklike" onClick={() => askAbout(q, given)}>
                  {t(lang, 'quiz.ask')} →
                </button>
              </div>
            )}
          </div>
        )}

        <div class="quiz-actions">
          {!checked ? (
            <button class="btn btn-primary" disabled={given === null || given === ''} onClick={() => setChecked(true)}>
              {t(lang, 'quiz.check')}
            </button>
          ) : (
            <button class="btn btn-primary" onClick={next}>
              {index < questions.length - 1 ? t(lang, 'quiz.next') : t(lang, 'quiz.finish')} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

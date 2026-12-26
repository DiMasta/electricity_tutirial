// The bar at the top of the feed and the quiz: back to the modules, jump between cards and quiz,
// and the language switch, which changes the language in place without losing your spot.
import { useState } from 'preact/hooks';
import { langs, languages, t, type Lang, type Localized } from '../i18n/ui';
import { href, switchLang } from '../i18n/paths';

/** Language state that also keeps the address, page title and saved preference in step. */
export function useLang(start: Lang, title: Localized): [Lang, (l: Lang) => void] {
  const [lang, set] = useState<Lang>(start);
  return [
    lang,
    (l) => {
      set(l);
      history.replaceState(null, '', switchLang(location.pathname, l));
      document.documentElement.lang = l;
      document.title = `${title[l]} · ${t(l, 'site.title')}`;
      try {
        localStorage.setItem('sts-lang', l);
      } catch {}
    },
  ];
}

interface Props {
  lang: Lang;
  onLang: (l: Lang) => void;
  moduleId: string;
  page: 'cards' | 'quiz';
  progress: number; // 0 to 1
}

export default function TopBar({ lang, onLang, moduleId, page, progress }: Props) {
  const quiz = page === 'quiz';
  const suffix = quiz ? '/quiz' : '';
  return (
    <header class="bar-top">
      <div class="progress" aria-hidden="true">
        <span style={{ width: `${Math.min(1, progress) * 100}%` }} />
      </div>
      <a class="pill" href={href(lang)}>
        <span aria-hidden="true">‹</span> {t(lang, 'nav.modules')}
      </a>
      <a class="pill" href={href(lang, quiz ? moduleId : `${moduleId}/quiz`)}>
        <span aria-hidden="true">{quiz ? '🃏' : '🧠'}</span> {t(lang, quiz ? 'nav.cards' : 'nav.quiz')}
      </a>
      <nav class="lang" aria-label={t(lang, 'nav.language')}>
        {langs.map((l) => (
          <a
            key={l}
            href={href(l, moduleId + suffix)}
            class={l === lang ? 'on' : ''}
            aria-current={l === lang ? 'true' : undefined}
            hreflang={l}
            lang={l}
            title={languages[l]}
            onClick={(e) => {
              e.preventDefault();
              onLang(l);
            }}
          >
            {l.toUpperCase()}
          </a>
        ))}
      </nav>
    </header>
  );
}

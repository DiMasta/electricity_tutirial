export const languages = { en: 'English', bg: 'Български' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export type Localized<T = string> = Record<Lang, T>;

export const ui = {
  en: {
    'site.title': 'Sparks to Silicon',
    'site.tagline': 'Learn how electricity works, one card at a time.',
    'picker.title': 'Choose a module',
    'picker.lead': 'Scroll through the story. Double-tap any card to go deeper.',
    'picker.cards': 'cards',
    'picker.start': 'Start',
    'picker.continue': 'Continue',
    'picker.soon': 'More modules are on the way: resistors, LEDs, circuits, and how electricity powers a breadboard computer.',
    'feed.flipHint': 'Double-tap to learn more',
    'feed.imageBy': 'Image',
    'feed.doneTitle': 'You reached the end!',
    'feed.doneLink': 'Back to modules',
    'nav.modules': 'Modules',
    'nav.quiz': 'Quiz',
    'nav.cards': 'Cards',
    'nav.language': 'Language',
    'feed.takeQuiz': 'Take the quiz',
    'feed.again': 'Start again',
    'quiz.title': 'Quiz',
    'quiz.correct': 'Correct!',
    'quiz.wrong': 'Not quite.',
    'quiz.next': 'Next',
    'quiz.finish': 'See my result',
    'quiz.new': 'New quiz',
    'quiz.toCards': 'Back to the cards',
    'quiz.great': 'Excellent! You really know this.',
    'quiz.good': 'Good work. A few cards are worth another look.',
    'quiz.low': 'A good moment to scroll through the cards again.',
    'quiz.missed': 'Worth another look',
    'quiz.openCard': 'Open the card',
    'quiz.returns': 'The questions you missed will come back in your next quizzes.',
    'quiz.lastScore': 'Last quiz',
    'notfound.title': 'Page not found',
    'notfound.link': 'Go to the modules',
  },
  bg: {
    'site.title': 'От искри до силиций',
    'site.tagline': 'Научи как работи електричеството, карта по карта.',
    'picker.title': 'Избери модул',
    'picker.lead': 'Превъртай историята. Докосни двукратно карта, за да научиш повече.',
    'picker.cards': 'карти',
    'picker.start': 'Започни',
    'picker.continue': 'Продължи',
    'picker.soon': 'Предстоят още модули: резистори, светодиоди, вериги и как електричеството задвижва компютър върху макетна платка.',
    'feed.flipHint': 'Докосни двукратно за повече',
    'feed.imageBy': 'Изображение',
    'feed.doneTitle': 'Стигна до края!',
    'feed.doneLink': 'Обратно към модулите',
    'nav.modules': 'Модули',
    'nav.quiz': 'Тест',
    'nav.cards': 'Карти',
    'nav.language': 'Език',
    'feed.takeQuiz': 'Направи теста',
    'feed.again': 'Отначало',
    'quiz.title': 'Тест',
    'quiz.correct': 'Вярно!',
    'quiz.wrong': 'Не съвсем.',
    'quiz.next': 'Напред',
    'quiz.finish': 'Виж резултата',
    'quiz.new': 'Нов тест',
    'quiz.toCards': 'Обратно към картите',
    'quiz.great': 'Отлично! Наистина го знаеш.',
    'quiz.good': 'Добра работа. Няколко карти си струва да видиш пак.',
    'quiz.low': 'Добър момент да превъртиш картите още веднъж.',
    'quiz.missed': 'Виж пак',
    'quiz.openCard': 'Отвори картата',
    'quiz.returns': 'Въпросите, на които сгреши, ще се върнат в следващите тестове.',
    'quiz.lastScore': 'Последен тест',
    'notfound.title': 'Страницата не е намерена',
    'notfound.link': 'Към модулите',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui.en[key];
}

export function isLang(x: string | undefined): x is Lang {
  return !!x && x in languages;
}

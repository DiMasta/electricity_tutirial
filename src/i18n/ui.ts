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
    'picker.soon': 'More modules are on the way: what electricity is, circuits, and how it powers a breadboard computer.',
    'feed.flipHint': 'Double-tap to learn more',
    'feed.imageBy': 'Image',
    'feed.via': 'Wikimedia Commons',
    'feed.doneTitle': 'You reached the end!',
    'feed.doneText': 'You now know how humanity discovered electricity.',
    'feed.doneLink': 'Back to modules',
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
    'picker.soon': 'Предстоят още модули: какво е електричеството, електрически вериги и как то задвижва компютър върху макетна платка.',
    'feed.flipHint': 'Докосни двукратно за повече',
    'feed.imageBy': 'Изображение',
    'feed.via': 'Wikimedia Commons',
    'feed.doneTitle': 'Стигна до края!',
    'feed.doneText': 'Вече знаеш как човечеството открило електричеството.',
    'feed.doneLink': 'Обратно към модулите',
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


import uz from '@/locales/uz.json';
import ru from '@/locales/ru.json';
import en from '@/locales/en.json';

export type Lang = 'uz'|'ru'|'en';
const dict: Record<Lang, any> = { uz, ru, en };

export function getDict(lang: Lang) {
  return dict[lang] ?? dict['uz'];
}

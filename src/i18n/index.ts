import { uk } from './uk';
import { en } from './en';
import type { Translations } from './types';

const COOKIE_KEY = 'lang';
const DEFAULT_LANG = 'uk';

const getCookie = (name: string): string | null => {
  const match = document.cookie.match(
    new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') + '=([^;]*)')
  );
  return match ? decodeURIComponent(match[1]) : null;
};

const setCookie = (name: string, value: string): void => {
  document.cookie = `${name}=${encodeURIComponent(value)};path=/;max-age=31536000;SameSite=Lax`;
};

export type Lang = 'uk' | 'en';

export const getLang = (): Lang => {
  const lang = getCookie(COOKIE_KEY);
  if (lang === 'en') return 'en';
  if (!lang) setCookie(COOKIE_KEY, DEFAULT_LANG);
  return 'uk';
};

export const setLang = (lang: Lang): void => {
  setCookie(COOKIE_KEY, lang);
};

export const toggleLang = (): Lang => {
  const next: Lang = getLang() === 'uk' ? 'en' : 'uk';
  setLang(next);
  return next;
};

export const getTranslations = (): Translations => {
  return getLang() === 'en' ? en : uk;
};

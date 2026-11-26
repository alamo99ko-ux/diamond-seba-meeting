import {BriefingLocale, Language} from '../types/briefing';
import {KO_BRIEFING} from './locales/ko';
import {ZH_BRIEFING} from './locales/zh';
import {EN_BRIEFING} from './locales/en';

export const BRIEFING_BY_LANG: Record<Language, BriefingLocale> = {
  ko: KO_BRIEFING,
  zh: ZH_BRIEFING,
  en: EN_BRIEFING,
};

export const LANGUAGE_OPTIONS: Array<{
  code: Language;
  label: string;
  nativeSub: string;
}> = [
  {code: 'ko', label: '한국어', nativeSub: 'Korean'},
  {code: 'zh', label: '中文', nativeSub: '简体中文'},
  {code: 'en', label: 'English', nativeSub: 'English'},
];

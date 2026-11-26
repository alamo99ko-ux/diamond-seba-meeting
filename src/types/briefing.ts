export type Language = 'ko' | 'zh' | 'en';

export interface CooperationPoint {
  label: string;
  detail: string;
  highlight?: boolean;
}

export interface TopicAddendum {
  kicker: string;
  title: string;
  body: string;
  points: CooperationPoint[];
}

export interface CooperationTopic {
  id: string;
  number: string;
  navLabel: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  keyTakeaway: string;
  imageSrc: string;
  imageAlt: string;
  figureCaption: string;
  points: CooperationPoint[];
  addendum?: TopicAddendum;
  addenda?: TopicAddendum[];
}

export interface BriefingLocale {
  lang: Language;
  htmlLang: string;
  pageTitle: string;
  ui: {
    brandName: string;
    navAriaLabel: string;
    printAction: string;
    topicPrefix: string;
    viewMore: string;
    keyTakeawayLabel: string;
    componentsLabel: string;
    languageSelectorLabel: string;
    authorRoleLabel: string;
    authorName: string;
    partnerLabel: string;
    partnerName: string;
    closingKicker: string;
    closingSignoffRole: string;
    closingSignoffSub: string;
    footerDocTitle: string;
    footerAuthor: string;
    footerPrint: string;
    footerTop: string;
  };
  hero: {
    kickerItems: string[];
    title: string;
    summary: string;
    imageSrc: string;
    imageAlt: string;
    figureCaption: string;
  };
  closingQuote: string;
  topics: CooperationTopic[];
}

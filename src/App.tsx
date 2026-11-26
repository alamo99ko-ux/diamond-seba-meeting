import {useEffect, useState} from 'react';
import {Printer, ArrowUp, Globe} from 'lucide-react';
import {BRIEFING_BY_LANG, LANGUAGE_OPTIONS} from './data/briefingContent';
import {Language} from './types/briefing';
import {ResilientImage} from './components/ResilientImage';

export default function App() {
  const [lang, setLang] = useState<Language>('ko');
  const [scrollProgress, setScrollProgress] = useState(0);

  const content = BRIEFING_BY_LANG[lang];

  useEffect(() => {
    document.documentElement.lang = content.htmlLang;
    document.title = content.pageTitle;
  }, [content.htmlLang, content.pageTitle]);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, {passive: true});
    window.addEventListener('resize', updateScrollProgress, {passive: true});
    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F9FA] text-[#0F172A]">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            {content.ui.brandName}
          </a>

          {/* Zone 2: 4 clean single-line text navigation links */}
          <nav
            aria-label={content.ui.navAriaLabel}
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {content.topics.map((topic) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-400 transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
              >
                <span className="font-mono-tabular text-xs text-slate-400 mr-1.5">
                  {topic.number}
                </span>
                {topic.navLabel}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-slate-900 rounded-md hover:bg-[#1E3A8A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{content.ui.printAction}</span>
            </button>
          </div>
        </div>

        {/* Compositor-only reading progress line */}
        <div className="h-[2px] w-full bg-slate-200/70 overflow-hidden">
          <div
            className="h-full bg-[#1E3A8A] origin-left transition-transform duration-150 ease-out"
            style={{transform: `scaleX(${scrollProgress})`}}
          />
        </div>
      </header>

      <main>
        {/* Prominent Language Switcher Bar (Above Hero Content) */}
        <section
          aria-label={content.ui.languageSelectorLabel}
          className="no-print border-b border-slate-200 bg-white"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
              <Globe className="w-4 h-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
              <span>언어 선택 · 语言选择 · Language</span>
            </div>

            <div
              role="tablist"
              aria-label={content.ui.languageSelectorLabel}
              className="grid grid-cols-3 gap-1.5 p-1.5 bg-[#F1F5F9] border border-slate-200 rounded-lg w-full sm:w-auto sm:min-w-[420px]"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const isActive = lang === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setLang(option.code)}
                    className={`min-h-[46px] px-4 py-2 rounded-md text-sm sm:text-base transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                      isActive
                        ? 'bg-[#1E3A8A] text-white font-bold shadow-sm'
                        : 'text-slate-700 hover:bg-white hover:text-slate-900 font-semibold'
                    }`}
                  >
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Hero Briefing Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Editorial Header & Summary */}
            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="text-xs sm:text-sm text-slate-500 font-medium tracking-wide flex flex-wrap items-center gap-x-2 gap-y-1">
                  {content.hero.kickerItems.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span
                        className={
                          idx === content.hero.kickerItems.length - 1
                            ? 'font-mono-tabular'
                            : ''
                        }
                      >
                        {item}
                      </span>
                    </span>
                  ))}
                </p>

                <h1 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight text-slate-900 leading-[1.28] text-balance">
                  {content.hero.title}
                </h1>

                <p className="mt-5 text-base sm:text-[17px] text-slate-600 leading-[1.75] max-w-[65ch]">
                  {content.hero.summary}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-slate-500">
                    {content.ui.authorRoleLabel}
                  </div>
                  <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                    {content.ui.authorName}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">
                    {content.ui.partnerLabel}
                  </div>
                  <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                    {content.ui.partnerName}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Dominant Hero Image */}
            <div className="lg:col-span-6 flex flex-col">
              <figure className="flex-1 flex flex-col">
                <div className="relative flex-1 min-h-[260px] lg:min-h-[380px] overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <ResilientImage
                    src={content.hero.imageSrc}
                    alt={content.hero.imageAlt}
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-slate-500">
                  {content.hero.figureCaption}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Full-Width 4-Column Topic Overview Strip (Visible Immediately) */}
          <div className="mt-12 lg:mt-16 bg-white border border-slate-200 rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {content.topics.map((topic) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="group p-5 sm:p-6 flex flex-col justify-between hover:bg-slate-50/90 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E3A8A]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono-tabular font-medium text-[#1E3A8A]">
                      {content.ui.topicPrefix} {topic.number}
                    </span>
                    <span className="text-slate-400 group-hover:text-slate-700 transition-colors whitespace-nowrap">
                      {content.ui.viewMore}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-base font-semibold text-slate-900 group-hover:text-[#1E3A8A] transition-colors">
                    {topic.navLabel}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {topic.subtitle}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* All 4 Cooperation Topics — Full Scroll-Down Reading Experience */}
        <div className="border-t border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-slate-200">
            {content.topics.map((topic, index) => {
              const isReversed = index % 2 === 1;

              return (
                <section
                  key={topic.id}
                  id={topic.id}
                  aria-labelledby={`${topic.id}-heading`}
                  className="py-14 lg:py-20"
                >
                  {/* Section Header */}
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-500">
                      <span className="font-mono-tabular font-semibold text-[#1E3A8A]">
                        {content.ui.topicPrefix} {topic.number}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{topic.category}</span>
                    </div>

                    <h2
                      id={`${topic.id}-heading`}
                      className="mt-3 font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug text-balance"
                    >
                      {topic.title}
                    </h2>

                    <p className="mt-2 text-sm sm:text-base font-medium text-[#1E3A8A]">
                      {topic.subtitle}
                    </p>
                  </div>

                  {/* Two-Column Content + Visual Layout */}
                  <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Text & Structured Points Column */}
                    <div
                      className={`lg:col-span-7 space-y-6 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <p className="text-[15px] sm:text-base text-slate-700 leading-[1.8] max-w-[68ch]">
                        {topic.summary}
                      </p>

                      {/* Key Conclusion / Core Point Box */}
                      <div className="p-5 sm:p-6 bg-[#F8F9FA] border border-slate-200 rounded-lg">
                        <div className="text-xs font-semibold text-[#1E3A8A] tracking-wide">
                          {content.ui.keyTakeawayLabel}
                        </div>
                        <p className="mt-2 text-sm sm:text-[15px] font-medium text-slate-900 leading-relaxed">
                          {topic.keyTakeaway}
                        </p>
                      </div>

                      {/* Structured Breakdown List */}
                      <div className="pt-2">
                        <h3 className="text-xs font-semibold text-slate-500 tracking-wide pb-3 border-b border-slate-200">
                          {content.ui.componentsLabel}
                        </h3>
                        <dl className="divide-y divide-slate-200">
                          {topic.points.map((point, pointIdx) => (
                            <div
                              key={point.label}
                              className={`py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 ${
                                point.highlight
                                  ? 'bg-[#1E3A8A]/[0.03] -mx-3 px-3 rounded-md'
                                  : ''
                              }`}
                            >
                              <dt className="sm:col-span-4 text-sm font-semibold text-slate-900 flex items-baseline gap-2">
                                <span className="font-mono-tabular text-xs text-slate-400">
                                  0{pointIdx + 1}
                                </span>
                                <span
                                  className={
                                    point.highlight ? 'text-[#1E3A8A]' : ''
                                  }
                                >
                                  {point.label}
                                </span>
                              </dt>
                              <dd className="sm:col-span-8 text-sm text-slate-600 leading-relaxed">
                                {point.detail}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>

                    {/* Editorial Figure Column */}
                    <div
                      className={`lg:col-span-5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <figure>
                        <div className="aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                          <ResilientImage
                            src={topic.imageSrc}
                            alt={topic.imageAlt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <figcaption className="mt-2.5 text-xs text-slate-500">
                          {topic.figureCaption}
                        </figcaption>
                      </figure>
                    </div>
                  </div>

                  {/* Optional Separate Addendum Blocks */}
                  {[
                    ...(topic.addendum ? [topic.addendum] : []),
                    ...(topic.addenda ?? []),
                  ].map((block) => (
                    <div
                      key={block.kicker}
                      className="mt-8 lg:mt-10 pt-8 border-t border-slate-200"
                    >
                      <div className="bg-[#F8F9FA] border border-slate-200 rounded-lg p-6 sm:p-8">
                        <div className="text-xs font-semibold text-[#1E3A8A] tracking-wide">
                          {block.kicker}
                        </div>
                        <h3 className="mt-2 font-editorial text-lg sm:text-xl font-bold text-slate-900 leading-snug text-balance">
                          {block.title}
                        </h3>
                        <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-[1.8] max-w-[75ch]">
                          {block.body}
                        </p>

                        <dl
                          className={`mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 gap-6 ${
                            block.points.length === 4
                              ? 'md:grid-cols-2 lg:grid-cols-4'
                              : 'md:grid-cols-3'
                          }`}
                        >
                          {block.points.map((point, idx) => (
                            <div key={point.label} className="space-y-1.5">
                              <dt className="text-sm font-semibold text-slate-900 flex items-baseline gap-2">
                                <span className="font-mono-tabular text-xs text-[#1E3A8A]">
                                  0{idx + 1}
                                </span>
                                <span>{point.label}</span>
                              </dt>
                              <dd className="text-sm text-slate-600 leading-relaxed">
                                {point.detail}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
                  ))}
                </section>
              );
            })}
          </div>
        </div>

        {/* Executive Summary & Author Attribution Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="border-t border-b border-slate-300 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-slate-500">
                {content.ui.closingKicker}
              </p>
              <blockquote className="mt-3 font-editorial text-xl sm:text-2xl font-medium text-slate-900 leading-relaxed text-balance">
                {content.closingQuote}
              </blockquote>
            </div>

            <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end justify-center">
              <div className="text-xs text-slate-500">
                {content.ui.authorRoleLabel}
              </div>
              <div className="mt-1 font-editorial text-lg font-bold text-slate-900">
                {content.ui.closingSignoffRole}
              </div>
              <div className="mt-1 text-sm text-slate-600">
                {content.ui.closingSignoffSub}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-slate-900">
              {content.ui.brandName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{content.ui.footerDocTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{content.ui.footerAuthor}</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={handlePrint}
              className="hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              {content.ui.footerPrint}
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{content.ui.footerTop}</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

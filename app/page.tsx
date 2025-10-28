'use client';

import Image from 'next/image';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { LanguageToggle } from '@/components/LanguageToggle';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-riddle-bg-alt bg-noise">
      <LanguageToggle />

      {/* Hero Section with Founder's Statement */}
      <section className="relative border-b-2 border-riddle-border bg-riddle-bg overflow-hidden">
        <div className="absolute inset-0 gradient-overlay-radial"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-riddle-bg/50 to-riddle-bg"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-24 sm:py-32 md:py-40 lg:py-48 relative z-10">
          <div className="text-center space-y-6 sm:space-y-8 mb-12 sm:mb-16 animate-fade-in">
            <div className="inline-block px-4 py-2 rounded-full bg-riddle-primary-pale border border-riddle-primary/30 mb-4">
              <p className="text-xs sm:text-sm text-riddle-primary font-bold tracking-wider uppercase">
                {t.hero.badge}
              </p>
            </div>
            <div className="flex justify-center mb-8">
              <Image
                src="/riddle-logo.png"
                alt="Riddle Esports Logo"
                width={192}
                height={192}
                priority
                className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-contain drop-shadow-[0_0_30px_rgba(151,202,69,0.5)] hover:drop-shadow-[0_0_50px_rgba(151,202,69,0.7)] transition-all duration-300 hover:scale-105"
              />
            </div>
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-riddle-text leading-none text-glow-green">
              {t.hero.title}
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-riddle-primary font-bold leading-tight max-w-4xl mx-auto">
              {t.hero.subtitle}
            </p>
            <p className="text-base sm:text-lg md:text-xl text-riddle-text-muted max-w-2xl mx-auto leading-relaxed">
              {t.hero.period}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <a
                href="https://riddle.gg"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-riddle-primary hover:bg-riddle-primary-dark text-riddle-bg font-bold text-lg rounded-lg shadow-riddle-lg hover:shadow-riddle-xl transition-all duration-300 hover:-translate-y-1"
              >
                <span>{t.hero.visitButton}</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
            <p className="text-2xl sm:text-3xl md:text-4xl text-riddle-primary italic font-bold text-glow-green pt-8">
              "{t.hero.motto}"
            </p>
          </div>

          <div className="prose prose-zinc prose-invert max-w-none">
            <div className="bg-riddle-primary-pale border-l-4 border-riddle-primary p-5 sm:p-8 mb-8 shadow-riddle-lg hover-lift rounded-r-lg">
              <h2 className="text-xl sm:text-2xl font-semibold mt-0 mb-3 sm:mb-4 text-riddle-text">{t.founderMessage.title}</h2>
              <p className="text-base sm:text-lg leading-relaxed mb-4 text-riddle-text">
                {t.founderMessage.paragraph1}
              </p>
              <p className="text-lg leading-relaxed mb-4 text-riddle-text">
                {t.founderMessage.paragraph2}
              </p>
              <p className="text-lg leading-relaxed mb-4 text-riddle-text">
                {t.founderMessage.paragraph3}
              </p>
              <p className="text-lg leading-relaxed mb-0 text-riddle-text">
                {t.founderMessage.paragraph4}
              </p>
              <p className="text-sm mt-4 text-riddle-primary font-semibold">
                {t.founderMessage.signature}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Origin Story Section */}
      <section className="border-b-2 border-riddle-border bg-riddle-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-12 text-riddle-text tracking-tight">
            {t.origin.title}
          </h2>

          <div className="prose prose-zinc prose-invert max-w-none">
            <div className="grid gap-8 sm:gap-10">
              <div className="group">
                <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-riddle-primary transition-colors group-hover:text-riddle-primary-light">
                  {t.origin.vision.title}
                </h3>
                <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                  {t.origin.vision.content}
                </p>
              </div>

              <div className="group">
                <h3 className="text-2xl font-semibold mb-4 text-riddle-primary transition-colors group-hover:text-riddle-primary-light">
                  {t.origin.founding.title}
                </h3>
                <p className="text-riddle-text-muted leading-relaxed text-lg">
                  {t.origin.founding.content}
                </p>
              </div>

              <div className="group">
                <h3 className="text-2xl font-semibold mb-4 text-riddle-primary transition-colors group-hover:text-riddle-primary-light">
                  {t.origin.challenges.title}
                </h3>
                <p className="text-riddle-text-muted leading-relaxed text-lg">
                  {t.origin.challenges.content}
                </p>
              </div>

              <div className="group">
                <h3 className="text-2xl font-semibold mb-4 text-riddle-primary transition-colors group-hover:text-riddle-primary-light">
                  {t.origin.breakthrough.title}
                </h3>
                <p className="text-riddle-text-muted leading-relaxed text-lg">
                  {t.origin.breakthrough.content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key People / Leadership Section */}
      <section className="border-b-2 border-riddle-border bg-riddle-bg-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-12 text-riddle-text tracking-tight">
            {t.keyPeople.title}
          </h2>

          <div className="space-y-8 sm:space-y-12">
            {/* Mohammed Barzinje - Founder & CEO */}
            <div className="bg-riddle-bg border-2 border-riddle-border rounded-xl p-6 sm:p-8 card-hover-glow shadow-riddle-md">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-2 h-16 bg-riddle-primary rounded-full"></div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-riddle-text mb-2">
                    {t.keyPeople.mohammed.name}
                  </h3>
                  <p className="text-lg text-riddle-primary font-semibold">
                    {t.keyPeople.mohammed.role}
                  </p>
                </div>
              </div>
              <p className="text-base sm:text-lg text-riddle-text-muted leading-relaxed">
                {t.keyPeople.mohammed.description}
              </p>
            </div>

            {/* Aleksander Bårtvedt - LoL Manager / Director of Esports */}
            <div className="bg-riddle-bg border-2 border-riddle-border rounded-xl p-6 sm:p-8 card-hover-glow shadow-riddle-md">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-2 h-16 bg-riddle-primary rounded-full"></div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-riddle-text mb-2">
                    {t.keyPeople.aleksander.name}
                  </h3>
                  <p className="text-lg text-riddle-primary font-semibold">
                    {t.keyPeople.aleksander.role}
                  </p>
                </div>
              </div>
              <p className="text-base sm:text-lg text-riddle-text-muted leading-relaxed mb-6">
                {t.keyPeople.aleksander.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-riddle-primary mb-3 text-base sm:text-lg">{t.keyPeople.aleksander.responsibilities.title}</h4>
                  <ul className="space-y-2 text-sm sm:text-base text-riddle-text-muted">
                    {t.keyPeople.aleksander.responsibilities.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-riddle-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-riddle-primary mb-3 text-base sm:text-lg">{t.keyPeople.aleksander.achievements.title}</h4>
                  <ul className="space-y-2 text-sm sm:text-base text-riddle-text-muted">
                    {t.keyPeople.aleksander.achievements.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-riddle-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-riddle-border">
                <p className="text-base sm:text-lg text-riddle-text italic">
                  {t.keyPeople.aleksander.quote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="border-b-2 border-riddle-border bg-riddle-bg-alt relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-riddle-bg via-transparent to-riddle-bg opacity-50"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24 relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 sm:mb-16 text-riddle-text tracking-tight">
            {t.timeline.title}
          </h2>

          <div className="relative">
            {/* Timeline Line with Gradient */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-riddle-primary via-riddle-border to-transparent rounded-full"></div>

            {/* Timeline Events */}
            <div className="space-y-12 sm:space-y-16">
              {/* Event 1 - Founding */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.founding.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.founding.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.founding.description}
                  </p>
                </div>
              </div>

              {/* Event 2 - First LoL Roster */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.firstRoster.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.firstRoster.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.firstRoster.description}
                  </p>
                </div>
              </div>

              {/* Event 3 - First Championship */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.firstChampionship.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.firstChampionship.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.firstChampionship.description}
                  </p>
                </div>
              </div>

              {/* Event 4 - 2018 Championship */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.autumn2018.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.autumn2018.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.autumn2018.description}
                  </p>
                </div>
              </div>

              {/* Event 5 - Multi-Game Expansion */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.expansion2019.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.expansion2019.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.expansion2019.description}
                  </p>
                </div>
              </div>

              {/* Event 6 - European Masters */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.europeanMasters.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.europeanMasters.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.europeanMasters.description}
                  </p>
                </div>
              </div>

              {/* Event 7 - Telialigaen Victory */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.telialigaen2021.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.telialigaen2021.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.telialigaen2021.description}
                  </p>
                </div>
              </div>

              {/* Event 8 - Rainbow Six */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.rainbowSix.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.rainbowSix.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.rainbowSix.description}
                  </p>
                </div>
              </div>

              {/* Event 9 - AIM Studios Merger */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.aimMerger.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.aimMerger.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.aimMerger.description}
                  </p>
                </div>
              </div>

              {/* Event 10 - NLC Championship */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.nlcChampions.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.nlcChampions.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.nlcChampions.description}
                  </p>
                </div>
              </div>

              {/* Event 11 - Transition */}
              <div className="relative pl-6 sm:pl-8 md:pl-20 group">
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-riddle-primary timeline-dot"></div>
                <div className="bg-riddle-bg p-5 sm:p-8 rounded-xl border-2 border-riddle-border card-hover-glow shadow-riddle-md">
                  <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-riddle-primary-pale text-riddle-primary font-bold text-xs sm:text-sm mb-3 sm:mb-4">
                    {t.timeline.events.transition.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.timeline.events.transition.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.timeline.events.transition.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="border-b-2 border-riddle-border bg-riddle-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 sm:mb-16 text-riddle-text tracking-tight">
            {t.achievements.title}
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {/* Achievement 1 */}
            <div className="border-2 border-riddle-border rounded-xl p-6 sm:p-8 bg-riddle-bg-alt card-hover-glow shadow-riddle-md group">
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-riddle-primary mb-3 sm:mb-4 text-glow-green">
                {t.achievements.nationalTitles.number}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                {t.achievements.nationalTitles.title}
              </h3>
              <p className="text-sm sm:text-base text-riddle-text-muted leading-relaxed">
                {t.achievements.nationalTitles.description}
              </p>
            </div>

            {/* Achievement 2 */}
            <div className="border-2 border-riddle-border rounded-xl p-6 sm:p-8 bg-riddle-bg-alt card-hover-glow shadow-riddle-md group">
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-riddle-primary mb-3 sm:mb-4 text-glow-green">
                {t.achievements.record.number}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                {t.achievements.record.title}
              </h3>
              <p className="text-sm sm:text-base text-riddle-text-muted leading-relaxed">
                {t.achievements.record.description}
              </p>
            </div>

            {/* Achievement 3 */}
            <div className="border-2 border-riddle-border rounded-xl p-6 sm:p-8 bg-riddle-bg-alt card-hover-glow shadow-riddle-md group">
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-riddle-primary mb-3 sm:mb-4 text-glow-green">
                {t.achievements.prizeMoney.number}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                {t.achievements.prizeMoney.title}
              </h3>
              <p className="text-sm sm:text-base text-riddle-text-muted leading-relaxed">
                {t.achievements.prizeMoney.description}
              </p>
            </div>

            {/* Achievement 4 */}
            <div className="border-2 border-riddle-border rounded-xl p-6 sm:p-8 bg-riddle-bg-alt card-hover-glow shadow-riddle-md group">
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-riddle-primary mb-3 sm:mb-4 text-glow-green">
                {t.achievements.nlcRank.number}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                {t.achievements.nlcRank.title}
              </h3>
              <p className="text-sm sm:text-base text-riddle-text-muted leading-relaxed">
                {t.achievements.nlcRank.description}
              </p>
            </div>

            {/* Achievement 5 */}
            <div className="border-2 border-riddle-border rounded-xl p-6 sm:p-8 bg-riddle-bg-alt card-hover-glow shadow-riddle-md group">
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-riddle-primary mb-3 sm:mb-4 text-glow-green">
                {t.achievements.games.number}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                {t.achievements.games.title}
              </h3>
              <p className="text-sm sm:text-base text-riddle-text-muted leading-relaxed">
                {t.achievements.games.description}
              </p>
            </div>

            {/* Achievement 6 */}
            <div className="border-2 border-riddle-border rounded-xl p-6 sm:p-8 bg-riddle-bg-alt card-hover-glow shadow-riddle-md group">
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-riddle-primary mb-3 sm:mb-4 text-glow-green">
                {t.achievements.years.number}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors">
                {t.achievements.years.title}
              </h3>
              <p className="text-sm sm:text-base text-riddle-text-muted leading-relaxed">
                {t.achievements.years.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Media Coverage Section */}
      <section className="border-b-2 border-riddle-border bg-riddle-bg-alt relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-riddle-bg via-transparent to-riddle-bg opacity-30"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24 relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-riddle-text tracking-tight">
            {t.media.title}
          </h2>
          <p className="text-base sm:text-lg text-riddle-text-muted mb-12 sm:mb-16 max-w-2xl">
            {t.media.subtitle}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Article 1 - NLC Victory */}
            <a
              href="https://www.gamer.no/artikler/riddle-vinner-northern-league-of-legends-championship/516091"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-riddle-bg border-2 border-riddle-border rounded-xl overflow-hidden card-hover-glow shadow-riddle-md hover:scale-[1.02] transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-riddle-bg-alt">
                <Image
                  src="https://i.bo3.no/image/349266/46072386_1192827144206911_7478199951156051968_n.jpg"
                  alt="Riddle vinner NLC"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-riddle-bg via-transparent to-transparent"></div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-riddle-primary uppercase tracking-wider">{t.media.articles.nlcVictory.source}</span>
                  <span className="text-xs text-riddle-text-muted">{t.media.articles.nlcVictory.date}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors line-clamp-2">
                  {t.media.articles.nlcVictory.title}
                </h3>
                <p className="text-sm text-riddle-text-muted leading-relaxed mb-4 line-clamp-3">
                  {t.media.articles.nlcVictory.excerpt}
                </p>
                <div className="flex items-center gap-2 text-riddle-primary font-semibold text-sm group-hover:gap-3 transition-all">
                  <span>{t.media.articles.nlcVictory.readMore}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </a>

            {/* Article 2 - Telialigaen Victory */}
            <a
              href="https://www.gamer.no/artikler/riddle-tar-sin-tredje-telialigaen-tittel/516219"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-riddle-bg border-2 border-riddle-border rounded-xl overflow-hidden card-hover-glow shadow-riddle-md hover:scale-[1.02] transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-riddle-bg-alt">
                <Image
                  src="https://i.bo3.no/image/351280/DSC04515.jpg"
                  alt="Riddle tar Telialigaen-tittel"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-riddle-bg via-transparent to-transparent"></div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-riddle-primary uppercase tracking-wider">{t.media.articles.teliaVictory.source}</span>
                  <span className="text-xs text-riddle-text-muted">{t.media.articles.teliaVictory.date}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors line-clamp-2">
                  {t.media.articles.teliaVictory.title}
                </h3>
                <p className="text-sm text-riddle-text-muted leading-relaxed mb-4 line-clamp-3">
                  {t.media.articles.teliaVictory.excerpt}
                </p>
                <div className="flex items-center gap-2 text-riddle-primary font-semibold text-sm group-hover:gap-3 transition-all">
                  <span>{t.media.articles.teliaVictory.readMore}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </a>

            {/* Article 3 - Danish Team Signing */}
            <a
              href="https://www.gamer.no/artikler/riddle-signerer-dansk-topplag-til-nlc/492618"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-riddle-bg border-2 border-riddle-border rounded-xl overflow-hidden card-hover-glow shadow-riddle-md hover:scale-[1.02] transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-riddle-bg-alt">
                <Image
                  src="https://i.bo3.no/image/105559/42188589935_8202694ca9_k.jpg"
                  alt="Riddle signerer dansk topplag"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-riddle-bg via-transparent to-transparent"></div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-riddle-primary uppercase tracking-wider">{t.media.articles.danishTeam.source}</span>
                  <span className="text-xs text-riddle-text-muted">{t.media.articles.danishTeam.date}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors line-clamp-2">
                  {t.media.articles.danishTeam.title}
                </h3>
                <p className="text-sm text-riddle-text-muted leading-relaxed mb-4 line-clamp-3">
                  {t.media.articles.danishTeam.excerpt}
                </p>
                <div className="flex items-center gap-2 text-riddle-primary font-semibold text-sm group-hover:gap-3 transition-all">
                  <span>{t.media.articles.danishTeam.readMore}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </a>

            {/* Article 4 - NLC Withdrawal */}
            <a
              href="https://esports-news.co.uk/2023/04/19/riddle-esports-withdraw-from-nlc"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-riddle-bg border-2 border-riddle-border rounded-xl overflow-hidden card-hover-glow shadow-riddle-md hover:scale-[1.02] transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-riddle-bg-alt">
                <Image
                  src="https://i.bo3.no/image/349266/46072386_1192827144206911_7478199951156051968_n.jpg"
                  alt="Riddle Esports NLC withdrawal"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-riddle-bg via-transparent to-transparent"></div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-riddle-primary uppercase tracking-wider">{t.media.articles.nlcWithdrawal.source}</span>
                  <span className="text-xs text-riddle-text-muted">{t.media.articles.nlcWithdrawal.date}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-riddle-text group-hover:text-riddle-primary transition-colors line-clamp-2">
                  {t.media.articles.nlcWithdrawal.title}
                </h3>
                <p className="text-sm text-riddle-text-muted leading-relaxed mb-4 line-clamp-3">
                  {t.media.articles.nlcWithdrawal.excerpt}
                </p>
                <div className="flex items-center gap-2 text-riddle-primary font-semibold text-sm group-hover:gap-3 transition-all">
                  <span>{t.media.articles.nlcWithdrawal.readMore}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Team History Section */}
      <section className="border-b-2 border-riddle-border bg-riddle-bg-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 sm:mb-16 text-riddle-text tracking-tight">
            {t.teamHistory.title}
          </h2>

          <div className="space-y-8 sm:space-y-10">
            {/* Team Era 1 - Early Years */}
            <div className="bg-riddle-bg border-2 border-riddle-border rounded-xl p-6 sm:p-8 card-hover-glow shadow-riddle-md group">
              <div className="flex items-start justify-between mb-4 flex-wrap gap-3 sm:gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-riddle-text">
                    {t.teamHistory.earlyYears.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.teamHistory.earlyYears.period}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-riddle-primary mb-1">
                    {t.common.topAchievement}
                  </div>
                  <div className="text-lg font-bold text-riddle-text">
                    {t.teamHistory.earlyYears.topAchievement}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-riddle-primary mb-2">{t.common.keyPlayers}</h4>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.teamHistory.earlyYears.keyPlayers}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-riddle-primary mb-2 text-sm sm:text-base">{t.teamHistory.earlyYears.notableResults.title}</h4>
                  <ul className="list-disc list-inside text-riddle-text-muted space-y-1 text-sm sm:text-base">
                    {t.teamHistory.earlyYears.notableResults.items.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Team Era 2 - European Expansion */}
            <div className="bg-riddle-bg border-2 border-riddle-border rounded-xl p-6 sm:p-8 card-hover-glow shadow-riddle-md group">
              <div className="flex items-start justify-between mb-4 flex-wrap gap-3 sm:gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.teamHistory.europeanExpansion.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.teamHistory.europeanExpansion.period}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-riddle-primary mb-1">
                    {t.common.topAchievement}
                  </div>
                  <div className="text-lg font-bold text-riddle-text">
                    {t.teamHistory.europeanExpansion.topAchievement}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-riddle-primary mb-2">{t.common.keyPlayers}</h4>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.teamHistory.europeanExpansion.keyPlayers}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-riddle-primary mb-2 text-sm sm:text-base">{t.teamHistory.europeanExpansion.notableResults.title}</h4>
                  <ul className="list-disc list-inside text-riddle-text-muted space-y-1 text-sm sm:text-base">
                    {t.teamHistory.europeanExpansion.notableResults.items.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Team Era 3 - Championship Era */}
            <div className="bg-riddle-bg border-2 border-riddle-border rounded-xl p-6 sm:p-8 card-hover-glow shadow-riddle-md group">
              <div className="flex items-start justify-between mb-4 flex-wrap gap-3 sm:gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.teamHistory.championshipEra.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.teamHistory.championshipEra.period}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-riddle-primary mb-1">
                    {t.common.lastStatus}
                  </div>
                  <div className="text-lg font-bold text-riddle-text">
                    {t.teamHistory.championshipEra.lastStatus}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-riddle-primary mb-2">{t.teamHistory.championshipEra.period.split(' - ')[0]}</h4>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.teamHistory.championshipEra.lastRoster}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-riddle-primary mb-2 text-sm sm:text-base">{t.teamHistory.championshipEra.lastResults.title}</h4>
                  <ul className="list-disc list-inside text-riddle-text-muted space-y-1 text-sm sm:text-base">
                    {t.teamHistory.championshipEra.lastResults.items.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Multi-Game Division */}
            <div className="bg-riddle-bg border-2 border-riddle-border rounded-xl p-6 sm:p-8 card-hover-glow shadow-riddle-md group">
              <div className="flex items-start justify-between mb-4 flex-wrap gap-3 sm:gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-riddle-text group-hover:text-riddle-primary transition-colors">
                    {t.teamHistory.multiGame.title}
                  </h3>
                  <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                    {t.teamHistory.multiGame.period}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-riddle-primary mb-1">
                    {t.common.portfolio}
                  </div>
                  <div className="text-lg font-bold text-riddle-text">
                    {t.teamHistory.multiGame.portfolio}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-riddle-primary mb-2 text-sm sm:text-base">{t.teamHistory.multiGame.gamesTitle}</h4>
                  <ul className="list-disc list-inside text-riddle-text-muted space-y-2 text-sm sm:text-base">
                    {t.teamHistory.multiGame.games.map((game, index) => (
                      <li key={index}><strong>{game.name}</strong> - {game.description}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-riddle-bg border-t-2 border-riddle-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20">
          <div className="space-y-6 sm:space-y-8">
            <div className="border-l-4 border-riddle-primary pl-5 sm:pl-8 group">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-riddle-text group-hover:text-riddle-primary transition-colors">
                {t.footer.aboutTitle}
              </h3>
              <p className="text-riddle-text-muted leading-relaxed text-base sm:text-lg">
                {t.footer.aboutParagraph1}
              </p>
              <p className="text-riddle-text-muted leading-relaxed text-lg mt-4">
                {t.footer.aboutParagraph2}
              </p>
              <p className="text-riddle-text-muted leading-relaxed text-lg mt-4">
                <strong className="text-riddle-primary font-bold">{t.footer.sponsors}</strong> {t.footer.sponsorsList}
              </p>
            </div>

            <div className="pt-8 border-t-2 border-riddle-border">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="text-riddle-text-muted">
                  <p className="font-bold text-riddle-primary text-lg mb-2">{t.footer.companyInfo}</p>
                  <p className="text-base mb-3">{t.footer.founderInfo}</p>
                  <p className="text-base mb-3">{t.footer.officialDoc}</p>
                  <p className="text-sm italic">{t.footer.disclaimer}</p>
                </div>
                <div className="text-riddle-text-muted">
                  <p className="text-base">{t.footer.historicalSite} <a href="https://riddle.no" className="text-riddle-primary hover:text-riddle-primary-light transition-colors font-semibold hover:glow-green-sm">{t.footer.historicalSiteUrl}</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

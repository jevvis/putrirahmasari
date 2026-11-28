'use client'

import TypewriterTitle from './TypewriterTitle'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()

  const contactChannels = [
    {
      id: '01',
      label: t('contact.location'),
      value: t('contact.city'),
      href: '#',
      isLink: false,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ]

  return (
    <section id="contact" className="py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-4 font-semibold">{t('contact.label')}</p>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] mb-8 tracking-tight">
              <TypewriterTitle
                text={t('contact.title')}
                className="whitespace-pre-line"
              />
            </h2>
            <p className="text-lg md:text-xl font-bold mb-3 text-[var(--foreground)]">
              {t('contact.tagline')}
            </p>
            <p className="text-[var(--muted)] text-sm md:text-base leading-relaxed mb-10 max-w-lg">
              {t('contact.subtitle')}
            </p>

          </div>

          {/* Right side - Contact channels (4 balanced cards) */}
          <div className="space-y-4">
            {contactChannels.map((item) => {
              const CardContent = (
                <div className="relative p-4 sm:p-6 rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-center gap-3 sm:gap-5 hover:border-emerald-500/40 hover:shadow-lg hover:scale-[1.01] transition-all duration-200 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[var(--background)] border border-[var(--card-border)] flex items-center justify-center shrink-0 text-[var(--foreground)] group-hover:text-emerald-500 group-hover:border-emerald-500/30 transition-colors shadow-sm">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0 pr-3 sm:pr-8">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--muted)] mb-1 font-semibold">
                      {item.label}
                    </p>
                    <p className="text-[13px] sm:text-base font-bold text-[var(--foreground)] leading-snug [overflow-wrap:anywhere] group-hover:text-emerald-500 transition-colors">
                      {item.value}
                    </p>
                  </div>

                  {item.isLink && (
                    <div className="text-[var(--muted)] group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17l9.2-9.2M17 17V8H8" />
                      </svg>
                    </div>
                  )}

                  <span className="absolute top-3.5 right-4 text-xs font-mono font-bold text-emerald-500/80">
                    {item.id}
                  </span>
                </div>
              )

              return item.isLink ? (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="block focus:outline-none"
                >
                  {CardContent}
                </a>
              ) : (
                <div key={item.id}>
                  {CardContent}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

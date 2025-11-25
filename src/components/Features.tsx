'use client'

import { useI18n } from '@/lib/i18n'

export default function Features() {
  const { t } = useI18n()

  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      titleKey: 'features.photo.title',
      descKey: 'features.photo.desc'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      titleKey: 'features.notes.title',
      descKey: 'features.notes.desc'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      titleKey: 'features.search.title',
      descKey: 'features.search.desc'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      titleKey: 'features.cloud.title',
      descKey: 'features.cloud.desc'
    }
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-rose-500 mb-3">{t('features.label')}</p>
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-4">
            {t('features.title')}
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl border border-stone-100 hover:border-stone-200 hover:shadow-sm transition-all"
            >
              <div className="w-12 h-12 bg-stone-50 rounded-xl flex items-center justify-center text-stone-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="font-medium text-stone-900 mb-2">
                {t(feature.titleKey)}
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">
                {t(feature.descKey)}
              </p>
            </div>
          ))}
        </div>

        {/* Simple Before/After */}
        <div className="mt-24">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <div className="p-8 bg-stone-50 rounded-2xl">
              <p className="text-sm font-medium text-stone-400 mb-4">{t('features.without')}</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-stone-500">
                  <svg className="w-5 h-5 text-stone-300 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>{t('features.without1')}</span>
                </li>
                <li className="flex items-start gap-3 text-stone-500">
                  <svg className="w-5 h-5 text-stone-300 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>{t('features.without2')}</span>
                </li>
                <li className="flex items-start gap-3 text-stone-500">
                  <svg className="w-5 h-5 text-stone-300 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>{t('features.without3')}</span>
                </li>
                <li className="flex items-start gap-3 text-stone-500">
                  <svg className="w-5 h-5 text-stone-300 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>{t('features.without4')}</span>
                </li>
              </ul>
            </div>

            {/* After */}
            <div className="p-8 bg-stone-900 rounded-2xl text-white">
              <p className="text-sm font-medium text-stone-400 mb-4">{t('features.with')}</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-stone-300">
                  <svg className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{t('features.with1')}</span>
                </li>
                <li className="flex items-start gap-3 text-stone-300">
                  <svg className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{t('features.with2')}</span>
                </li>
                <li className="flex items-start gap-3 text-stone-300">
                  <svg className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{t('features.with3')}</span>
                </li>
                <li className="flex items-start gap-3 text-stone-300">
                  <svg className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{t('features.with4')}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

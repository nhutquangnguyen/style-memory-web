'use client'

import { useI18n } from '@/lib/i18n'

export default function Pricing() {
  const { t } = useI18n()

  const storageTiers = [
    { size: '5GB', price: '29,000', clients: '~4,000' },
    { size: '20GB', price: '79,000', clients: '~16,000' },
    { size: '50GB', price: '149,000', clients: '~40,000' },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-rose-500 mb-3">{t('pricing.label')}</p>
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-4">
            {t('pricing.title')}
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Main Pricing Card */}
        <div className="max-w-3xl mx-auto">
          {/* Free Tier */}
          <div className="bg-stone-900 text-white rounded-2xl p-8 md:p-10 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="inline-flex items-center px-3 py-1 bg-rose-500/20 text-rose-300 rounded-full text-sm mb-4">
                  {t('pricing.free')}
                </div>
                <h3 className="text-2xl font-medium mb-2">{t('pricing.planName')}</h3>
                <p className="text-stone-400">
                  {t('pricing.planDesc')}
                </p>
              </div>
              <div className="text-center md:text-right">
                <div className="text-4xl font-light mb-1">{t('pricing.price')}</div>
                <div className="text-stone-400">{t('pricing.priceNote')}</div>
              </div>
            </div>

            <div className="h-px bg-stone-800 my-8" />

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-stone-400 mb-4">{t('pricing.includes')}</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-stone-300">
                    <svg className="w-5 h-5 text-rose-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{t('pricing.storage')}</span>
                  </li>
                  <li className="flex items-center gap-3 text-stone-300">
                    <svg className="w-5 h-5 text-rose-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{t('pricing.multiAngle')}</span>
                  </li>
                  <li className="flex items-center gap-3 text-stone-300">
                    <svg className="w-5 h-5 text-rose-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{t('pricing.clientMgmt')}</span>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-sm text-stone-400 mb-4">&nbsp;</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-stone-300">
                    <svg className="w-5 h-5 text-rose-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{t('pricing.cloudBackup')}</span>
                  </li>
                  <li className="flex items-center gap-3 text-stone-300">
                    <svg className="w-5 h-5 text-rose-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{t('pricing.portfolio')}</span>
                  </li>
                  <li className="flex items-center gap-3 text-stone-300">
                    <svg className="w-5 h-5 text-rose-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{t('pricing.notesTracking')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Storage Upgrade */}
          <div className="bg-stone-50 rounded-2xl p-8">
            <h3 className="font-medium text-stone-900 mb-2">{t('pricing.moreStorage')}</h3>
            <p className="text-stone-500 text-sm mb-6">
              {t('pricing.moreStorageDesc')}
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {storageTiers.map((tier, index) => (
                <div
                  key={index}
                  className="bg-white p-5 rounded-xl border border-stone-200 text-center hover:border-stone-300 transition-colors"
                >
                  <div className="text-2xl font-medium text-stone-900 mb-1">{tier.size}</div>
                  <div className="text-rose-500 font-medium mb-2">{tier.price}đ</div>
                  <div className="text-xs text-stone-400">{tier.clients} {t('pricing.clients')}</div>
                </div>
              ))}
            </div>

            <p className="text-xs text-stone-400 text-center mt-6">
              {t('pricing.oneTime')}
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-2xl mx-auto">
          <h3 className="text-xl font-medium text-stone-900 text-center mb-10">
            {t('pricing.faq')}
          </h3>
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-stone-900 mb-2">
                {t('pricing.q1')}
              </h4>
              <p className="text-stone-500 text-sm">
                {t('pricing.a1')}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-stone-900 mb-2">
                {t('pricing.q2')}
              </h4>
              <p className="text-stone-500 text-sm">
                {t('pricing.a2')}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-stone-900 mb-2">
                {t('pricing.q3')}
              </h4>
              <p className="text-stone-500 text-sm">
                {t('pricing.a3')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

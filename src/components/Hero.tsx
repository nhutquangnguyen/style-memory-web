'use client'

import { useState } from 'react'
import { useI18n } from '@/lib/i18n'

export default function Hero() {
  const [email, setEmail] = useState('')
  const { t } = useI18n()

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Email submitted:', email)
  }

  return (
    <section className="relative min-h-[90vh] flex items-center bg-stone-900 text-white pt-16">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Copy */}
          <div className="space-y-8">
            {/* Beta Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full border border-white/20">
              <span className="w-2 h-2 bg-rose-400 rounded-full mr-2 animate-pulse" />
              <span className="text-sm text-stone-300">{t('hero.badge')}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
                {t('hero.title1')}
                <span className="block font-normal text-rose-300">{t('hero.title2')}</span>
              </h1>
              <p className="text-xl text-stone-300 font-light">
                {t('hero.subtitle')}
              </p>
            </div>

            {/* Description */}
            <p className="text-stone-400 leading-relaxed max-w-md">
              {t('hero.description')}
            </p>

            {/* Feature highlights */}
            <div className="flex flex-wrap gap-3">
              <div className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 text-sm text-stone-300">
                {t('hero.feature1')}
              </div>
              <div className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 text-sm text-stone-300">
                {t('hero.feature2')}
              </div>
              <div className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 text-sm text-stone-300">
                {t('hero.feature3')}
              </div>
            </div>

            {/* Email Form */}
            <form onSubmit={handleEmailSubmit} className="max-w-md">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('hero.emailPlaceholder')}
                  className="flex-1 px-5 py-3.5 bg-white text-stone-900 placeholder-stone-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-rose-500 text-white font-medium rounded-xl hover:bg-rose-600 transition-colors"
                >
                  {t('hero.startFree')}
                </button>
              </div>
              <p className="mt-3 text-xs text-stone-500">
                {t('hero.trust')}
              </p>
            </form>
          </div>

          {/* Right Column - App Preview */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Phone Frame */}
            <div className="relative w-64 h-[500px] bg-stone-800 rounded-[2.5rem] p-2 shadow-2xl">
              {/* Screen */}
              <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
                {/* Status Bar */}
                <div className="bg-stone-100 px-6 py-2 flex justify-between items-center text-xs text-stone-500">
                  <span>9:41</span>
                  <span>100%</span>
                </div>

                {/* App Header */}
                <div className="bg-white border-b border-stone-100 p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs font-semibold">SM</span>
                    </div>
                    <div>
                      <p className="font-medium text-stone-900 text-sm">StyleMemory</p>
                      <p className="text-xs text-stone-400">{t('hero.appClient')} Minh Anh</p>
                    </div>
                  </div>
                </div>

                {/* Story Highlights */}
                <div className="p-4 border-b border-stone-100">
                  <div className="flex gap-3">
                    {[t('cat.hair'), t('cat.nails'), t('cat.skincare')].map((label, i) => (
                      <div key={label} className="flex flex-col items-center gap-1">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          i === 0 ? 'bg-rose-100 border-2 border-rose-300' : 'bg-stone-100'
                        }`}>
                          <span className="text-xs text-stone-500">{i + 1}</span>
                        </div>
                        <span className="text-xs text-stone-500">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Photo Grid */}
                <div className="p-2">
                  <div className="grid grid-cols-3 gap-1">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="aspect-square bg-gradient-to-br from-stone-100 to-stone-200 rounded" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Notch */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-20 h-6 bg-stone-800 rounded-b-xl" />
            </div>

            {/* Floating Labels */}
            <div className="absolute -top-4 -right-4 bg-white text-stone-900 px-3 py-2 rounded-lg shadow-lg text-sm font-medium">
              {t('hero.realTimeSync')}
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white text-stone-900 px-3 py-2 rounded-lg shadow-lg text-sm font-medium">
              {t('hero.autoBackup')}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

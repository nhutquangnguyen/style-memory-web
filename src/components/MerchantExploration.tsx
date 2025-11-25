'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useI18n } from '@/lib/i18n'

export default function MerchantExploration() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const { t } = useI18n()

  const categories = [
    { id: 'hair', key: 'cat.hair' },
    { id: 'nails', key: 'cat.nails' },
    { id: 'skincare', key: 'cat.skincare' },
    { id: 'makeup', key: 'cat.makeup' },
    { id: 'spa', key: 'cat.spa' },
    { id: 'lashes', key: 'cat.lashes' },
  ]

  const featuredSalons = [
    {
      id: 1,
      name: "Bella Hair Studio",
      slug: "bella-hair-studio",
      rating: 4.9,
      reviews: 127,
      location: "Hồ Chí Minh",
      categories: ['hair'],
      specialties: ["Balayage", "Korean Perm"],
      priceRange: "$$",
      description: "Luxury hair salon specializing in modern cuts and premium coloring"
    },
    {
      id: 2,
      name: "Glow Skin Clinic",
      slug: "glow-skin-clinic",
      rating: 4.9,
      reviews: 312,
      location: "Hồ Chí Minh",
      categories: ['skincare'],
      specialties: ["Facial Treatment", "Acne Care"],
      priceRange: "$$",
      description: "Professional skincare treatments for radiant, healthy skin"
    },
    {
      id: 3,
      name: "Luxe Nails & Spa",
      slug: "luxe-nails-spa",
      rating: 4.8,
      reviews: 234,
      location: "Hà Nội",
      categories: ['nails', 'spa'],
      specialties: ["Gel Art", "Mani-Pedi"],
      priceRange: "$$",
      description: "Creative nail designs and relaxing spa treatments"
    },
    {
      id: 4,
      name: "Beauty by Mai",
      slug: "beauty-by-mai",
      rating: 5.0,
      reviews: 189,
      location: "Đà Nẵng",
      categories: ['makeup', 'lashes'],
      specialties: ["Bridal Makeup", "Lash Extensions"],
      priceRange: "$$$",
      description: "Professional makeup artistry for every occasion"
    },
    {
      id: 5,
      name: "Zen Spa Retreat",
      slug: "zen-spa-retreat",
      rating: 4.9,
      reviews: 156,
      location: "Hồ Chí Minh",
      categories: ['spa'],
      specialties: ["Thai Massage", "Body Scrub"],
      priceRange: "$$$",
      description: "Escape to tranquility with our signature spa experiences"
    },
    {
      id: 6,
      name: "Lash & Brow Bar",
      slug: "lash-brow-bar",
      rating: 4.7,
      reviews: 98,
      location: "Hà Nội",
      categories: ['lashes'],
      specialties: ["Microblading", "Lash Lift"],
      priceRange: "$$",
      description: "Expert brow shaping and lash enhancement services"
    }
  ]

  const filteredSalons = selectedCategory
    ? featuredSalons.filter(salon => salon.categories.includes(selectedCategory))
    : featuredSalons

  return (
    <div className="bg-white pt-16">
      {/* Compact Hero */}
      <section className="pt-10 pb-6 px-6 border-b border-stone-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-light text-stone-900 tracking-tight">
                {t('home.title')}
              </h1>
              <p className="text-stone-500 text-sm mt-1">
                {t('home.subtitle')}
              </p>
            </div>

            {/* Compact Search */}
            <div className="flex-shrink-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('home.search')}
                  className="w-full md:w-64 pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-full text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-300 transition-colors"
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Quick Filters */}
      <section className="py-4 px-6 bg-stone-50 sticky top-16 z-30">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === null
                  ? 'bg-stone-900 text-white'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {t('cat.all')}
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-stone-900 text-white'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {t(category.key)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Salon Grid */}
      <section className="py-8 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Results info */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-stone-500">
              {filteredSalons.length} {filteredSalons.length === 1 ? t('home.salon') : t('home.salons')}
              {selectedCategory && ` ${t('home.in')} ${t(categories.find(c => c.id === selectedCategory)?.key || '')}`}
            </p>
          </div>

          {filteredSalons.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSalons.map((salon) => (
                <Link
                  key={salon.id}
                  href={`/store/${salon.slug}`}
                  className="group bg-white rounded-2xl border border-stone-200 hover:border-stone-300 hover:shadow-md transition-all duration-200 overflow-hidden"
                >
                  {/* Salon Image */}
                  <div className="relative h-44 bg-gradient-to-br from-stone-100 to-stone-200">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-10 h-10 text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-stone-700">
                      <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {salon.rating}
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-stone-600">
                      {salon.priceRange}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-medium text-stone-900 mb-1 group-hover:text-stone-700 transition-colors">
                      {salon.name}
                    </h3>

                    <div className="flex items-center text-sm text-stone-500 mb-2">
                      <svg className="w-3.5 h-3.5 mr-1 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {salon.location}
                      <span className="mx-1.5 text-stone-300">•</span>
                      <span className="text-stone-400">{salon.reviews} {t('home.reviews')}</span>
                    </div>

                    <p className="text-stone-500 text-sm mb-3 line-clamp-2">{salon.description}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {salon.specialties.slice(0, 2).map((specialty, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-stone-100 text-stone-500 text-xs rounded-full">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-stone-500 mb-4">{t('home.noSalons')}</p>
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-sm text-stone-900 underline hover:no-underline"
              >
                {t('home.viewAll')}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA for Business */}
      <section className="py-12 bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-xl font-medium mb-1">{t('cta.title')}</h2>
              <p className="text-stone-400 text-sm">
                {t('cta.subtitle')}
              </p>
            </div>
            <Link
              href="/business"
              className="inline-block bg-white text-stone-900 px-6 py-2.5 rounded-full text-sm font-medium hover:bg-stone-100 transition-colors text-center"
            >
              {t('cta.button')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

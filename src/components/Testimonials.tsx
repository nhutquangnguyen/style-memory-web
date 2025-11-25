'use client'

import { useI18n } from '@/lib/i18n'

export default function Testimonials() {
  const { t } = useI18n()

  const testimonials = [
    {
      quoteKey: 'testimonials.quote1',
      author: "Linh",
      roleKey: 'testimonials.role1',
      location: "Hồ Chí Minh"
    },
    {
      quoteKey: 'testimonials.quote2',
      author: "Minh",
      roleKey: 'testimonials.role2',
      location: "Hà Nội"
    },
    {
      quoteKey: 'testimonials.quote3',
      author: "Hương",
      roleKey: 'testimonials.role3',
      location: "Đà Nẵng"
    }
  ]

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-rose-500 mb-3">{t('testimonials.label')}</p>
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-stone-500">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl border border-stone-100"
            >
              {/* Quote */}
              <blockquote className="text-stone-600 leading-relaxed mb-6">
                "{t(testimonial.quoteKey)}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center">
                  <span className="text-stone-500 font-medium text-sm">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-stone-900">{testimonial.author}</p>
                  <p className="text-sm text-stone-400">{t(testimonial.roleKey)} • {testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useI18n } from '@/lib/i18n'

const languages = [
  { code: 'en' as const, label: 'EN', name: 'English' },
  { code: 'vi' as const, label: 'VI', name: 'Tiếng Việt' },
]

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLangOpen, setIsLangOpen] = useState(false)
  const { lang, setLang, t } = useI18n()
  const langRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLanguageChange = (langCode: 'en' | 'vi') => {
    setLang(langCode)
    setIsLangOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-stone-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl italic font-medium text-stone-900 tracking-wider font-[family-name:var(--font-playfair)]">
            StyleMem
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Dropdown */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-stone-600 hover:text-stone-900 transition-colors text-sm rounded-lg hover:bg-stone-50"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span>{languages.find(l => l.code === lang)?.label}</span>
                <svg className={`w-3 h-3 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl border border-stone-200 shadow-lg py-1 z-50">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageChange(language.code)}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-stone-50 transition-colors flex items-center justify-between ${
                        lang === language.code ? 'text-stone-900 font-medium' : 'text-stone-600'
                      }`}
                    >
                      <span>{language.name}</span>
                      {lang === language.code && (
                        <svg className="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/login"
              className="text-stone-600 hover:text-stone-900 transition-colors text-sm"
            >
              {t('nav.signIn')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-stone-600 hover:text-stone-900 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-100">
            <div className="flex flex-col gap-1">
              {/* Mobile Language Selector */}
              <div className="px-4 py-3">
                <p className="text-xs text-stone-400 mb-2">{t('nav.language')}</p>
                <div className="flex gap-2">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => setLang(language.code)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        lang === language.code
                          ? 'bg-stone-900 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {language.name}
                    </button>
                  ))}
                </div>
              </div>

              <Link
                href="/login"
                className="px-4 py-3 text-stone-600 hover:text-stone-900 hover:bg-stone-50 rounded-lg transition-colors text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.signIn')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

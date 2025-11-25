import Link from 'next/link'

export default function ModernFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-stone-50 border-t border-stone-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <Link href="/" className="text-xl font-semibold text-stone-900 tracking-tight">
                StyleMem
              </Link>
              <p className="mt-3 text-stone-500 text-sm leading-relaxed max-w-sm">
                Connect with talented stylists and discover your next look.
                <br />
                <span className="text-stone-400">
                  Kết nối với những stylist tài năng và khám phá phong cách mới.
                </span>
              </p>
              <div className="flex gap-3 mt-4">
                <a
                  href="#"
                  className="w-9 h-9 bg-stone-100 rounded-full flex items-center justify-center hover:bg-stone-200 transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 text-stone-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 bg-stone-100 rounded-full flex items-center justify-center hover:bg-stone-200 transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 text-stone-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Platform Links */}
            <div>
              <h3 className="text-sm font-medium text-stone-900 mb-3">Platform</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-sm text-stone-500 hover:text-stone-700 transition-colors">
                    Explore Salons
                  </Link>
                </li>
                <li>
                  <Link href="/business" className="text-sm text-stone-500 hover:text-stone-700 transition-colors">
                    For Business
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="text-sm text-stone-500 hover:text-stone-700 transition-colors">
                    Sign Up
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h3 className="text-sm font-medium text-stone-900 mb-3">Support</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/privacy" className="text-sm text-stone-500 hover:text-stone-700 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <a href="mailto:hello@stylemem.com" className="text-sm text-stone-500 hover:text-stone-700 transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-4 border-t border-stone-100">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <p className="text-xs text-stone-400">
              © {currentYear} StyleMem. All rights reserved.
            </p>
            <p className="text-xs text-stone-400">
              Made in Vietnam
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

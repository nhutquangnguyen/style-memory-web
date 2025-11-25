'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'vi'

interface I18nContextType {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.signIn': 'Sign In',
    'nav.language': 'Language',

    // Home Page - Hero
    'home.title': 'Discover Beauty Near You',
    'home.subtitle': 'Hair, nails, skincare, spa & more',
    'home.search': 'Search beauty services...',
    'home.salons': 'salons',
    'home.salon': 'salon',
    'home.in': 'in',
    'home.reviews': 'reviews',
    'home.noSalons': 'No salons found in this category yet',
    'home.viewAll': 'View all salons',

    // Categories
    'cat.all': 'All',
    'cat.hair': 'Hair',
    'cat.nails': 'Nails',
    'cat.skincare': 'Skincare',
    'cat.makeup': 'Makeup',
    'cat.spa': 'Spa',
    'cat.lashes': 'Lashes & Brows',

    // CTA Section
    'cta.title': 'Own a Beauty Business?',
    'cta.subtitle': 'Showcase your work and grow your clientele on StyleMem',
    'cta.button': 'Get Started Free',

    // Footer
    'footer.tagline': 'Professional portfolios for beauty experts',
    'footer.product': 'Product',
    'footer.features': 'Features',
    'footer.pricing': 'Pricing',
    'footer.business': 'For Business',
    'footer.company': 'Company',
    'footer.about': 'About',
    'footer.contact': 'Contact',
    'footer.legal': 'Legal',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.rights': 'All rights reserved.',

    // Business Page - Hero
    'hero.badge': 'Early Access - Join the first beauty pros',
    'hero.title1': 'Your Portfolio,',
    'hero.title2': 'Elevated',
    'hero.subtitle': 'Professional portfolio for beauty experts in Vietnam',
    'hero.description': 'Capture every transformation with professional photos. Never forget a client\'s preferences. Cloud backup keeps your work safe forever.',
    'hero.feature1': 'Multi-angle capture',
    'hero.feature2': 'Cloud backup',
    'hero.feature3': 'Instant search',
    'hero.emailPlaceholder': 'your@email.com',
    'hero.startFree': 'Start Free',
    'hero.trust': 'Free forever • No credit card • 2 min setup',
    'hero.appClient': 'Client:',
    'hero.realTimeSync': 'Real-time Sync',
    'hero.autoBackup': 'Auto Backup',

    // Business Page - Features
    'features.label': 'Features',
    'features.title': 'Everything you need',
    'features.subtitle': 'Simple tools designed for beauty professionals. No complexity, just what works.',
    'features.photo.title': 'Professional Photos',
    'features.photo.desc': 'Guided multi-angle capture system for consistent, salon-quality documentation.',
    'features.notes.title': 'Client Notes',
    'features.notes.desc': 'Save products used, techniques, preferences for each client visit.',
    'features.search.title': 'Instant Search',
    'features.search.desc': 'Find any client by name or phone. See their full history instantly.',
    'features.cloud.title': 'Cloud Backup',
    'features.cloud.desc': 'Your work is automatically backed up. Never lose photos when switching phones.',
    'features.without': 'Without StyleMem',
    'features.with': 'With StyleMem',
    'features.without1': 'Photos scattered in camera roll',
    'features.without2': 'Forget client preferences',
    'features.without3': 'Lose photos when changing phones',
    'features.without4': 'No professional portfolio',
    'features.with1': 'Organized portfolio by client',
    'features.with2': 'Every detail remembered',
    'features.with3': 'Safe forever in the cloud',
    'features.with4': 'Attract new clients with your work',

    // Business Page - Testimonials
    'testimonials.label': 'Testimonials',
    'testimonials.title': 'From beauty pros like you',
    'testimonials.subtitle': 'Hear from our early users',
    'testimonials.quote1': 'The multi-angle photo system makes my work look so professional. Clients see my portfolio and trust me immediately.',
    'testimonials.quote2': 'I used to lose all my photos when changing phones. Now everything is backed up automatically. Peace of mind.',
    'testimonials.quote3': 'Finding a client\'s history is instant now. They\'re always impressed that I remember their preferences.',
    'testimonials.role1': 'Hair Stylist',
    'testimonials.role2': 'Nail Artist',
    'testimonials.role3': 'Skincare Specialist',

    // Business Page - Pricing
    'pricing.label': 'Pricing',
    'pricing.title': 'Free forever, pay for storage',
    'pricing.subtitle': 'Start with 1GB free. Only pay when you need more space.',
    'pricing.free': 'Free Forever',
    'pricing.planName': 'StyleMem Free',
    'pricing.planDesc': 'Everything you need to get started',
    'pricing.price': '0đ',
    'pricing.priceNote': 'forever',
    'pricing.includes': 'Includes:',
    'pricing.storage': '1GB free storage (~800 sessions)',
    'pricing.multiAngle': 'Multi-angle photo capture',
    'pricing.clientMgmt': 'Client management & search',
    'pricing.cloudBackup': 'Cloud backup',
    'pricing.portfolio': 'Public portfolio page',
    'pricing.notesTracking': 'Notes & product tracking',
    'pricing.moreStorage': 'Need more storage?',
    'pricing.moreStorageDesc': 'Add storage when you run out. No subscription required.',
    'pricing.oneTime': 'One-time payment. Storage never expires.',
    'pricing.clients': 'clients',
    'pricing.faq': 'Common questions',
    'pricing.q1': 'Is it really free?',
    'pricing.a1': 'Yes. 1GB storage is free forever. That\'s enough for about 800 client sessions. You only pay if you need more space.',
    'pricing.q2': 'What happens when I run out of storage?',
    'pricing.a2': 'You can still view all your existing data. To add new photos, simply purchase more storage. Your old data is never deleted.',
    'pricing.q3': 'Is my data safe?',
    'pricing.a3': 'All data is encrypted and backed up daily. You can export your data anytime. We never share your client information.',

    // Business Page - CTA
    'ctaPage.badge': 'Now in beta',
    'ctaPage.title': 'Start building your portfolio',
    'ctaPage.subtitle': 'Join beauty professionals across Vietnam using StyleMem',
    'ctaPage.thanks': 'Thank you! We\'ll be in touch soon.',
    'ctaPage.trust1': 'Free forever',
    'ctaPage.trust2': 'No credit card',
    'ctaPage.trust3': '2 min setup',
    'ctaPage.comingSoon': 'Coming soon to',
    'ctaPage.appStore': 'App Store',
    'ctaPage.playStore': 'Google Play',
  },
  vi: {
    // Navigation
    'nav.signIn': 'Đăng nhập',
    'nav.language': 'Ngôn ngữ',

    // Home Page - Hero
    'home.title': 'Khám Phá Dịch Vụ Làm Đẹp',
    'home.subtitle': 'Tóc, nail, chăm sóc da, spa & hơn thế',
    'home.search': 'Tìm dịch vụ làm đẹp...',
    'home.salons': 'cửa hàng',
    'home.salon': 'cửa hàng',
    'home.in': 'trong',
    'home.reviews': 'đánh giá',
    'home.noSalons': 'Chưa có cửa hàng nào trong danh mục này',
    'home.viewAll': 'Xem tất cả',

    // Categories
    'cat.all': 'Tất cả',
    'cat.hair': 'Tóc',
    'cat.nails': 'Nail',
    'cat.skincare': 'Chăm sóc da',
    'cat.makeup': 'Trang điểm',
    'cat.spa': 'Spa',
    'cat.lashes': 'Mi & Lông mày',

    // CTA Section
    'cta.title': 'Bạn có cửa hàng làm đẹp?',
    'cta.subtitle': 'Giới thiệu tác phẩm và phát triển khách hàng trên StyleMem',
    'cta.button': 'Bắt đầu miễn phí',

    // Footer
    'footer.tagline': 'Portfolio chuyên nghiệp cho chuyên gia làm đẹp',
    'footer.product': 'Sản phẩm',
    'footer.features': 'Tính năng',
    'footer.pricing': 'Bảng giá',
    'footer.business': 'Dành cho doanh nghiệp',
    'footer.company': 'Công ty',
    'footer.about': 'Giới thiệu',
    'footer.contact': 'Liên hệ',
    'footer.legal': 'Pháp lý',
    'footer.privacy': 'Bảo mật',
    'footer.terms': 'Điều khoản',
    'footer.rights': 'Đã đăng ký bản quyền.',

    // Business Page - Hero
    'hero.badge': 'Truy cập sớm - Tham gia cùng chuyên gia làm đẹp đầu tiên',
    'hero.title1': 'Portfolio Của Bạn,',
    'hero.title2': 'Nâng Tầm',
    'hero.subtitle': 'Portfolio chuyên nghiệp cho chuyên gia làm đẹp Việt Nam',
    'hero.description': 'Ghi lại mọi tác phẩm với ảnh chuyên nghiệp. Không bao giờ quên sở thích khách hàng. Sao lưu đám mây giữ an toàn công việc của bạn mãi mãi.',
    'hero.feature1': 'Chụp đa góc',
    'hero.feature2': 'Sao lưu cloud',
    'hero.feature3': 'Tìm kiếm nhanh',
    'hero.emailPlaceholder': 'email@cuaban.com',
    'hero.startFree': 'Bắt đầu miễn phí',
    'hero.trust': 'Miễn phí mãi mãi • Không cần thẻ • Cài đặt 2 phút',
    'hero.appClient': 'Khách hàng:',
    'hero.realTimeSync': 'Đồng bộ thời gian thực',
    'hero.autoBackup': 'Tự động sao lưu',

    // Business Page - Features
    'features.label': 'Tính năng',
    'features.title': 'Mọi thứ bạn cần',
    'features.subtitle': 'Công cụ đơn giản cho chuyên gia làm đẹp. Không phức tạp, chỉ có hiệu quả.',
    'features.photo.title': 'Ảnh Chuyên Nghiệp',
    'features.photo.desc': 'Hệ thống hướng dẫn chụp đa góc để có ảnh chất lượng như salon cao cấp.',
    'features.notes.title': 'Ghi Chú Khách Hàng',
    'features.notes.desc': 'Lưu sản phẩm, kỹ thuật, sở thích cho mỗi lần khách đến.',
    'features.search.title': 'Tìm Kiếm Nhanh',
    'features.search.desc': 'Tìm khách theo tên hoặc số điện thoại. Xem lịch sử ngay lập tức.',
    'features.cloud.title': 'Sao Lưu Cloud',
    'features.cloud.desc': 'Dữ liệu tự động sao lưu. Không bao giờ mất ảnh khi đổi điện thoại.',
    'features.without': 'Không có StyleMem',
    'features.with': 'Với StyleMem',
    'features.without1': 'Ảnh lộn xộn trong thư viện',
    'features.without2': 'Quên sở thích khách hàng',
    'features.without3': 'Mất ảnh khi đổi điện thoại',
    'features.without4': 'Không có portfolio chuyên nghiệp',
    'features.with1': 'Portfolio gọn gàng theo khách',
    'features.with2': 'Nhớ mọi chi tiết',
    'features.with3': 'An toàn mãi mãi trên cloud',
    'features.with4': 'Thu hút khách mới với tác phẩm',

    // Business Page - Testimonials
    'testimonials.label': 'Nhận xét',
    'testimonials.title': 'Từ chuyên gia làm đẹp như bạn',
    'testimonials.subtitle': 'Lắng nghe từ người dùng đầu tiên',
    'testimonials.quote1': 'Hệ thống chụp đa góc làm tác phẩm của tôi trông rất chuyên nghiệp. Khách nhìn portfolio là tin tưởng ngay.',
    'testimonials.quote2': 'Trước đây tôi hay mất ảnh khi đổi điện thoại. Giờ mọi thứ được sao lưu tự động. An tâm hoàn toàn.',
    'testimonials.quote3': 'Giờ tìm lịch sử khách hàng nhanh lắm. Họ ấn tượng vì tôi nhớ hết sở thích của họ.',
    'testimonials.role1': 'Thợ làm tóc',
    'testimonials.role2': 'Nghệ nhân Nail',
    'testimonials.role3': 'Chuyên gia chăm sóc da',

    // Business Page - Pricing
    'pricing.label': 'Bảng giá',
    'pricing.title': 'Miễn phí mãi mãi, chỉ trả tiền lưu trữ',
    'pricing.subtitle': 'Bắt đầu với 1GB miễn phí. Chỉ trả tiền khi cần thêm dung lượng.',
    'pricing.free': 'Miễn phí mãi mãi',
    'pricing.planName': 'StyleMem Miễn phí',
    'pricing.planDesc': 'Mọi thứ bạn cần để bắt đầu',
    'pricing.price': '0đ',
    'pricing.priceNote': 'mãi mãi',
    'pricing.includes': 'Bao gồm:',
    'pricing.storage': '1GB miễn phí (~800 lượt)',
    'pricing.multiAngle': 'Chụp ảnh đa góc',
    'pricing.clientMgmt': 'Quản lý & tìm kiếm khách',
    'pricing.cloudBackup': 'Sao lưu cloud',
    'pricing.portfolio': 'Trang portfolio công khai',
    'pricing.notesTracking': 'Ghi chú & theo dõi sản phẩm',
    'pricing.moreStorage': 'Cần thêm dung lượng?',
    'pricing.moreStorageDesc': 'Thêm dung lượng khi cần. Không cần đăng ký hàng tháng.',
    'pricing.oneTime': 'Thanh toán một lần. Dung lượng không hết hạn.',
    'pricing.clients': 'khách',
    'pricing.faq': 'Câu hỏi thường gặp',
    'pricing.q1': 'Có thực sự miễn phí không?',
    'pricing.a1': 'Có. 1GB miễn phí mãi mãi. Đủ cho khoảng 800 lượt khách. Chỉ trả tiền khi cần thêm dung lượng.',
    'pricing.q2': 'Khi hết dung lượng thì sao?',
    'pricing.a2': 'Bạn vẫn xem được dữ liệu cũ. Để thêm ảnh mới, chỉ cần mua thêm dung lượng. Dữ liệu cũ không bao giờ bị xóa.',
    'pricing.q3': 'Dữ liệu có an toàn không?',
    'pricing.a3': 'Tất cả dữ liệu được mã hóa và sao lưu hàng ngày. Bạn có thể xuất dữ liệu bất cứ lúc nào. Chúng tôi không chia sẻ thông tin khách hàng.',

    // Business Page - CTA
    'ctaPage.badge': 'Đang thử nghiệm',
    'ctaPage.title': 'Bắt đầu xây dựng portfolio',
    'ctaPage.subtitle': 'Tham gia cùng chuyên gia làm đẹp trên khắp Việt Nam',
    'ctaPage.thanks': 'Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm.',
    'ctaPage.trust1': 'Miễn phí mãi mãi',
    'ctaPage.trust2': 'Không cần thẻ',
    'ctaPage.trust3': 'Cài đặt 2 phút',
    'ctaPage.comingSoon': 'Sắp ra mắt trên',
    'ctaPage.appStore': 'App Store',
    'ctaPage.playStore': 'Google Play',
  },
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en')

  // Load language from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('lang') as Language
    if (saved && (saved === 'en' || saved === 'vi')) {
      setLang(saved)
    }
  }, [])

  // Save language to localStorage when it changes
  const handleSetLang = (newLang: Language) => {
    setLang(newLang)
    localStorage.setItem('lang', newLang)
  }

  const t = (key: string): string => {
    return translations[lang][key] || key
  }

  return (
    <I18nContext.Provider value={{ lang, setLang: handleSetLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}

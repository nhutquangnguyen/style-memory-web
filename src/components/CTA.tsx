'use client'

import { useState } from 'react'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    setIsSubmitted(true)
    console.log('Email submitted:', email)

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setEmail('')
    }, 3000)
  }

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-pink-600 via-rose-500 to-purple-700 text-white relative overflow-hidden">
      {/* Beauty Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white rounded-full mix-blend-overlay filter blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-pink-300 rounded-full mix-blend-overlay filter blur-xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-3/4 left-1/2 w-24 h-24 bg-purple-300 rounded-full mix-blend-overlay filter blur-xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Beauty Beta Badge */}
        <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-8 border border-white/30">
          <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 animate-pulse"></span>
          <span>💄 Giai đoạn beta - Tham gia cộng đồng stylists Việt Nam</span>
        </div>

        {/* Main CTA Headline */}
        <h2 className="text-4xl lg:text-6xl font-bold mb-6">
          Tham Gia Xây Dựng
          <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
            Sản Phẩm Cho Thợ Cắt Tóc Việt Nam
          </span>
        </h2>

        <p className="text-xl lg:text-2xl text-indigo-100 mb-12 max-w-4xl mx-auto">
          Hãy cùng chúng mình hoàn thiện StyleMemory dựa trên nhu cầu thật của thợ cắt tóc Việt Nam.
          <span className="block mt-2 font-semibold text-yellow-300">Góp ý của bạn sẽ trực tiếp định hướng sản phẩm.</span>
        </p>

        {/* Benefits Reminder */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="text-2xl mb-2">🛠️</div>
            <div className="font-semibold mb-1">Ảnh hưởng trực tiếp</div>
            <div className="text-sm text-indigo-200">Góp ý của bạn thành tính năng thật</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="text-2xl mb-2">🆓</div>
            <div className="font-semibold mb-1">Miễn phí giai đoạn beta</div>
            <div className="text-sm text-indigo-200">Dùng thử tất cả tính năng không giới hạn</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="text-2xl mb-2">🚀</div>
            <div className="font-semibold mb-1">Ưu đãi early adopter</div>
            <div className="text-sm text-indigo-200">Giá đặc biệt cho người dùng đầu tiên</div>
          </div>
        </div>

        {/* Email Capture Form */}
        <div className="max-w-md mx-auto mb-12">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email để nhận thông tin beta test"
                className="w-full px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 text-lg font-medium focus:outline-none focus:ring-4 focus:ring-yellow-300"
                required
              />
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-pink-400 via-rose-400 to-purple-500 text-white font-bold rounded-lg text-lg hover:from-pink-300 hover:to-purple-400 transform hover:scale-105 transition-all duration-200 shadow-xl border-2 border-white/30"
              >
                💅 Tham Gia Beta - Miễn Phí
              </button>
            </form>
          ) : (
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-4 rounded-lg font-semibold border-2 border-white/30 shadow-xl">
              ✨ Cảm ơn! Chúng mình sẽ liên hệ với thông tin beta test 💅
            </div>
          )}
        </div>

        {/* Trust Signals */}
        <div className="space-y-4 text-indigo-200">
          <p className="text-sm">
            ✨ <strong className="text-white">Không cần thẻ tín dụng</strong> •
            <strong className="text-white"> Không phí thiết lập</strong> •
            <strong className="text-white"> Hủy bất cứ lúc nào</strong>
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm opacity-75">
            <span>🔒 Dữ liệu được mã hóa an toàn</span>
            <span>📱 App di động thân thiện</span>
            <span>🇻🇳 Được tạo bởi team Việt Nam</span>
            <span>🚀 Đang trong giai đoạn beta</span>
          </div>
        </div>

        {/* Beta Features */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-300">Beta</div>
            <div className="text-sm text-pink-200">Giai Đoạn Thử Nghiệm</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-300">Đa Góc</div>
            <div className="text-sm text-pink-200">Hệ Thống Chụp Ảnh</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-300">100%</div>
            <div className="text-sm text-pink-200">Made in Vietnam</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-300">Miễn Phí</div>
            <div className="text-sm text-pink-200">Dùng Thử Beta</div>
          </div>
        </div>

        {/* Final Push */}
        <div className="mt-16 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">
            Cùng Xây Dựng Sản Phẩm Tốt Nhất Cho Thợ Cắt Tóc
          </h3>
          <p className="text-lg text-indigo-100 mb-8">
            Chúng mình tin rằng sản phẩm tốt nhất được tạo ra từ sự góp ý của người dùng thật.
            Tham gia beta để cùng định hướng StyleMemory theo nhu cầu của thợ cắt tóc Việt Nam.
          </p>

          {/* Beauty App Store Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl px-6 py-3 flex items-center space-x-3 hover:from-gray-700 hover:to-gray-800 transition-all cursor-pointer border border-white/20 shadow-lg">
              <div className="text-2xl">💅</div>
              <div className="text-left">
                <div className="text-xs text-gray-300">Sắp có trên</div>
                <div className="text-lg font-semibold">App Store</div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl px-6 py-3 flex items-center space-x-3 hover:from-gray-700 hover:to-gray-800 transition-all cursor-pointer border border-white/20 shadow-lg">
              <div className="text-2xl">✨</div>
              <div className="text-left">
                <div className="text-xs text-gray-300">Sắp có trên</div>
                <div className="text-lg font-semibold">Google Play</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
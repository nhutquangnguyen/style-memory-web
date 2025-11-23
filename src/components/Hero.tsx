'use client'

import { useState } from 'react'

export default function Hero() {
  const [email, setEmail] = useState('')

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle email submission
    console.log('Email submitted:', email)
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-950 text-white flex items-center">
      {/* Enhanced Background Pattern with Instagram-inspired aesthetics */}
      <div className="absolute inset-0">
        {/* Gradient mesh background */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 via-purple-500/10 to-indigo-500/5"></div>

        {/* Floating blurred elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-purple-400/20 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gradient-to-r from-purple-400/15 to-indigo-400/15 rounded-full mix-blend-overlay filter blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-rose-400/10 to-pink-400/10 rounded-full mix-blend-overlay filter blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Enhanced Copy with Instagram-inspired typography */}
          <div className="space-y-12">
            {/* Early Phase Badge - More prominent */}
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl">
              <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full mr-3 animate-pulse"></div>
              <span className="text-orange-200 font-medium">🚀 Giai đoạn sớm - Tham gia cùng những thợ cắt tóc đầu tiên!</span>
            </div>

            {/* Main Headline - Big, bold, capitalized (2024 trend) */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-none tracking-tight">
                <span className="block bg-gradient-to-r from-white via-pink-100 to-purple-100 bg-clip-text text-transparent drop-shadow-2xl">
                  SALON
                </span>
                <span className="block bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                  MEMORY
                </span>
              </h1>

              {/* Subtitle with modern styling */}
              <p className="text-2xl md:text-3xl font-bold text-transparent bg-gradient-to-r from-pink-200 to-purple-200 bg-clip-text">
                CHUYÊN NGHIỆP
              </p>
            </div>

            {/* Enhanced description */}
            <div className="space-y-4">
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light">
                Ghi nhớ mọi kiểu tóc khách hàng một cách
                <span className="font-semibold text-pink-200"> chuyên nghiệp</span>
              </p>

              {/* Feature highlights with modern cards */}
              <div className="flex flex-wrap gap-3 mt-6">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                  <span className="text-pink-200 font-medium">📸 Chụp đa góc</span>
                </div>
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                  <span className="text-purple-200 font-medium">☁️ Cloud backup</span>
                </div>
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                  <span className="text-indigo-200 font-medium">🔍 Tìm kiếm nhanh</span>
                </div>
              </div>
            </div>

            {/* Modern Email Capture Form - Instagram-inspired */}
            <div className="space-y-6 max-w-lg">
              <form onSubmit={handleEmailSubmit} className="relative">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-6 py-5 bg-white/95 backdrop-blur-sm border-0 rounded-2xl text-gray-900 placeholder-gray-500 text-lg font-medium focus:outline-none focus:ring-4 focus:ring-pink-300/50 focus:bg-white shadow-2xl transition-all duration-300"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold rounded-2xl text-lg hover:from-pink-400 hover:via-purple-400 hover:to-indigo-400 transform hover:scale-105 transition-all duration-300 shadow-2xl border-2 border-white/20"
                  >
                    <span className="flex items-center gap-2">
                      BẮT ĐẦU MIỄN PHÍ
                      <span className="text-xl">✨</span>
                    </span>
                  </button>
                </div>
              </form>

              {/* Trust Indicators with modern design */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                  <span className="text-green-300">✓</span>
                  <span className="text-white/90">Miễn phí mãi mãi</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                  <span className="text-blue-300">🚫</span>
                  <span className="text-white/90">Không cần thẻ tín dụng</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                  <span className="text-purple-300">⚡</span>
                  <span className="text-white/90">Thiết lập 2 phút</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Modern Instagram-inspired Phone Mockup */}
          <div className="relative flex justify-center">
            {/* Phone Frame */}
            <div className="relative w-72 h-[580px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] p-2 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-700">
              {/* Screen */}
              <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative border-4 border-gray-700">
                {/* Status Bar */}
                <div className="bg-black text-white p-2 px-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-medium">9:41</span>
                    <span className="text-green-400">📶 🔋</span>
                  </div>
                </div>

                {/* App Content */}
                <div className="bg-gradient-to-b from-white to-gray-50 h-full">
                  {/* Header */}
                  <div className="bg-white border-b border-gray-100 p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xs">SM</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-sm">StyleMemory</h3>
                        <p className="text-gray-500 text-xs">Minh Anh • VIP Client</p>
                      </div>
                      <div className="bg-pink-50 px-2 py-1 rounded-full">
                        <span className="text-xs text-pink-600 font-semibold">💅</span>
                      </div>
                    </div>
                  </div>

                  {/* Story Highlights */}
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex gap-4 overflow-x-auto">
                      <div className="flex flex-col items-center gap-2 min-w-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-pink-200 to-rose-300 rounded-full flex items-center justify-center border-2 border-pink-300">
                          <span className="text-sm">✨</span>
                        </div>
                        <span className="text-xs text-gray-600">Cuts</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 min-w-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-200 to-pink-300 rounded-full flex items-center justify-center border-2 border-purple-300">
                          <span className="text-sm">🎨</span>
                        </div>
                        <span className="text-xs text-gray-600">Color</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 min-w-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-rose-200 to-pink-300 rounded-full flex items-center justify-center border-2 border-rose-300">
                          <span className="text-sm">💫</span>
                        </div>
                        <span className="text-xs text-gray-600">Style</span>
                      </div>
                    </div>
                  </div>

                  {/* Instagram-style Grid */}
                  <div className="p-2">
                    <div className="grid grid-cols-3 gap-1">
                      {[1,2,3,4,5,6,7,8,9].map((i) => (
                        <div key={i} className="aspect-square bg-gradient-to-br from-pink-100 to-purple-100 rounded flex items-center justify-center">
                          <span className="text-lg opacity-50">
                            {i % 3 === 1 ? '✨' : i % 3 === 2 ? '💖' : '🌟'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Navigation */}
                  <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4">
                    <div className="flex justify-around">
                      <div className="text-pink-500">📷</div>
                      <div className="text-gray-400">🔍</div>
                      <div className="text-gray-400">📊</div>
                      <div className="text-gray-400">👤</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notch */}
              <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-12 h-4 bg-black rounded-full"></div>
            </div>

            {/* Modern Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-3 rounded-2xl text-sm font-bold animate-bounce shadow-2xl border-2 border-white/30 backdrop-blur-sm">
              <span className="flex items-center gap-2">
                ⚡ Real-time Sync
              </span>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-3 rounded-2xl text-sm font-bold animate-pulse shadow-2xl border-2 border-white/30 backdrop-blur-sm">
              <span className="flex items-center gap-2">
                ☁️ Auto Backup
              </span>
            </div>

            <div className="absolute top-20 -left-8 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-xl border-2 border-white/30 backdrop-blur-sm">
              <span className="flex items-center gap-1">
                ✨ AI Powered
              </span>
            </div>

            <div className="absolute bottom-32 -right-8 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-xl border-2 border-white/30 backdrop-blur-sm">
              <span className="flex items-center gap-1">
                🏆 Pro Features
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
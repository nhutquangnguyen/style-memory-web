export default function Features() {
  const features = [
    {
      icon: "💇‍♀️",
      title: "Chụp Ảnh Chuyên Nghiệp",
      description: "Hướng dẫn chụp nhiều góc như salon cao cấp để ghi lại mọi chi tiết kiểu tóc.",
      benefit: "Portfolio đẹp thu hút khách mới"
    },
    {
      icon: "💅",
      title: "Ghi Chú Styling & Sản Phẩm",
      description: "Lưu lại sản phẩm đã dùng, kỹ thuật cắt, màu nhuộm và sở thích riêng.",
      benefit: "Khách hàng cảm thấy được quan tâm"
    },
    {
      icon: "✨",
      title: "Tìm Kiếm Tức Thì",
      description: "Gõ tên hoặc số điện thoại để hiển thị ngay lịch sử và sở thích khách.",
      benefit: "Phục vụ nhanh và chuyên nghiệp"
    },
    {
      icon: "☁️",
      title: "Cloud Backup An Toàn",
      description: "Dữ liệu được sao lưu tự động, không lo mất ảnh khách hàng.",
      benefit: "An tâm tuyệt đối"
    }
  ]

  const stats = [
    { number: "💄 Beta", label: "Giai Đoạn Phát Triển" },
    { number: "✨ Miễn Phí", label: "Dùng Thử Beta" },
    { number: "💇‍♀️ Pro", label: "Chụp Chuyên Nghiệp" },
    { number: "🇻🇳 100%", label: "Made in Vietnam" }
  ]

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Stats Section - Product Features */}
        <div className="text-center mb-20">
          <h2 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-4">
            Sản Phẩm Mới - Được Thiết Kế Cho Thợ Cắt Tóc Việt Nam
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            💅 Salon Chuyên Nghiệp
            <span className="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Trong Tầm Tay</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            🌟 Biến mỗi khách hàng thành VIP với portfolio đẹp và dịch vụ cá nhân hóa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-pink-100"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {feature.description}
              </p>
              <div className="inline-flex items-center bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent font-semibold text-sm">
                <span>✨ {feature.benefit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* HERO Before/After Beauty Transformation */}
        <div className="mt-24 relative">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ⚡ Sự Khác Biệt Rõ Rệt
            </h2>
            <p className="text-xl text-gray-600">Từ salon thường đến salon chuyên nghiệp chỉ trong 1 bước</p>
          </div>

          {/* VS Badge */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold px-6 py-3 rounded-full shadow-2xl border-4 border-white text-lg">
              VS
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-stretch">

            {/* Before - Salon Struggles */}
            <div className="relative bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 rounded-3xl p-8 border-4 border-gray-300 shadow-2xl transform hover:scale-105 transition-all duration-300">
              {/* Sad Badge */}
              <div className="absolute -top-4 left-6 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                😰 Khó khăn
              </div>

              <div className="mt-4">
                <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                  Salon Truyền Thống
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start bg-white/50 rounded-xl p-4 backdrop-blur-sm">
                    <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-2xl">📱</span>
                    </div>
                    <div>
                      <div className="font-bold text-gray-800 text-lg">Chụp ảnh lung tung trong gallery</div>
                      <div className="text-gray-600 text-sm">Không có hệ thống, khó tìm lại</div>
                    </div>
                  </div>

                  <div className="flex items-start bg-white/50 rounded-xl p-4 backdrop-blur-sm">
                    <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-2xl">🤔</span>
                    </div>
                    <div>
                      <div className="font-bold text-gray-800 text-lg">Quên kiểu tóc khách đã làm</div>
                      <div className="text-gray-600 text-sm">Mất thời gian hỏi lại khách</div>
                    </div>
                  </div>

                  <div className="flex items-start bg-white/50 rounded-xl p-4 backdrop-blur-sm">
                    <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-2xl">❌</span>
                    </div>
                    <div>
                      <div className="font-bold text-gray-800 text-lg">Mất ảnh khi đổi điện thoại</div>
                      <div className="text-gray-600 text-sm">Không có backup an toàn</div>
                    </div>
                  </div>

                  <div className="flex items-start bg-white/50 rounded-xl p-4 backdrop-blur-sm">
                    <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-2xl">💸</span>
                    </div>
                    <div>
                      <div className="font-bold text-gray-800 text-lg">Khó thuyết phục khách mới</div>
                      <div className="text-gray-600 text-sm">Thiếu portfolio chuyên nghiệp</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* After - Beauty Professional */}
            <div className="relative bg-gradient-to-br from-pink-200 via-rose-200 to-purple-200 rounded-3xl p-8 border-4 border-pink-300 shadow-2xl transform hover:scale-105 transition-all duration-300">
              {/* Success Badge */}
              <div className="absolute -top-4 left-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                ✨ Chuyên nghiệp
              </div>

              <div className="mt-4">
                <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-8 text-center">
                  Với StyleMemory
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start bg-white/70 rounded-xl p-4 backdrop-blur-sm border border-pink-200 shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-2xl">💄</span>
                    </div>
                    <div>
                      <div className="font-bold text-pink-800 text-lg">Portfolio đẹp như salon cao cấp</div>
                      <div className="text-pink-600 text-sm">Hệ thống chụp chuyên nghiệp</div>
                    </div>
                  </div>

                  <div className="flex items-start bg-white/70 rounded-xl p-4 backdrop-blur-sm border border-pink-200 shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-2xl">💅</span>
                    </div>
                    <div>
                      <div className="font-bold text-pink-800 text-lg">Nhớ từng chi tiết về khách VIP</div>
                      <div className="text-pink-600 text-sm">Ghi chú đầy đủ, tìm kiếm nhanh</div>
                    </div>
                  </div>

                  <div className="flex items-start bg-white/70 rounded-xl p-4 backdrop-blur-sm border border-pink-200 shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-2xl">☁️</span>
                    </div>
                    <div>
                      <div className="font-bold text-pink-800 text-lg">An toàn trên cloud mãi mãi</div>
                      <div className="text-pink-600 text-sm">Backup tự động, không lo mất dữ liệu</div>
                    </div>
                  </div>

                  <div className="flex items-start bg-white/70 rounded-xl p-4 backdrop-blur-sm border border-pink-200 shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-2xl">🌟</span>
                    </div>
                    <div>
                      <div className="font-bold text-pink-800 text-lg">Thu hút khách mới bằng tác phẩm</div>
                      <div className="text-pink-600 text-sm">Khách hàng tin tưởng ngay từ đầu</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Impact Statement */}
          <div className="text-center mt-12">
            <div className="inline-flex items-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full shadow-2xl">
              <span className="text-2xl mr-3">🚀</span>
              <span className="font-bold text-lg">Chỉ cần 1 app để thay đổi hoàn toàn cách làm việc</span>
            </div>
          </div>
        </div>

        {/* Beauty Business Benefits */}
        <div className="mt-20 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 rounded-2xl p-8 lg:p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            💄 Salon Đẳng Cấp Trong Tầm Tay
          </h3>
          <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
            ✨ <strong className="text-yellow-300">Miễn phí giai đoạn beta</strong> - Tham gia xây dựng app salon tóc đầu tiên của Việt Nam
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-yellow-300">💅 0đ</div>
              <div className="text-pink-200">Dùng thử beta</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-300">🌟 VIP</div>
              <div className="text-pink-200">Trải nghiệm khách hàng</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-300">💖 Pro</div>
              <div className="text-pink-200">Portfolio chuyên nghiệp</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
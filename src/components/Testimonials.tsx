export default function Testimonials() {
  const testimonials = [
    {
      quote: "💅 App này giúp mình chụp ảnh đẹp như salon cao cấp! 4 góc chụp rất chuyên nghiệp, khách hàng thấy mình pro hơn hẳn.",
      author: "Linh",
      role: "💄 Freelance Stylist",
      location: "🏙️ Hồ Chí Minh",
      avatar: "💇‍♀️",
      rating: 4,
      metric: "✨ Beta tester"
    },
    {
      quote: "🌟 Portfolio của mình giờ đẹp lắm! Khách mới nhìn thấy là tin tưởng ngay. Trước giờ chụp lung tung, giờ có hệ thống rồi.",
      author: "Minh",
      role: "💎 Chủ Salon",
      location: "🌆 Hà Nội",
      avatar: "💅",
      rating: 5,
      metric: "🚀 Early adopter"
    },
    {
      quote: "✨ Tìm kiếm khách hàng siêu nhanh! Gõ tên là ra ngay lịch sử cắt, sản phẩm đã dùng. Khách hàng ngạc nhiên vì mình nhớ hết.",
      author: "Hương",
      role: "💖 Salon Stylist",
      location: "🏖️ Đà Nẵng",
      avatar: "🌟",
      rating: 4,
      metric: "💄 Power user"
    },
    {
      quote: "☁️ Yên tâm nhất là backup cloud! Mình từng mất hết ảnh khi đổi máy, giờ không lo nữa. App đẹp và dễ dùng.",
      author: "Thảo",
      role: "💫 Mobile Stylist",
      location: "🌾 Cần Thơ",
      avatar: "✨",
      rating: 5,
      metric: "🎯 Beta champion"
    }
  ]

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent uppercase tracking-wider mb-4">
            💅 Lời Chia Sẻ Beta Tester
          </h2>
          <h3 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            🌟 Thợ Cắt Tóc Đầu Tiên
            <span className="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Trải Nghiệm StyleMemory</span>
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ✨ Những chia sẻ thật từ các stylist đang giúp chúng mình hoàn thiện sản phẩm
          </p>
        </div>

        {/* Beauty Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white via-pink-50 to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-pink-100"
            >
              {/* Beauty Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-pink-400 text-lg">💖</span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 mb-6 leading-relaxed text-sm">
                {testimonial.quote}
              </blockquote>

              {/* Beauty Stylist Info */}
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-lg mr-3">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.author}</div>
                    <div className="text-xs text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
                <div className="text-xs text-pink-600">{testimonial.location}</div>

                {/* Beauty Metric Badge */}
                <div className="bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 px-2 py-1 rounded-full text-xs font-semibold text-center">
                  {testimonial.metric}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Beauty Stories Section */}
        <div className="bg-gradient-to-br from-white to-pink-50 rounded-2xl p-8 lg:p-12 shadow-xl border border-pink-100">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              💄 Câu Chuyện Từ Salon Việt Nam
            </h3>
            <p className="text-gray-600">
              ✨ Xem cách các stylist sử dụng StyleMemory để xây dựng thương hiệu cá nhân
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Beauty Story 1 */}
            <div className="relative bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl aspect-video flex items-center justify-center hover:shadow-lg transition-all cursor-pointer group border border-pink-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <span className="text-2xl text-white">💅</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">💖 Salon Hương</h4>
                <p className="text-sm text-gray-600">Từ 10 khách/tháng lên 50 khách</p>
              </div>
            </div>

            {/* Beauty Story 2 */}
            <div className="relative bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl aspect-video flex items-center justify-center hover:shadow-lg transition-all cursor-pointer group border border-purple-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <span className="text-2xl text-white">✨</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">🌟 Stylist Minh</h4>
                <p className="text-sm text-gray-600">Portfolio đẹp thu hút khách VIP</p>
              </div>
            </div>
          </div>
        </div>

        {/* Beauty Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
            <div className="flex items-center text-pink-600">
              <span className="text-2xl mr-2">💄</span>
              <span className="font-semibold">Made for Stylists</span>
            </div>
            <div className="flex items-center text-purple-600">
              <span className="text-2xl mr-2">✨</span>
              <span className="font-semibold">Beta Testing</span>
            </div>
            <div className="flex items-center text-rose-600">
              <span className="text-2xl mr-2">☁️</span>
              <span className="font-semibold">Cloud Safe</span>
            </div>
            <div className="flex items-center text-pink-600">
              <span className="text-2xl mr-2">🇻🇳</span>
              <span className="font-semibold">Vietnam Made</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
'use client'

import { useState } from 'react'

export default function Pricing() {
  const [isMonthly, setIsMonthly] = useState(true)

  const plans = [
    {
      name: "Beta",
      price: "0",
      period: "giai đoạn thử nghiệm",
      description: "Tham gia phát triển sản phẩm cùng chúng mình",
      storage: "Lưu trữ 1GB (~800 lần cắt khách hàng)",
      watermark: "Logo StyleMemory trên ảnh chia sẻ",
      features: [
        "Toàn bộ tính năng hiện tại",
        "Hệ thống chụp 4 góc có hướng dẫn",
        "Quản lý & tìm kiếm khách hàng",
        "Ghi chú chi tiết từng lần cắt",
        "Sao lưu cloud an toàn",
        "Hỗ trợ trực tiếp từ team phát triển"
      ],
      cta: "Tham Gia Beta Test",
      popular: false,
      badge: "Miễn Phí"
    },
    {
      name: "Early Adopter",
      price: isMonthly ? "19,000" : "190,000",
      period: isMonthly ? "/tháng" : "/năm",
      description: "Ưu đãi đặc biệt cho những người dùng đầu tiên",
      storage: "Lưu trữ 5GB (~4,000 lần cắt khách hàng)",
      watermark: "Không logo hoặc thêm logo salon riêng",
      features: [
        "Tất cả tính năng Beta",
        "Gỡ bỏ logo StyleMemory",
        "Thêm logo/thương hiệu salon",
        "Tham gia định hướng tính năng mới",
        "Ưu đãi giá trọn đời (chưa tăng giá)",
        "Trải nghiệm tính năng mới sớm nhất",
        "Hỗ trợ 1-1 với founder"
      ],
      cta: "Ưu Đãi Early Adopter",
      popular: true,
      badge: "Giá Ưu Đãi"
    },
    {
      name: "Pro",
      price: isMonthly ? "39,000" : "390,000",
      period: isMonthly ? "/tháng" : "/năm",
      description: "Sẽ ra mắt khi có đủ tính năng advanced",
      storage: "Lưu trữ 100GB + nhiều tính năng nâng cao",
      watermark: "Tùy chỉnh hoàn toàn",
      features: [
        "Tất cả tính năng Early Adopter",
        "Báo cáo & phân tích chi tiết",
        "Quản lý nhóm nhân viên",
        "Tích hợp calendar và booking",
        "API cho tích hợp khác",
        "White-label cho salon lớn",
        "(Đang phát triển)"
      ],
      cta: "Coming Soon",
      popular: false,
      badge: "Sắp Ra Mắt"
    }
  ]

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Beauty Pricing Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent uppercase tracking-wider mb-4">
            💅 Gói Dịch Vụ Beta
          </h2>
          <h3 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            ✨ Miễn Phí Giai Đoạn Beta
            <span className="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Cho Stylists Việt Nam</span>
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            💄 Tham gia cộng đồng stylist đầu tiên sử dụng StyleMemory và nhận ưu đãi đặc biệt
          </p>

          {/* Beauty Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm font-medium ${isMonthly ? 'text-pink-600' : 'text-gray-500'}`}>
              💅 Tháng
            </span>
            <button
              onClick={() => setIsMonthly(!isMonthly)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-gradient-to-r from-pink-200 to-purple-200 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
            >
              <span
                className={`${
                  isMonthly ? 'translate-x-1' : 'translate-x-6'
                } inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm`}
              />
            </button>
            <span className={`text-sm font-medium ${!isMonthly ? 'text-pink-600' : 'text-gray-500'}`}>
              ✨ Năm
              <span className="ml-1 text-pink-600 font-semibold">(Tiết kiệm 17%)</span>
            </span>
          </div>
        </div>

        {/* Beauty Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 text-white transform scale-105 shadow-2xl border-2 border-pink-300'
                  : 'bg-gradient-to-br from-white to-pink-50 border-2 border-pink-200 shadow-lg hover:shadow-xl transition-all duration-300'
              }`}
            >
              {/* Beauty Badge */}
              {plan.badge && (
                <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-sm font-semibold ${
                  plan.popular ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-black shadow-lg' : 'bg-gradient-to-r from-pink-200 to-purple-200 text-pink-800'
                }`}>
                  {plan.badge}
                </div>
              )}

              {/* Beauty Plan Header */}
              <div className="text-center mb-8">
                <h4 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h4>
                <p className={`text-sm mb-6 ${plan.popular ? 'text-pink-100' : 'text-gray-600'}`}>
                  {plan.description}
                </p>

                {/* Beauty Price */}
                <div className="mb-4">
                  <div className="flex items-baseline justify-center">
                    {plan.price !== '0' && (
                      <span className={`text-lg font-medium ${plan.popular ? 'text-pink-100' : 'text-gray-600'}`}>
                        ₫
                      </span>
                    )}
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-white' : plan.price === '0' ? 'text-pink-600' : 'text-gray-900'}`}>
                      {plan.price === '0' ? '💅 Miễn Phí' : plan.price.toLocaleString()}
                    </span>
                    <span className={`text-lg font-medium ml-1 ${plan.popular ? 'text-pink-100' : 'text-gray-600'}`}>
                      {plan.period}
                    </span>
                  </div>
                  {!isMonthly && plan.price !== '0' && (
                    <div className={`text-sm mt-1 ${plan.popular ? 'text-pink-100' : 'text-gray-500'}`}>
                      ₫{Math.round(parseInt(plan.price.replace(',', '')) / 12).toLocaleString()}/tháng nếu thanh toán năm
                    </div>
                  )}
                </div>

                {/* Beauty Storage Info */}
                <div className={`text-sm mb-2 font-semibold ${plan.popular ? 'text-yellow-300' : 'text-pink-600'}`}>
                  📱 {plan.storage}
                </div>
                <div className={`text-sm ${plan.popular ? 'text-pink-100' : 'text-gray-600'}`}>
                  ✨ {plan.watermark}
                </div>
              </div>

              {/* Beauty Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <span className={`mr-3 mt-0.5 ${plan.popular ? 'text-yellow-300' : 'text-pink-500'}`}>
                      💅
                    </span>
                    <span className={`text-sm ${plan.popular ? 'text-white' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Beauty CTA Button */}
              <button className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 ${
                plan.popular
                  ? 'bg-white text-pink-600 hover:bg-pink-50 shadow-lg'
                  : plan.name === 'Pro'
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:from-pink-600 hover:to-purple-700 shadow-lg'
              }`} disabled={plan.name === 'Pro'}>
                {plan.cta}
              </button>

              {/* Beauty Value Prop */}
              {plan.name === 'Early Adopter' && (
                <div className="mt-4 text-center text-sm text-pink-100">
                  🎯 Giá ưu đãi trọn đời cho early adopter
                </div>
              )}
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent text-center mb-12">
            💄 Câu Hỏi Từ Stylists
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Giai đoạn beta có nghĩa là gì?
              </h4>
              <p className="text-gray-600 text-sm">
                Chúng mình đang hoàn thiện sản phẩm dựa trên phản hồi thật từ thợ cắt tóc Việt Nam.
                App đã hoạt động tốt nhưng vẫn liên tục được cải thiện theo góp ý của người dùng.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Tôi có thể đóng góp ý kiến như thế nào?
              </h4>
              <p className="text-gray-600 text-sm">
                Beta tester có kênh liên lạc trực tiếp với team phát triển. Góp ý của bạn sẽ trực tiếp
                ảnh hưởng đến tính năng mới và cách app hoạt động.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Dữ liệu có an toàn không?
              </h4>
              <p className="text-gray-600 text-sm">
                Có! Hệ thống sao lưu cloud đã hoạt động ổn định. Dữ liệu được mã hóa và sao lưu
                tự động mỗi ngày. Bạn cũng có thể xuất dữ liệu bất cứ lúc nào.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Giá Early Adopter có thay đổi không?
              </h4>
              <p className="text-gray-600 text-sm">
                Không! Người đăng ký Early Adopter sẽ giữ mức giá này mãi mãi,
                kể cả khi chúng mình tăng giá cho người dùng mới sau này.
              </p>
            </div>
          </div>
        </div>

        {/* Trust Signals */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center">
              <span className="mr-2">📞</span>
              <span>Hỗ trợ tiếng Việt</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">⚡</span>
              <span>Kích hoạt tức thì</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
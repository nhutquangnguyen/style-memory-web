export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">

          {/* Brand & Description */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <span className="text-3xl mr-2">✂️</span>
              StyleMemory
            </h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Ứng dụng chuyên nghiệp dành cho thợ cắt tóc Việt Nam để nhớ hành trình kiểu tóc của mỗi khách hàng.
              Xây dựng mối quan hệ bền chặt qua hệ thống chụp ảnh có hệ thống.
            </p>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="bg-black rounded-lg px-4 py-2 flex items-center space-x-2 hover:bg-gray-800 transition-colors cursor-pointer">
                <div className="text-xl">📱</div>
                <div>
                  <div className="text-xs text-gray-400">Tải xuống trên</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </div>
              <div className="bg-black rounded-lg px-4 py-2 flex items-center space-x-2 hover:bg-gray-800 transition-colors cursor-pointer">
                <div className="text-xl">🤖</div>
                <div>
                  <div className="text-xs text-gray-400">Tải về từ</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Sản Phẩm</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#features" className="hover:text-white transition-colors">Tính Năng</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Giá Cả</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Câu Chuyện Thành Công</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ứng Dụng Di Động</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tài Liệu API</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Hỗ Trợ</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Trung Tâm Trợ Giúp</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Liên Hệ Hỗ Trợ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hướng Dẫn Video</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Trạng Thái Hệ Thống</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Diễn Đàn Cộng Đồng</a></li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h5 className="font-semibold mb-2 flex items-center">
                <span className="mr-2">📧</span>
                Hỗ Trợ Email
              </h5>
              <p className="text-gray-300">support@stylememory.vn</p>
              <p className="text-sm text-gray-400">Phản hồi trong 24 giờ</p>
            </div>
            <div>
              <h5 className="font-semibold mb-2 flex items-center">
                <span className="mr-2">📱</span>
                Hỗ Trợ WhatsApp
              </h5>
              <p className="text-gray-300">+84 xxx xxx xxxx</p>
              <p className="text-sm text-gray-400">9h - 18h (GMT+7)</p>
            </div>
            <div>
              <h5 className="font-semibold mb-2 flex items-center">
                <span className="mr-2">🏢</span>
                Văn Phòng
              </h5>
              <p className="text-gray-300">Thành phố Hồ Chí Minh, Việt Nam</p>
              <p className="text-sm text-gray-400">Phục vụ thợ cắt tóc toàn quốc</p>
            </div>
          </div>
        </div>

        {/* Social & Legal */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">

          {/* Social Media */}
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <span className="sr-only">Facebook</span>
              <span className="text-xl">📘</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <span className="sr-only">Instagram</span>
              <span className="text-xl">📷</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <span className="sr-only">YouTube</span>
              <span className="text-xl">📺</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <span className="sr-only">TikTok</span>
              <span className="text-xl">🎵</span>
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Chính Sách Bảo Mật</a>
            <a href="#" className="hover:text-white transition-colors">Điều Khoản Dịch Vụ</a>
            <a href="#" className="hover:text-white transition-colors">Chính Sách Cookie</a>
            <a href="#" className="hover:text-white transition-colors">Tuân Thủ GDPR</a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 mt-8 text-center text-gray-400">
          <p>© {currentYear} StyleMemory. Bảo lưu mọi quyền.</p>
          <p className="text-sm mt-2">
            Được làm với ❤️ dành cho thợ cắt tóc và chủ salon Việt Nam.
          </p>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-xs text-gray-500">
          <div className="flex items-center">
            <span className="mr-1">🔒</span>
            <span>Bảo Mật SSL</span>
          </div>
          <div className="flex items-center">
            <span className="mr-1">💳</span>
            <span>VNPay Chứng Nhận</span>
          </div>
          <div className="flex items-center">
            <span className="mr-1">☁️</span>
            <span>Sao Lưu Cloud</span>
          </div>
          <div className="flex items-center">
            <span className="mr-1">📱</span>
            <span>iOS & Android</span>
          </div>
          <div className="flex items-center">
            <span className="mr-1">🇻🇳</span>
            <span>Sản Xuất Tại Việt Nam</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
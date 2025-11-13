// Footer Component
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              📚 Book Collection Manager
            </h3>
            <p className="text-sm text-gray-400">
              Quản lý bộ sưu tập sách cá nhân của bạn một cách dễ dàng và hiệu quả.
              Tìm kiếm, lọc và sắp xếp sách theo ý muốn.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  🏠 Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/books/new" className="hover:text-white transition-colors">
                  ➕ Thêm sách mới
                </Link>
              </li>
              <li>
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  💻 GitHub Repository
                </a>
              </li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Công nghệ</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-blue-400">⚡</span>
                <span>Next.js 16 + TypeScript</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">🗄️</span>
                <span>Supabase PostgreSQL</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-purple-400">🎨</span>
                <span>Tailwind CSS</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-400">🚀</span>
                <span>Vercel Deployment</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2025 Book Collection Manager. Made with ❤️ for SDN302
            </p>
            <div className="flex gap-4 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

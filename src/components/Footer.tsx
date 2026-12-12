import { Phone, MessageSquare, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#140E0B] text-white border-t border-[#463529] pb-20 sm:pb-0">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Brand & Core Message */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="inline-block type-heading font-bold text-[#D4A853] tracking-tight"
            >
              VỪA TÚI STUDIO
            </a>
            <div className="flex items-start gap-2 type-body text-white/90">
              <MapPin className="w-4 h-4 text-[#D4A853] shrink-0 mt-1" />
              <span>
                Thi công trực tiếp tại <strong className="text-[#D4A853]">QUẢNG NGÃI · TP. HCM</strong> & khu vực lân cận. Tư vấn hồ sơ kỹ thuật toàn quốc.
              </span>
            </div>
          </div>

          {/* Column 2: Shared Pages & Resources (Chi phí removed) */}
          <div>
            <h3 className="type-heading font-bold text-[#D4A853] mb-4">Thông tin & Năng lực</h3>
            <ul className="space-y-2.5 type-body">
              <li>
                <a href="/dich-vu" onClick={(e) => go(e, '/dich-vu')} className="text-white hover:text-[#D4A853] transition-colors">
                  Dịch vụ & Bảng gói
                </a>
              </li>
              <li>
                <a href="/du-an" onClick={(e) => go(e, '/du-an')} className="text-white hover:text-[#D4A853] transition-colors">
                  Dự án thực tế
                </a>
              </li>
              <li>
                <a href="/cam-nang" onClick={(e) => go(e, '/cam-nang')} className="text-white hover:text-[#D4A853] transition-colors">
                  Cẩm nang mở shop
                </a>
              </li>
              <li>
                <a
                  href="/ve-chung-toi"
                  onClick={(e) => go(e, '/ve-chung-toi')}
                  className="text-white hover:text-[#D4A853] transition-colors"
                >
                  Về chúng tôi & Đội ngũ KTS
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="space-y-4">
            <h3 className="type-heading font-bold text-[#D4A853] mb-4">Kết nối tư vấn trực tiếp</h3>
            <div className="space-y-2.5 type-body">
              <a
                href="tel:0344989650"
                className="flex items-center gap-2.5 text-white hover:text-[#D4A853] transition-colors font-mono-num"
              >
                <Phone className="w-4 h-4 text-[#D4A853]" />
                <span>0344 989 650 (Điện thoại liên hệ)</span>
              </a>
              <a
                href="tel:0971964450"
                className="flex items-center gap-2.5 text-white hover:text-[#D4A853] transition-colors font-mono-num"
              >
                <Phone className="w-4 h-4 text-[#D4A853]" />
                <span>0971 964 450 (Điện thoại KTS Tư vấn)</span>
              </a>
              <a
                href="https://zalo.me/0344989650"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white hover:text-[#D4A853] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#D4A853]" />
                <span>Nhắn Zalo gửi ảnh mặt bằng</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/lien-he')}
              className="mt-2 inline-flex items-center justify-center px-4 py-2.5 type-body font-semibold text-[#1A130F] bg-[#D4A853] hover:bg-[#E2BA6B] rounded-lg transition-colors"
            >
              Đặt lịch khảo sát & tư vấn
            </button>
          </div>
        </div>

        <div className="border-t border-[#463529] mt-12 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 type-body text-white/85">
          <p>© 2026 VỪA TÚI STUDIO — Thiết kế · Thi công · Nội thất · Setup cửa hàng.</p>
          <div className="flex items-center gap-5">
            <a
              href="/chinh-sach-bao-mat"
              onClick={(e) => go(e, '/chinh-sach-bao-mat')}
              className="hover:text-[#D4A853] transition-colors"
            >
              Chính sách bảo mật dữ liệu
            </a>
            <a
              href="/lien-he"
              onClick={(e) => go(e, '/lien-he')}
              className="hover:text-[#D4A853] transition-colors"
            >
              Liên hệ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

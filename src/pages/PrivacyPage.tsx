interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="bg-[#1A130F] min-h-screen py-14 sm:py-16">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6">
        <div className="bg-[#241B15] border border-[#463529] rounded-xl p-6 sm:p-10 space-y-6">
          <div className="space-y-2 border-b border-[#463529] pb-6">
            <span className="type-body font-semibold text-[#D4A853]">
              Minh bạch dữ liệu khách hàng
            </span>
            <h1 className="type-title font-bold text-[#D4A853]">
              Chính sách bảo mật & xử lý thông tin tư vấn
            </h1>
            <p className="type-body text-white/75">Cập nhật lần cuối: 2026</p>
          </div>

          <div className="space-y-5 type-body text-white leading-relaxed">
            <section className="space-y-2">
              <h2 className="type-heading font-bold text-[#D4A853]">
                1. Thông tin chúng tôi thu thập
              </h2>
              <p>
                Khi bạn gửi biểu mẫu nhận tư vấn trên website, VỪA TÚI STUDIO chỉ thu thập các thông tin cần thiết phục vụ việc đánh giá mặt bằng và liên hệ tư vấn: Họ tên/tên shop, số điện thoại hoặc Zalo, khu vực triển khai, diện tích dự kiến, trạng thái mặt bằng và khung ngân sách tham khảo.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="type-heading font-bold text-[#D4A853]">
                2. Mục đích sử dụng dữ liệu
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Phân loại đúng nhóm kiến trúc sư phụ trách (Mở lần đầu, Cải tạo, Chuyển mặt bằng, Mở thêm điểm bán).</li>
                <li>Gửi checklist kiểm tra mặt bằng và hẹn lịch khảo sát trực tiếp khi bạn đồng ý.</li>
                <li>Cam kết không bán, chia sẻ hoặc chuyển giao số điện thoại của bạn cho bên thứ ba làm quảng cáo.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="type-heading font-bold text-[#D4A853]">
                3. Quyền kiểm soát và yêu cầu xóa thông tin
              </h2>
              <p>
                Bạn có thể yêu cầu ngừng nhận tài liệu tư vấn hoặc xóa toàn bộ thông tin liên hệ bất kỳ lúc nào qua hotline/Zalo <span className="font-mono-num font-semibold text-[#D4A853]">0344 989 650</span> hoặc điện thoại <span className="font-mono-num font-semibold text-[#D4A853]">0971 964 450</span>. Hình ảnh mặt bằng hoặc thông tin công trình chỉ được đăng tải làm hồ sơ dự án khi có sự đồng ý bằng văn bản của chủ đầu tư.
              </p>
            </section>
          </div>

          <div className="pt-4 border-t border-[#463529]">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-5 py-2.5 bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F] type-body font-semibold rounded-lg"
            >
              Quay về trang chủ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

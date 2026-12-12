import { LeadFormSection } from '../components/LeadFormSection';
import type { ShopCategory, SituationId } from '../types/domain';

interface ContactPageProps {
  leadPreset: {
    situation: SituationId;
    category: ShopCategory;
    note: string;
    projectRef?: string;
  };
  onNavigate: (path: string) => void;
}

export function ContactPage({ leadPreset, onNavigate }: ContactPageProps) {
  return (
    <div className="bg-[#1A130F]">
      <section className="bg-[#241B15] border-b border-[#463529] py-12 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 max-w-3xl space-y-3">
          <span className="type-body font-semibold text-[#D4A853]">
            Liên hệ khảo sát & Tư vấn phương án
          </span>
          <h1 className="type-title font-extrabold text-[#D4A853] tracking-tight">
            Gửi nhu cầu tư vấn công trình của bạn
          </h1>
          <p className="type-body text-white leading-relaxed">
            Chỉ cần để lại số điện thoại/Zalo và mô tả ngắn hiện trạng mặt bằng. Chúng tôi phản hồi trong 2–4 giờ làm việc với gợi ý bố trí công năng và lịch khảo sát phù hợp.
          </p>
        </div>
      </section>

      <LeadFormSection
        id="contact-lead-form"
        defaultSituation={leadPreset.situation}
        defaultCategory={leadPreset.category}
        defaultNote={leadPreset.note}
        projectRef={leadPreset.projectRef}
        onNavigatePrivacy={() => onNavigate('/chinh-sach-bao-mat')}
      />
    </div>
  );
}

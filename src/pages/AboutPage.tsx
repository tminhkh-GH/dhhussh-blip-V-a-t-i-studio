import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import {
  STUDIO_METRICS,
  ARCHITECT_PROFILES,
  REFERENCE_STANDARDS,
} from '../data/studioStats';

interface AboutPageProps {
  onJumpToConsult: () => void;
  onNavigate: (path: string) => void;
}

export function AboutPage({ onJumpToConsult, onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#1A130F] min-h-screen">
      {/* Hero with Architect Studio Photo & Hard Numbers */}
      <section className="bg-[#241B15] border-b border-[#463529] py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="type-body font-semibold text-[#D4A853]">
                  Về VỪA TÚI STUDIO & Đội ngũ Kiến trúc sư
                </span>
                <h1 className="type-title font-extrabold text-[#D4A853] tracking-tight text-balance">
                  Năng lực chứng minh bằng số liệu triển khai thực tế
                </h1>
                <p className="type-body text-white leading-relaxed">
                  Thay vì giới thiệu chung chung, chúng tôi đo hiệu quả bằng độ chuẩn xác của hồ sơ bóc tách khối lượng BIM/Revit, số ngày thi công thực tế và tỷ lệ dự án giữ đúng ngân sách cho chủ đầu tư.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {STUDIO_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-xl bg-[#1A130F] border border-[#463529]"
                  >
                    <div className="font-display-num type-title font-extrabold tracking-tight text-[#D4A853]">
                      {m.value}
                    </div>
                    <div className="type-body font-semibold text-white mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-[#463529] bg-[#1A130F]">
                <SafeImage
                  src="/src/assets/images/architect_studio_lead_1795355219470.jpg"
                  alt="Kiến trúc sư trưởng VỪA TÚI STUDIO kiểm tra bản vẽ 2D và mô hình BIM 3D cùng bảng vật liệu"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architect Profiles — Numbers Over Fluff */}
      <section className="py-14 sm:py-16 bg-[#1A130F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <span className="type-body font-semibold text-[#D4A853]">
              Đội ngũ chủ trì trực tiếp
            </span>
            <h2 className="type-title font-bold text-[#D4A853] mt-1">
              Kiến trúc sư & Kỹ sư gắn liền từng công trình
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ARCHITECT_PROFILES.map((person) => (
              <div
                key={person.id}
                className="bg-[#241B15] border border-[#463529] rounded-xl p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div>
                    <div className="font-mono-num type-body font-semibold text-[#D4A853]">
                      {person.experienceYears} năm kinh nghiệm thực chiến
                    </div>
                    <h3 className="type-heading font-bold text-[#D4A853] mt-1">
                      {person.name}
                    </h3>
                    <p className="type-body font-medium text-white/90 mt-0.5">
                      {person.role}
                    </p>
                  </div>

                  {/* Hard Numbers Grid */}
                  <div className="space-y-2.5 pt-3 border-t border-[#463529]">
                    {person.metrics.map((m, idx) => (
                      <div key={idx} className="flex items-baseline justify-between gap-3">
                        <span className="type-body text-white/85">{m.label}</span>
                        <span className="font-mono-num type-body font-bold text-[#D4A853] shrink-0">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#463529] space-y-2 type-body text-white leading-relaxed">
                    <div>
                      <span className="font-semibold text-[#D4A853]">Chuyên sâu: </span>
                      {person.specialty}
                    </div>
                    <div>
                      <span className="font-semibold text-[#D4A853]">Nguyên tắc làm nghề: </span>
                      “{person.principle}”
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards & Methodology */}
      <section className="py-14 sm:py-16 bg-[#241B15] border-t border-[#463529]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <h2 className="type-title font-bold text-[#D4A853]">
              CAM KẾT XUYÊN SUỐT
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REFERENCE_STANDARDS.map((std, i) => (
              <div
                key={std.title}
                className="p-6 rounded-xl bg-[#1A130F] border border-[#463529] space-y-2.5"
              >
                <div className="font-mono-num type-body font-bold text-[#D4A853]">
                  Tiêu chuẩn 0{i + 1}
                </div>
                <h3 className="type-heading font-bold text-[#D4A853]">
                  {std.title}
                </h3>
                <p className="type-body text-white leading-relaxed">{std.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onJumpToConsult}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F] type-body font-bold rounded-lg"
            >
              <span>Đặt lịch trao đổi trực tiếp với KTS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/du-an')}
              className="px-5 py-3 border border-[#463529] bg-[#1A130F] text-white type-body font-semibold rounded-lg hover:bg-[#2D221B]"
            >
              Xem hồ sơ công trình đã làm
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { CheckSquare, Square, ArrowRight } from 'lucide-react';
import { GUIDES } from '../data/guides';
import type { SituationId } from '../types/domain';

interface GuidesPageProps {
  onNavigate: (path: string) => void;
  onJumpToConsult: (situation: SituationId) => void;
}

const FILTER_TABS: { id: SituationId | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả cẩm nang' },
  { id: 'mo-lan-dau', label: 'Mở lần đầu' },
  { id: 'cai-tao', label: 'Cải tạo' },
  { id: 'chuyen-mat-bang', label: 'Chuyển mặt bằng' },
  { id: 'mo-them-diem-ban', label: 'Mở thêm điểm bán' },
];

export function GuidesPage({ onNavigate, onJumpToConsult }: GuidesPageProps) {
  const [activeFilter, setActiveFilter] = useState<SituationId | 'all'>('all');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const visibleGuides =
    activeFilter === 'all'
      ? GUIDES
      : GUIDES.filter((g) => g.situation === activeFilter);

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-[#1A130F] min-h-screen">
      <section className="bg-[#241B15] border-b border-[#463529] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="type-body font-semibold text-[#D4A853]">
              Cẩm nang mở shop · Kinh nghiệm thực tế
            </span>
            <h1 className="type-title font-extrabold text-[#D4A853] tracking-tight">
              Tài liệu & Checklist cho từng giai đoạn làm cửa hàng
            </h1>
            <p className="type-body text-white leading-relaxed">
              Chọn đúng tình huống bạn đang chuẩn bị để xem các điểm cần kiểm tra trước khi ký hợp đồng thuê mặt bằng hoặc gọi thợ thi công.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-2 type-body font-medium rounded-lg border whitespace-nowrap ${
                  activeFilter === tab.id
                    ? 'bg-[#D4A853] text-[#1A130F] border-[#D4A853] font-semibold'
                    : 'bg-[#1A130F] text-white border-[#463529] hover:border-[#D4A853]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          {visibleGuides.map((guide) => (
            <article
              key={guide.id}
              className="bg-[#241B15] border border-[#463529] rounded-xl p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-2">
                <div className="type-body text-white/85">
                  <span className="font-semibold text-[#D4A853]">{guide.situationLabel}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{guide.readTime}</span>
                </div>
                <h2 className="type-heading font-bold text-[#D4A853]">
                  {guide.title}
                </h2>
                <p className="type-body text-white leading-relaxed max-w-3xl">
                  {guide.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                <div className="lg:col-span-6 p-5 rounded-xl bg-[#1A130F] border border-[#463529] space-y-3">
                  <div className="type-body font-semibold text-[#D4A853]">
                    Điểm mấu chốt cần nhớ
                  </div>
                  <ul className="space-y-2.5 type-body text-white">
                    {guide.keyTakeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono-num font-bold text-[#D4A853] mt-0.5">
                          0{idx + 1}.
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6 p-5 rounded-xl bg-[#1A130F] border border-[#463529] space-y-3">
                  <div className="type-body font-semibold text-[#D4A853]">
                    Checklist thực hành (bấm để đánh dấu khi kiểm tra)
                  </div>
                  <div className="space-y-2">
                    {guide.checklistItems.map((item, idx) => {
                      const key = `${guide.id}-${idx}`;
                      const checked = !!checkedItems[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleCheck(key)}
                          className="w-full flex items-start gap-2.5 text-left type-body py-1.5 px-2 rounded-lg hover:bg-[#241B15] transition-colors"
                        >
                          {checked ? (
                            <CheckSquare className="w-4 h-4 text-[#D4A853] shrink-0 mt-1" />
                          ) : (
                            <Square className="w-4 h-4 text-white/60 shrink-0 mt-1" />
                          )}
                          <span className={checked ? 'line-through text-white/50' : 'text-white'}>
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#463529] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/du-an')}
                  className="type-body font-semibold text-white hover:text-[#D4A853]"
                >
                  Xem case study thực tế nhóm {guide.situationLabel} →
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToConsult(guide.situation)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F] type-body font-semibold rounded-lg"
                >
                  <span>Liên hệ Kiến trúc sư ({guide.situationLabel})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

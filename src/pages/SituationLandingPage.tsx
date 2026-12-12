import { useState } from 'react';
import { ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { LeadFormSection } from '../components/LeadFormSection';
import { PROJECTS } from '../data/projects';
import { getRelatedProjectsBySituation } from '../utils/projectFilter';
import type { SituationContent } from '../data/situations';
import type { ProjectCaseStudy } from '../types/domain';

interface SituationLandingPageProps {
  situation: SituationContent;
  onNavigate: (path: string) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function SituationLandingPage({
  situation,
  onNavigate,
  onSelectProject,
}: SituationLandingPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const relatedProjects = getRelatedProjectsBySituation(PROJECTS, situation.id, 3);

  const scrollToForm = () => {
    const el = document.getElementById(`lead-form-${situation.id}`);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#1A130F]">
      {/* 01. Hero Section */}
      <section className="bg-[#241B15] border-b border-[#463529] py-14 sm:py-18">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2 type-body text-white/85">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="hover:text-[#D4A853]"
              >
                Trang chủ
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#D4A853]">
                Nhóm {situation.indexLabel} · {situation.shortTitle}
              </span>
            </div>

            <h1 className="type-title font-extrabold text-[#D4A853] tracking-tight text-balance">
              {situation.heroTitle}
            </h1>

            <p className="type-heading font-semibold text-[#D4A853]">{situation.heroPromise}</p>

            <p className="type-body text-white leading-relaxed">{situation.heroSubhead}</p>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F] type-body font-bold rounded-lg transition-colors"
              >
                <span>{situation.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/dich-vu')}
                className="inline-flex items-center px-5 py-3.5 bg-[#1A130F] hover:bg-[#2D221B] border border-[#463529] text-white type-body font-semibold rounded-lg transition-colors"
              >
                Xem gói dịch vụ thiết kế
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Khó khăn khách hàng */}
      <section className="py-14 sm:py-16 bg-[#1A130F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <span className="type-body font-semibold text-[#D4A853]">
              02. Vấn đề thường gặp của nhóm {situation.shortTitle}
            </span>
            <h2 className="type-title font-bold text-[#D4A853] mt-1">
              Những băn khoăn khiến chủ shop dễ phát sinh công việc không đáng có
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {situation.painPoints.map((pain, idx) => (
              <div
                key={idx}
                className="bg-[#241B15] border border-[#463529] rounded-xl p-6 space-y-2"
              >
                <div className="font-mono-num type-body font-semibold text-[#D4A853]">
                  Vấn đề 0{idx + 1}
                </div>
                <h3 className="type-heading font-bold text-[#D4A853]">
                  {pain.title}
                </h3>
                <p className="type-body text-white leading-relaxed">{pain.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Giải pháp đề xuất */}
      <section className="py-14 sm:py-16 bg-[#241B15] border-y border-[#463529]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <span className="type-body font-semibold text-[#D4A853]">
              03. Giải pháp đề xuất & đầu ra cụ thể
            </span>
            <h2 className="type-title font-bold text-[#D4A853] mt-1">
              Phạm vi hỗ trợ trực tiếp cho hoàn cảnh của bạn
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {situation.solutions.map((sol, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-[#463529] bg-[#1A130F] space-y-3"
              >
                <div className="font-mono-num type-body font-bold text-[#D4A853]">
                  Giải pháp 0{idx + 1}
                </div>
                <h3 className="type-heading font-bold text-[#D4A853]">{sol.title}</h3>
                <p className="type-body text-white leading-relaxed">
                  <span className="font-semibold text-[#D4A853]">Đầu ra nhận được: </span>
                  {sol.deliverable}
                </p>
                <p className="type-body text-[#D4A853] font-medium pt-1">
                  → Giá trị: {sol.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Thứ tự đầu tư khuyến nghị */}
      <section className="py-14 sm:py-16 bg-[#1A130F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <span className="type-body font-semibold text-[#D4A853]">
              04. Thứ tự đầu tư & kiểm soát phát sinh
            </span>
            <h2 className="type-title font-bold text-[#D4A853] mt-1">
              Thứ tự ưu tiên khuyến nghị để triển khai đúng nhu cầu
            </h2>
          </div>

          <div className="bg-[#241B15] border border-[#463529] rounded-xl overflow-hidden">
            <div className="divide-y divide-[#463529]">
              {situation.budgetOrder.map((row) => (
                <div
                  key={row.priority}
                  className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
                >
                  <div className="md:col-span-2 font-mono-num type-body font-bold text-[#D4A853]">
                    {row.priority}
                  </div>
                  <div className="md:col-span-4 type-body font-bold text-white">
                    {row.item}
                  </div>
                  <div className="md:col-span-4 type-body text-white/90">{row.rationale}</div>
                  <div className="md:col-span-2 md:text-right font-mono-num type-body font-semibold text-[#D4A853]">
                    {row.shareHint}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 p-6 rounded-xl bg-[#241B15] border border-[#463529]">
              <div className="type-body font-semibold text-[#D4A853] mb-2">
                Ghi chú từ dữ liệu triển khai thực tế
              </div>
              <p className="type-body text-white leading-relaxed">
                {situation.referenceCostNote}
              </p>
            </div>
            <div className="lg:col-span-6 p-6 rounded-xl bg-[#241B15] border border-[#463529] space-y-2.5">
              <div className="type-body font-semibold text-[#D4A853]">
                Cách hạn chế phát sinh trong quá trình triển khai
              </div>
              {situation.antiOverrunRules.map((rule, i) => (
                <div key={i} className="flex items-start gap-2 type-body text-white">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A853] shrink-0 mt-1" />
                  <span>{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05. Dự án tương tự */}
      <section className="py-14 sm:py-16 bg-[#241B15] border-y border-[#463529]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="type-body font-semibold text-[#D4A853]">
                05. Dự án tương tự đã triển khai
              </span>
              <h2 className="type-title font-bold text-[#D4A853] mt-1">
                Case study & bài học thực tế liên quan
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/du-an')}
              className="type-body font-semibold text-[#D4A853] hover:text-[#E2BA6B]"
            >
              Xem toàn bộ dự án →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 06. Quy trình làm việc & Trách nhiệm hai bên */}
      <section className="py-14 sm:py-16 bg-[#1A130F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <span className="type-body font-semibold text-[#D4A853]">
              06. Quy trình phối hợp rõ ràng
            </span>
            <h2 className="type-title font-bold text-[#D4A853] mt-1">
              Từng bước triển khai & trách nhiệm giữa Studio và Chủ shop
            </h2>
          </div>

          <div className="bg-[#241B15] border border-[#463529] rounded-xl overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-[#2D221B] border-b border-[#463529] type-body font-semibold text-[#D4A853]">
              <div className="col-span-3">Giai đoạn</div>
              <div className="col-span-5">Trách nhiệm của VỪA TÚI STUDIO</div>
              <div className="col-span-4">Phối hợp từ Chủ shop</div>
            </div>
            <div className="divide-y divide-[#463529]">
              {situation.processResponsibilities.map((row) => (
                <div
                  key={row.step}
                  className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4"
                >
                  <div className="md:col-span-3 type-body font-bold text-[#D4A853]">
                    {row.step}
                  </div>
                  <div className="md:col-span-5 type-body text-white">
                    <span className="md:hidden font-semibold text-[#D4A853] block mb-1">
                      Studio thực hiện:
                    </span>
                    {row.studioDuty}
                  </div>
                  <div className="md:col-span-4 type-body text-white/90">
                    <span className="md:hidden font-semibold text-[#D4A853] block mb-1">
                      Chủ shop phối hợp:
                    </span>
                    {row.clientDuty}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07. FAQ */}
      <section className="py-14 sm:py-16 bg-[#241B15] border-t border-[#463529]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <span className="type-body font-semibold text-[#D4A853]">
              07. Câu hỏi thường gặp
            </span>
            <h2 className="type-title font-bold text-[#D4A853] mt-1">
              Giải đáp về tiến độ và phạm vi triển khai
            </h2>
          </div>

          <div className="space-y-3">
            {situation.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="border border-[#463529] rounded-xl bg-[#1A130F] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 type-body font-bold text-[#D4A853]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#D4A853] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 type-body text-white leading-relaxed border-t border-[#463529] pt-3 bg-[#241B15]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 08. Nhận tư vấn gắn sẵn nhóm KH */}
      <LeadFormSection
        id={`lead-form-${situation.id}`}
        defaultSituation={situation.id}
        heading={`Đăng ký ${situation.ctaLabel.toLowerCase()}`}
        subheading={`Form đã được gắn sẵn nhóm "${situation.shortTitle}". Kiến trúc sư sẽ xem trước dữ liệu mặt bằng và gửi phương án phù hợp nhất.`}
        onNavigatePrivacy={() => onNavigate('/chinh-sach-bao-mat')}
      />
    </div>
  );
}

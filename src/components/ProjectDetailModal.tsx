import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import type { ProjectCaseStudy } from '../types/domain';

interface ProjectDetailModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSetupSimilar: (project: ProjectCaseStudy) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSetupSimilar,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#1A130F] border border-[#463529] rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#1A130F]/95 backdrop-blur-xs border-b border-[#463529] px-6 py-4 flex items-center justify-between gap-4">
          <div className="type-body text-white/85">
            <span className="font-semibold text-[#D4A853]">{project.situationLabel}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{project.location}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết dự án"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#463529] text-white hover:bg-[#241B15]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#241B15] border border-[#463529]">
            <SafeImage
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 id="project-modal-title" className="type-heading font-bold text-[#D4A853]">
              {project.title}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 p-4 bg-[#241B15] rounded-xl border border-[#463529]">
              <div>
                <div className="type-body text-white/75">Diện tích</div>
                <div className="font-mono-num type-body font-bold text-white mt-0.5">
                  {project.areaSqm} m²
                </div>
              </div>
              <div>
                <div className="type-body text-white/75">Ngân sách thực tế</div>
                <div className="font-mono-num type-body font-bold text-[#D4A853] mt-0.5">
                  {project.budgetDisplay}
                </div>
              </div>
              <div>
                <div className="type-body text-white/75">Thời gian</div>
                <div className="font-mono-num type-body font-bold text-white mt-0.5">
                  {project.durationDays} ngày
                </div>
              </div>
              <div>
                <div className="type-body text-white/75">Năm hoàn thành</div>
                <div className="font-mono-num type-body font-bold text-white mt-0.5">
                  {project.completionYear}
                </div>
              </div>
            </div>

            <div className="mt-3 px-4 py-2.5 rounded-lg bg-[#241B15]/70 border border-[#463529] type-body text-white/90">
              <span className="font-semibold text-[#D4A853]">Phạm vi thực hiện: </span>
              <span>{project.scopeItems.join(' · ')}</span>
            </div>
          </div>

          {/* 1. Đề bài · 2. Lời giải · 3. Chia sẻ từ chủ đầu tư */}
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-[#463529] bg-[#241B15]">
              <h3 className="type-heading font-bold text-[#D4A853]">1. Đề bài</h3>
              <p className="type-body text-white mt-2 leading-relaxed">{project.beforeNote}</p>
            </div>

            <div className="p-5 rounded-xl border border-[#463529] bg-[#241B15] space-y-2.5">
              <h3 className="type-heading font-bold text-[#D4A853]">2. Lời giải</h3>
              <p className="type-body text-white leading-relaxed">{project.duringNote}</p>
              <p className="type-body text-white/90 leading-relaxed">
                {project.functionalSolution}
              </p>
              <p className="type-body text-[#D4A853] leading-relaxed font-medium">
                {project.afterResult}
              </p>
            </div>

            {project.clientQuote && (
              <blockquote className="p-5 rounded-xl bg-[#2D221B] border border-[#D4A853]/40">
                <h3 className="type-heading font-bold text-[#D4A853] mb-2">
                  3. Chia sẻ từ chủ đầu tư
                </h3>
                <p className="type-body text-white leading-relaxed">
                  “{project.clientQuote.quote}”
                </p>
                <footer className="type-body font-semibold text-[#D4A853] mt-2">
                  {project.clientQuote.author} · {project.clientQuote.role}
                </footer>
              </blockquote>
            )}
          </div>

          <div className="pt-4 border-t border-[#463529] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="type-body text-white/90">
              Đừng để mặt bằng chờ lâu hoặc đội vốn ngoài dự toán — chốt phương án chuẩn ngay cùng KTS.
            </span>
            <button
              type="button"
              onClick={() => onSetupSimilar(project)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F] type-body font-bold rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Lên phương án cho công trình của tôi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

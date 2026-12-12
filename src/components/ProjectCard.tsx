import { ArrowUpRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import type { ProjectCaseStudy } from '../types/domain';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  onSelect: (project: ProjectCaseStudy) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group bg-[#241B15] border border-[#463529] rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#D4A853]">
      <div>
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Xem chi tiết hình ảnh dự án ${project.title}`}
          className="block w-full aspect-[4/3] overflow-hidden bg-[#2D221B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
        >
          <SafeImage
            src={project.imageUrl}
            alt={`${project.title} - ${project.location}`}
            fallbackTitle={project.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        <div className="p-5 sm:p-6 space-y-3">
          {/* Zero-pill metadata line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 type-body text-white/85">
            <span className="font-semibold text-[#D4A853]">{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{project.areaSqm} m²</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
          </div>

          <h3 className="type-heading font-bold text-[#D4A853] leading-snug">
            {project.title}
          </h3>

          <p className="type-body text-white leading-relaxed line-clamp-2">
            {project.afterResult}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-[#463529] space-y-3">
        <div className="grid grid-cols-2 gap-4 type-body">
          <div>
            <span className="text-white/75 block">Ngân sách thực tế</span>
            <span className="font-mono-num font-semibold text-[#D4A853]">
              {project.budgetDisplay}
            </span>
          </div>
          <div className="pl-4 border-l border-[#463529]">
            <span className="text-white/75 block">Năm hoàn thành</span>
            <span className="font-mono-num font-semibold text-white">
              {project.completionYear}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-[#463529]/70 flex items-center justify-between gap-4 type-body">
          <div className="text-white/85">
            Thời gian: <strong className="font-mono-num text-white">{project.durationDays} ngày</strong>
          </div>
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Xem chi tiết dự án ${project.title}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F] font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Xem chi tiết</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

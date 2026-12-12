import { useMemo } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { filterProjects } from '../utils/projectFilter';
import { ProjectCard } from '../components/ProjectCard';
import type {
  ArchitecturalStyle,
  MainCategoryGroup,
  ProjectCaseStudy,
  ServiceSubCategory,
} from '../types/domain';

interface ProjectsPageProps {
  mainGroup: MainCategoryGroup;
  subCategory: ServiceSubCategory;
  archStyle: ArchitecturalStyle;
  onChangeFilter: (
    mainGroup: MainCategoryGroup,
    subCategory?: ServiceSubCategory,
    archStyle?: ArchitecturalStyle
  ) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onJumpToConsult: () => void;
}

const ARCH_STYLE_FILTERS: { id: ArchitecturalStyle; label: string }[] = [
  { id: 'all', label: 'Tất cả phong cách' },
  { id: 'co-dien', label: 'Cổ điển' },
  { id: 'hien-dai', label: 'Hiện đại' },
];

const SERVICE_SUBCATEGORY_FILTERS: { id: ServiceSubCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả dịch vụ' },
  { id: 'dich-vu-fb', label: 'F&B: Cà phê, Nhà hàng' },
  { id: 'dich-vu-nghi-duong', label: 'Nghỉ dưỡng: Homestay, Khách sạn, Nội thất resort, Căn hộ Airbnb' },
  { id: 'dich-vu-khac', label: 'Kinh doanh khác (Nhà thuốc, Petshop...)' },
];

export function ProjectsPage({
  mainGroup,
  subCategory,
  archStyle,
  onChangeFilter,
  onSelectProject,
  onJumpToConsult,
}: ProjectsPageProps) {
  const serviceMenuExpanded = mainGroup === 'cong-trinh-dich-vu';
  const styleMenuExpanded = mainGroup === 'nha-pho' || mainGroup === 'biet-thu';

  const handleSelectMainGroup = (group: MainCategoryGroup) => {
    onChangeFilter(group, 'all', 'all');
  };

  const resetFilters = () => {
    onChangeFilter('all', 'all', 'all');
  };

  const filtered = useMemo(
    () =>
      filterProjects(PROJECTS, {
        mainGroup,
        subCategory,
        archStyle,
        situation: 'all',
      }),
    [mainGroup, subCategory, archStyle]
  );

  const hasActiveFilter =
    mainGroup !== 'all' || subCategory !== 'all' || archStyle !== 'all';

  return (
    <div className="bg-[#1A130F] min-h-screen">
      {/* Header & Horizontal Category Hierarchy */}
      <section className="bg-[#241B15] border-b border-[#463529] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="type-body font-semibold text-[#D4A853]">
              Dự án thực tế & Bài học thiết kế
            </span>
            <h1 className="type-title font-extrabold text-[#D4A853] tracking-tight">
              Các công trình đã bàn giao
            </h1>
            <p className="type-body text-white leading-relaxed">
              Chọn hạng mục công trình để xem diện tích, thời gian thi công và giải pháp kiến trúc – nội thất thực tế.
            </p>
          </div>

          <div className="pt-2 space-y-3" role="group" aria-label="Danh mục dự án theo hạng mục công trình">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <button
                type="button"
                onClick={() => handleSelectMainGroup('all')}
                className={`w-full px-4 py-3 type-body font-medium rounded-lg border text-center flex items-center justify-center transition-colors ${
                  mainGroup === 'all'
                    ? 'bg-[#D4A853] text-[#1A130F] border-[#D4A853] font-semibold'
                    : 'bg-[#1A130F] text-white border-[#463529] hover:border-[#D4A853]'
                }`}
              >
                <span>Tất cả công trình ({PROJECTS.length})</span>
              </button>

              <button
                type="button"
                aria-expanded={mainGroup === 'nha-pho'}
                onClick={() => handleSelectMainGroup('nha-pho')}
                className={`w-full px-4 py-3 type-body font-medium rounded-lg border text-center flex items-center justify-center gap-2 transition-colors ${
                  mainGroup === 'nha-pho'
                    ? 'bg-[#D4A853] text-[#1A130F] border-[#D4A853] font-semibold'
                    : 'bg-[#1A130F] text-white border-[#463529] hover:border-[#D4A853]'
                }`}
              >
                <span>Nhà phố</span>
                {mainGroup === 'nha-pho' ? (
                  <ChevronDown className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 shrink-0" />
                )}
              </button>

              <button
                type="button"
                aria-expanded={mainGroup === 'biet-thu'}
                onClick={() => handleSelectMainGroup('biet-thu')}
                className={`w-full px-4 py-3 type-body font-medium rounded-lg border text-center flex items-center justify-center gap-2 transition-colors ${
                  mainGroup === 'biet-thu'
                    ? 'bg-[#D4A853] text-[#1A130F] border-[#D4A853] font-semibold'
                    : 'bg-[#1A130F] text-white border-[#463529] hover:border-[#D4A853]'
                }`}
              >
                <span>Biệt thự</span>
                {mainGroup === 'biet-thu' ? (
                  <ChevronDown className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 shrink-0" />
                )}
              </button>

              <button
                type="button"
                aria-expanded={serviceMenuExpanded}
                onClick={() => handleSelectMainGroup('cong-trinh-dich-vu')}
                className={`w-full px-4 py-3 type-body font-medium rounded-lg border text-center flex items-center justify-center gap-2 transition-colors ${
                  mainGroup === 'cong-trinh-dich-vu'
                    ? 'bg-[#D4A853] text-[#1A130F] border-[#D4A853] font-semibold'
                    : 'bg-[#1A130F] text-white border-[#463529] hover:border-[#D4A853]'
                }`}
              >
                <span>Công trình dịch vụ</span>
                {serviceMenuExpanded ? (
                  <ChevronDown className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 shrink-0" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSelectMainGroup('cai-tao')}
                className={`w-full px-4 py-3 type-body font-medium rounded-lg border text-center flex items-center justify-center transition-colors ${
                  mainGroup === 'cai-tao'
                    ? 'bg-[#D4A853] text-[#1A130F] border-[#D4A853] font-semibold'
                    : 'bg-[#1A130F] text-white border-[#463529] hover:border-[#D4A853]'
                }`}
              >
                <span>Cải tạo</span>
              </button>
            </div>

            {styleMenuExpanded && (
              <div
                className="p-3.5 rounded-xl bg-[#1A130F] border border-[#463529] flex flex-wrap items-center gap-2.5"
                role="group"
                aria-label="Lọc phong cách kiến trúc"
              >
                {ARCH_STYLE_FILTERS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onChangeFilter(mainGroup, 'all', st.id)}
                    className={`px-3.5 py-2 type-body font-medium rounded-lg border text-left sm:whitespace-nowrap ${
                      archStyle === st.id
                        ? 'bg-[#D4A853] text-[#1A130F] border-[#D4A853] font-semibold'
                        : 'bg-[#241B15] text-white border-[#463529] hover:border-[#D4A853]'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            )}

            {serviceMenuExpanded && (
              <div
                className="p-3.5 rounded-xl bg-[#1A130F] border border-[#463529] flex flex-wrap items-center gap-2.5"
                role="group"
                aria-label="Lọc nhóm công trình dịch vụ"
              >
                {SERVICE_SUBCATEGORY_FILTERS.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => onChangeFilter('cong-trinh-dich-vu', sub.id, 'all')}
                    className={`px-3.5 py-2 type-body font-medium rounded-lg border text-left sm:whitespace-nowrap ${
                      subCategory === sub.id
                        ? 'bg-[#D4A853] text-[#1A130F] border-[#D4A853] font-semibold'
                        : 'bg-[#241B15] text-white border-[#463529] hover:border-[#D4A853]'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6 type-body text-white/90">
            <span>
              Đang hiển thị <strong className="font-mono-num text-[#D4A853]">{filtered.length}</strong> / {PROJECTS.length} công trình tiêu biểu
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[#D4A853] font-semibold hover:underline"
              >
                Xem tất cả
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-[#241B15] border border-[#463529] rounded-xl p-10 text-center space-y-4">
              <h2 className="type-heading font-bold text-[#D4A853]">
                Chưa có công trình công bố trùng khớp bộ lọc này
              </h2>
              <p className="type-body text-white max-w-md mx-auto">
                Một số dự án thực tế khách hàng yêu cầu bảo mật địa điểm. Bạn có thể đặt lại bộ lọc hoặc nhắn để KTS gửi mẫu hồ sơ nội bộ tương đương.
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2.5 border border-[#463529] type-body font-semibold rounded-lg text-white hover:bg-[#2D221B]"
                >
                  Xem tất cả dự án
                </button>
                <button
                  type="button"
                  onClick={onJumpToConsult}
                  className="px-4 py-2.5 bg-[#D4A853] text-[#1A130F] type-body font-semibold rounded-lg"
                >
                  Yêu cầu mẫu tương tự
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

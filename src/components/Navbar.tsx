import { useState } from 'react';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import type {
  ArchitecturalStyle,
  MainCategoryGroup,
  ServiceSubCategory,
} from '../types/domain';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onSelectProjectFilter: (
    mainGroup: MainCategoryGroup,
    subCategory?: ServiceSubCategory,
    archStyle?: ArchitecturalStyle
  ) => void;
  onOpenConsult: () => void;
}

const ARCH_STYLE_ITEMS: { id: ArchitecturalStyle; label: string }[] = [
  { id: 'co-dien', label: 'Cổ điển' },
  { id: 'hien-dai', label: 'Hiện đại' },
];

const SERVICE_SUB_ITEMS: { id: ServiceSubCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả công trình dịch vụ' },
  { id: 'dich-vu-fb', label: 'F&B: Cà phê, Nhà hàng' },
  {
    id: 'dich-vu-nghi-duong',
    label: 'Nghỉ dưỡng: Homestay, Khách sạn, Nội thất resort, Căn hộ Airbnb',
  },
  { id: 'dich-vu-khac', label: 'Kinh doanh khác (Nhà thuốc, Petshop...)' },
];

export function Navbar({
  currentPath,
  onNavigate,
  onSelectProjectFilter,
  onOpenConsult,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const [activeDesktopFlyout, setActiveDesktopFlyout] = useState<
    'none' | 'nha-pho' | 'biet-thu' | 'cong-trinh-dich-vu'
  >('none');
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState<
    'none' | 'nha-pho' | 'biet-thu' | 'cong-trinh-dich-vu'
  >('none');

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setProjectsDropdownOpen(false);
    setActiveDesktopFlyout('none');
    if (path === '/du-an') {
      onSelectProjectFilter('all', 'all', 'all');
      return;
    }
    onNavigate(path);
  };

  const handlePickProjectCategory = (
    mainGroup: MainCategoryGroup,
    subCategory: ServiceSubCategory = 'all',
    archStyle: ArchitecturalStyle = 'all'
  ) => {
    setProjectsDropdownOpen(false);
    setActiveDesktopFlyout('none');
    setMobileMenuOpen(false);
    onSelectProjectFilter(mainGroup, subCategory, archStyle);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#1A130F]/95 backdrop-blur-sm border-b border-[#463529]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 lg:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="type-heading font-bold tracking-tight text-[#D4A853] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded"
        >
          VỪA TÚI STUDIO
        </a>

        {/* Zone 2: Desktop Navigation with Hover/Touch Vertical Dropdown for Dự án */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-7 type-body font-medium text-white"
        >
          <a
            href="/dich-vu"
            onClick={(e) => handleLinkClick(e, '/dich-vu')}
            className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              currentPath === '/dich-vu'
                ? 'border-[#D4A853] text-[#D4A853] font-semibold'
                : 'border-transparent hover:border-[#7A5D47] hover:text-[#D4A853]'
            }`}
          >
            Dịch vụ
          </a>

          {/* Dự án Dropdown Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setProjectsDropdownOpen(true)}
            onMouseLeave={() => {
              setProjectsDropdownOpen(false);
              setActiveDesktopFlyout('none');
            }}
          >
            <a
              href="/du-an"
              aria-expanded={projectsDropdownOpen}
              aria-haspopup="true"
              onClick={(e) => handleLinkClick(e, '/du-an')}
              className={`py-1 inline-flex items-center gap-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                currentPath === '/du-an'
                  ? 'border-[#D4A853] text-[#D4A853] font-semibold'
                  : 'border-transparent hover:border-[#7A5D47] hover:text-[#D4A853]'
              }`}
            >
              <span>Dự án</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  projectsDropdownOpen ? 'rotate-180 text-[#D4A853]' : ''
                }`}
              />
            </a>

            {/* Vertical Slide-Down Menu ("sổ dọc xuống") */}
            <div
              role="menu"
              aria-label="Danh mục dự án"
              className={`absolute left-0 lg:-left-10 xl:left-0 top-full pt-2 w-60 xl:w-64 transition-all duration-200 origin-top ${
                projectsDropdownOpen
                  ? 'opacity-100 translate-y-0 pointer-events-auto visible z-20'
                  : 'opacity-0 -translate-y-2 pointer-events-none invisible'
              }`}
            >
              <div className="bg-[#241B15] border border-[#463529] rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                <button
                  type="button"
                  role="menuitem"
                  onMouseEnter={() => setActiveDesktopFlyout('none')}
                  onClick={() => handlePickProjectCategory('all', 'all', 'all')}
                  className="w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium text-white hover:bg-[#2D221B] hover:text-[#D4A853] transition-colors"
                >
                  Tất cả công trình
                </button>

                {/* Nhà phố with Cổ điển / Hiện đại Horizontal Flyout */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDesktopFlyout('nha-pho')}
                  onMouseLeave={() => setActiveDesktopFlyout('none')}
                >
                  <button
                    type="button"
                    role="menuitem"
                    aria-expanded={activeDesktopFlyout === 'nha-pho'}
                    aria-haspopup="true"
                    onClick={() => handlePickProjectCategory('nha-pho', 'all', 'all')}
                    className={`w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium flex items-center justify-between gap-2 transition-colors ${
                      activeDesktopFlyout === 'nha-pho'
                        ? 'bg-[#D4A853] text-[#1A130F] font-semibold'
                        : 'text-white hover:bg-[#2D221B] hover:text-[#D4A853]'
                    }`}
                  >
                    <span>Nhà phố</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>

                  <div
                    role="menu"
                    aria-label="Phong cách nhà phố"
                    className={`absolute left-full top-0 pl-2 w-60 transition-all duration-200 origin-left ${
                      activeDesktopFlyout === 'nha-pho'
                        ? 'opacity-100 translate-x-0 pointer-events-auto visible z-20'
                        : 'opacity-0 -translate-x-2 pointer-events-none invisible'
                    }`}
                  >
                    <div className="bg-[#241B15] border border-[#463529] rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handlePickProjectCategory('nha-pho', 'all', 'all')}
                        className="w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium text-white bg-[#1A130F] border border-[#463529] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors"
                      >
                        Tất cả nhà phố
                      </button>
                      {ARCH_STYLE_ITEMS.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          role="menuitem"
                          onClick={() => handlePickProjectCategory('nha-pho', 'all', st.id)}
                          className="w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium text-white bg-[#1A130F] border border-[#463529] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors"
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Biệt thự with Cổ điển / Hiện đại Horizontal Flyout */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDesktopFlyout('biet-thu')}
                  onMouseLeave={() => setActiveDesktopFlyout('none')}
                >
                  <button
                    type="button"
                    role="menuitem"
                    aria-expanded={activeDesktopFlyout === 'biet-thu'}
                    aria-haspopup="true"
                    onClick={() => handlePickProjectCategory('biet-thu', 'all', 'all')}
                    className={`w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium flex items-center justify-between gap-2 transition-colors ${
                      activeDesktopFlyout === 'biet-thu'
                        ? 'bg-[#D4A853] text-[#1A130F] font-semibold'
                        : 'text-white hover:bg-[#2D221B] hover:text-[#D4A853]'
                    }`}
                  >
                    <span>Biệt thự</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>

                  <div
                    role="menu"
                    aria-label="Phong cách biệt thự"
                    className={`absolute left-full top-0 pl-2 w-60 transition-all duration-200 origin-left ${
                      activeDesktopFlyout === 'biet-thu'
                        ? 'opacity-100 translate-x-0 pointer-events-auto visible z-20'
                        : 'opacity-0 -translate-x-2 pointer-events-none invisible'
                    }`}
                  >
                    <div className="bg-[#241B15] border border-[#463529] rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handlePickProjectCategory('biet-thu', 'all', 'all')}
                        className="w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium text-white bg-[#1A130F] border border-[#463529] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors"
                      >
                        Tất cả biệt thự
                      </button>
                      {ARCH_STYLE_ITEMS.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          role="menuitem"
                          onClick={() => handlePickProjectCategory('biet-thu', 'all', st.id)}
                          className="w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium text-white bg-[#1A130F] border border-[#463529] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors"
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Công trình dịch vụ with Horizontal Slide-Out Flyout ("thanh ngang sổ ra") */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDesktopFlyout('cong-trinh-dich-vu')}
                  onMouseLeave={() => setActiveDesktopFlyout('none')}
                >
                  <button
                    type="button"
                    role="menuitem"
                    aria-expanded={activeDesktopFlyout === 'cong-trinh-dich-vu'}
                    aria-haspopup="true"
                    onClick={() => handlePickProjectCategory('cong-trinh-dich-vu', 'all', 'all')}
                    className={`w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium flex items-center justify-between gap-2 transition-colors ${
                      activeDesktopFlyout === 'cong-trinh-dich-vu'
                        ? 'bg-[#D4A853] text-[#1A130F] font-semibold'
                        : 'text-white hover:bg-[#2D221B] hover:text-[#D4A853]'
                    }`}
                  >
                    <span>Công trình dịch vụ</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>

                  {/* Horizontal Flyout Bars */}
                  <div
                    role="menu"
                    aria-label="Chi tiết công trình dịch vụ"
                    className={`absolute left-full top-0 pl-2 w-[310px] xl:w-[370px] transition-all duration-200 origin-left ${
                      activeDesktopFlyout === 'cong-trinh-dich-vu'
                        ? 'opacity-100 translate-x-0 pointer-events-auto visible z-20'
                        : 'opacity-0 -translate-x-2 pointer-events-none invisible'
                    }`}
                  >
                    <div className="bg-[#241B15] border border-[#463529] rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                      {SERVICE_SUB_ITEMS.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          role="menuitem"
                          onClick={() =>
                            handlePickProjectCategory('cong-trinh-dich-vu', sub.id, 'all')
                          }
                          className="w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium text-white bg-[#1A130F] border border-[#463529] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onMouseEnter={() => setActiveDesktopFlyout('none')}
                  onClick={() => handlePickProjectCategory('cai-tao', 'all', 'all')}
                  className="w-full px-3.5 py-2.5 rounded-lg text-left type-body font-medium text-white hover:bg-[#2D221B] hover:text-[#D4A853] transition-colors"
                >
                  Cải tạo
                </button>
              </div>
            </div>
          </div>

          <a
            href="/ve-chung-toi"
            onClick={(e) => handleLinkClick(e, '/ve-chung-toi')}
            className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              currentPath === '/ve-chung-toi'
                ? 'border-[#D4A853] text-[#D4A853] font-semibold'
                : 'border-transparent hover:border-[#7A5D47] hover:text-[#D4A853]'
            }`}
          >
            Về chúng tôi
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsult}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 type-body font-semibold text-[#1A130F] bg-[#D4A853] hover:bg-[#E2BA6B] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D4A853]"
          >
            Liên hệ Kiến trúc sư
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#463529] text-white hover:bg-[#241B15]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#463529] bg-[#241B15] px-4 pt-4 pb-6 space-y-3 max-h-[calc(100dvh-7.5rem)] overflow-y-auto">
          <div className="space-y-1.5">
            <a
              href="/dich-vu"
              onClick={(e) => handleLinkClick(e, '/dich-vu')}
              className={`block px-3.5 py-2.5 rounded-lg type-body font-medium ${
                currentPath === '/dich-vu'
                  ? 'bg-[#2D221B] text-[#D4A853] font-semibold border border-[#D4A853]/40'
                  : 'text-white hover:bg-[#2D221B]'
              }`}
            >
              Dịch vụ
            </a>

            {/* Mobile Dự án Accordion */}
            <div className="rounded-lg border border-[#463529] bg-[#1A130F] overflow-hidden">
              <button
                type="button"
                aria-expanded={mobileProjectsOpen}
                onClick={() => setMobileProjectsOpen((prev) => !prev)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between type-body font-semibold text-[#D4A853]"
              >
                <span>Dự án</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileProjectsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileProjectsOpen && (
                <div className="px-2 pb-2 space-y-1.5 border-t border-[#463529] pt-2">
                  <button
                    type="button"
                    onClick={() => handlePickProjectCategory('all', 'all', 'all')}
                    className="w-full px-3 py-2 rounded-lg text-left type-body text-white hover:bg-[#241B15]"
                  >
                    Tất cả công trình
                  </button>

                  <div className="rounded-lg bg-[#241B15] border border-[#463529] overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={mobileSubOpen === 'nha-pho'}
                      onClick={() =>
                        setMobileSubOpen((prev) => (prev === 'nha-pho' ? 'none' : 'nha-pho'))
                      }
                      className="w-full px-3 py-2 flex items-center justify-between text-left type-body font-medium text-[#D4A853]"
                    >
                      <span>Nhà phố</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileSubOpen === 'nha-pho' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {mobileSubOpen === 'nha-pho' && (
                      <div className="px-2 pb-2 space-y-1 border-t border-[#463529] pt-2">
                        <button
                          type="button"
                          onClick={() => handlePickProjectCategory('nha-pho', 'all', 'all')}
                          className="w-full px-3 py-2 rounded-lg text-left type-body text-white bg-[#1A130F] border border-[#463529]"
                        >
                          Tất cả nhà phố
                        </button>
                        {ARCH_STYLE_ITEMS.map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => handlePickProjectCategory('nha-pho', 'all', st.id)}
                            className="w-full px-3 py-2 rounded-lg text-left type-body text-white bg-[#1A130F] border border-[#463529]"
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-lg bg-[#241B15] border border-[#463529] overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={mobileSubOpen === 'biet-thu'}
                      onClick={() =>
                        setMobileSubOpen((prev) => (prev === 'biet-thu' ? 'none' : 'biet-thu'))
                      }
                      className="w-full px-3 py-2 flex items-center justify-between text-left type-body font-medium text-[#D4A853]"
                    >
                      <span>Biệt thự</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileSubOpen === 'biet-thu' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {mobileSubOpen === 'biet-thu' && (
                      <div className="px-2 pb-2 space-y-1 border-t border-[#463529] pt-2">
                        <button
                          type="button"
                          onClick={() => handlePickProjectCategory('biet-thu', 'all', 'all')}
                          className="w-full px-3 py-2 rounded-lg text-left type-body text-white bg-[#1A130F] border border-[#463529]"
                        >
                          Tất cả biệt thự
                        </button>
                        {ARCH_STYLE_ITEMS.map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => handlePickProjectCategory('biet-thu', 'all', st.id)}
                            className="w-full px-3 py-2 rounded-lg text-left type-body text-white bg-[#1A130F] border border-[#463529]"
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-lg bg-[#241B15] border border-[#463529] overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={mobileSubOpen === 'cong-trinh-dich-vu'}
                      onClick={() =>
                        setMobileSubOpen((prev) =>
                          prev === 'cong-trinh-dich-vu' ? 'none' : 'cong-trinh-dich-vu'
                        )
                      }
                      className="w-full px-3 py-2 flex items-center justify-between text-left type-body font-medium text-[#D4A853]"
                    >
                      <span>Công trình dịch vụ</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileSubOpen === 'cong-trinh-dich-vu' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {mobileSubOpen === 'cong-trinh-dich-vu' && (
                      <div className="px-2 pb-2 space-y-1 border-t border-[#463529] pt-2">
                        {SERVICE_SUB_ITEMS.map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() =>
                              handlePickProjectCategory('cong-trinh-dich-vu', sub.id, 'all')
                            }
                            className="w-full px-3 py-2 rounded-lg text-left type-body text-white bg-[#1A130F] border border-[#463529]"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePickProjectCategory('cai-tao', 'all', 'all')}
                    className="w-full px-3 py-2 rounded-lg text-left type-body text-white hover:bg-[#241B15]"
                  >
                    Cải tạo
                  </button>
                </div>
              )}
            </div>

            <a
              href="/ve-chung-toi"
              onClick={(e) => handleLinkClick(e, '/ve-chung-toi')}
              className={`block px-3.5 py-2.5 rounded-lg type-body font-medium ${
                currentPath === '/ve-chung-toi'
                  ? 'bg-[#2D221B] text-[#D4A853] font-semibold border border-[#D4A853]/40'
                  : 'text-white hover:bg-[#2D221B]'
              }`}
            >
              Về chúng tôi
            </a>

            <a
              href="/cam-nang"
              onClick={(e) => handleLinkClick(e, '/cam-nang')}
              className={`block px-3.5 py-2.5 rounded-lg type-body font-medium ${
                currentPath === '/cam-nang'
                  ? 'bg-[#2D221B] text-[#D4A853] font-semibold border border-[#D4A853]/40'
                  : 'text-white hover:bg-[#2D221B]'
              }`}
            >
              Cẩm nang
            </a>

            <a
              href="/lien-he"
              onClick={(e) => handleLinkClick(e, '/lien-he')}
              className={`block px-3.5 py-2.5 rounded-lg type-body font-medium ${
                currentPath === '/lien-he'
                  ? 'bg-[#2D221B] text-[#D4A853] font-semibold border border-[#D4A853]/40'
                  : 'text-white hover:bg-[#2D221B]'
              }`}
            >
              Liên hệ
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenConsult();
            }}
            className="w-full py-3 px-4 bg-[#D4A853] text-[#1A130F] type-body font-semibold rounded-lg"
          >
            Liên hệ Kiến trúc sư
          </button>
        </div>
      )}
    </header>
  );
}

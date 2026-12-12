import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { HomePage } from './pages/HomePage';
import { SituationLandingPage } from './pages/SituationLandingPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { GuidesPage } from './pages/GuidesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { getSituationByPath } from './data/situations';
import type {
  ArchitecturalStyle,
  MainCategoryGroup,
  ProjectCaseStudy,
  ServiceSubCategory,
  ShopCategory,
  SituationId,
} from './types/domain';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'VỪA TÚI STUDIO — Mở shop đẹp, Vốn vừa túi | Thiết kế & Setup cửa hàng',
  '/mo-cua-hang-dau-tien': 'Mở cửa hàng đầu tiên từ A–Z | VỪA TÚI STUDIO',
  '/cai-tao-cua-hang': 'Cải tạo cửa hàng ít gián đoạn | VỪA TÚI STUDIO',
  '/chuyen-mat-bang': 'Chuyển mặt bằng & tái sử dụng nội thất | VỪA TÚI STUDIO',
  '/mo-them-diem-ban': 'Mở thêm điểm bán chuẩn nhận diện | VỪA TÚI STUDIO',
  '/dich-vu': 'Dịch vụ thiết kế - thi công kiến trúc | VỪA TÚI STUDIO',
  '/du-an': 'Dự án thực tế & Bài học thiết kế | VỪA TÚI STUDIO',
  '/cam-nang': 'Cẩm nang mở shop & Checklist thực tế | VỪA TÚI STUDIO',
  '/ve-chung-toi': 'Về chúng tôi & Đội ngũ Kiến trúc sư | VỪA TÚI STUDIO',
  '/lien-he': 'Nhận tư vấn & Đặt lịch khảo sát | VỪA TÚI STUDIO',
  '/chinh-sach-bao-mat': 'Chính sách bảo mật dữ liệu | VỪA TÚI STUDIO',
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [projectFilter, setProjectFilter] = useState<{
    mainGroup: MainCategoryGroup;
    subCategory: ServiceSubCategory;
    archStyle: ArchitecturalStyle;
  }>({
    mainGroup: 'all',
    subCategory: 'all',
    archStyle: 'all',
  });

  const [leadPreset, setLeadPreset] = useState<{
    situation: SituationId;
    category: ShopCategory;
    note: string;
    projectRef?: string;
  }>({
    situation: 'mo-lan-dau',
    category: 'dich-vu-fb',
    note: '',
  });

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      ROUTE_TITLES[currentPath] ??
      'VỪA TÚI STUDIO — Thiết kế, Thi công Giá vừa túi';
  }, [currentPath]);

  const navigate = useCallback((path: string) => {
    if (path !== window.location.pathname) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectProjectFilter = useCallback(
    (
      mainGroup: MainCategoryGroup,
      subCategory: ServiceSubCategory = 'all',
      archStyle: ArchitecturalStyle = 'all'
    ) => {
      setProjectFilter({ mainGroup, subCategory, archStyle });
      navigate('/du-an');
    },
    [navigate]
  );

  const jumpToConsult = useCallback(
    (preset?: {
      situation?: SituationId;
      category?: ShopCategory;
      note?: string;
      projectRef?: string;
    }) => {
      if (preset) {
        setLeadPreset((prev) => ({
          situation: preset.situation ?? prev.situation,
          category: preset.category ?? prev.category,
          note: preset.note ?? prev.note,
          projectRef: preset.projectRef ?? prev.projectRef,
        }));
      }

      const homeForm = document.getElementById('home-lead-form');
      if (currentPath === '/' && homeForm) {
        homeForm.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const activeSituation = getSituationByPath(currentPath);
      if (activeSituation) {
        const sitForm = document.getElementById(`lead-form-${activeSituation.id}`);
        if (sitForm) {
          sitForm.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }

      navigate('/lien-he');
    },
    [currentPath, navigate]
  );

  const handleSetupSimilar = useCallback(
    (project: ProjectCaseStudy) => {
      setSelectedProject(null);
      setLeadPreset({
        situation: project.situation,
        category: project.category,
        note: `Muốn nhận phương án thiết kế – thi công cho công trình theo định hướng mẫu "${project.title}" (${project.areaSqm}m², hoàn thành ${project.completionYear}, mức đầu tư ${project.budgetDisplay}).`,
        projectRef: project.title,
      });
      navigate('/lien-he');
    },
    [navigate]
  );

  const situationMatch = getSituationByPath(currentPath);

  const renderPage = () => {
    if (situationMatch) {
      return (
        <SituationLandingPage
          situation={situationMatch}
          onNavigate={navigate}
          onSelectProject={setSelectedProject}
        />
      );
    }

    switch (currentPath) {
      case '/dich-vu':
        return (
          <ServicesPage
            onNavigate={navigate}
            onJumpToConsult={(note) => jumpToConsult(note ? { note } : undefined)}
          />
        );
      case '/du-an':
        return (
          <ProjectsPage
            mainGroup={projectFilter.mainGroup}
            subCategory={projectFilter.subCategory}
            archStyle={projectFilter.archStyle}
            onChangeFilter={(mainGroup, subCategory = 'all', archStyle = 'all') =>
              setProjectFilter({ mainGroup, subCategory, archStyle })
            }
            onSelectProject={setSelectedProject}
            onJumpToConsult={() => jumpToConsult()}
          />
        );
      case '/ve-chung-toi':
        return (
          <AboutPage
            onNavigate={navigate}
            onJumpToConsult={() => jumpToConsult()}
          />
        );
      case '/cam-nang':
        return (
          <GuidesPage
            onNavigate={navigate}
            onJumpToConsult={(sit) => jumpToConsult({ situation: sit })}
          />
        );
      case '/lien-he':
        return <ContactPage leadPreset={leadPreset} onNavigate={navigate} />;
      case '/chinh-sach-bao-mat':
        return <PrivacyPage onNavigate={navigate} />;
      case '/':
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onSelectProject={setSelectedProject}
            onJumpToConsult={jumpToConsult}
            leadPreset={leadPreset}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1A130F] text-white type-body">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onSelectProjectFilter={handleSelectProjectFilter}
        onOpenConsult={() => jumpToConsult()}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      <StickyMobileBar onOpenConsult={() => jumpToConsult()} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSetupSimilar={handleSetupSimilar}
      />
    </div>
  );
}

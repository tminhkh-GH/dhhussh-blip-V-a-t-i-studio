import type {
  ArchitecturalStyle,
  MainCategoryGroup,
  ProjectCaseStudy,
  ServiceSubCategory,
  ShopCategory,
  SituationId,
} from '../types/domain';

export function isServiceCategory(category: ShopCategory): boolean {
  return (
    category === 'dich-vu-fb' ||
    category === 'dich-vu-nghi-duong' ||
    category === 'dich-vu-khac'
  );
}

export function filterProjects(
  projects: ProjectCaseStudy[],
  filters: {
    mainGroup?: MainCategoryGroup;
    subCategory?: ServiceSubCategory;
    archStyle?: ArchitecturalStyle;
    category?: ShopCategory | 'all';
    situation: SituationId | 'all';
  }
): ProjectCaseStudy[] {
  return projects.filter((project) => {
    let matchCategory = true;

    if (filters.category && filters.category !== 'all') {
      matchCategory = project.category === filters.category;
    } else if (filters.mainGroup && filters.mainGroup !== 'all') {
      if (filters.mainGroup === 'nha-pho' || filters.mainGroup === 'biet-thu') {
        const matchesMain = project.category === filters.mainGroup;
        if (filters.archStyle && filters.archStyle !== 'all') {
          matchCategory = matchesMain && project.archStyle === filters.archStyle;
        } else {
          matchCategory = matchesMain;
        }
      } else if (filters.mainGroup === 'cai-tao') {
        matchCategory = project.category === 'cai-tao';
      } else if (filters.mainGroup === 'cong-trinh-dich-vu') {
        if (filters.subCategory && filters.subCategory !== 'all') {
          matchCategory = project.category === filters.subCategory;
        } else {
          matchCategory = isServiceCategory(project.category);
        }
      }
    }

    const matchSituation =
      filters.situation === 'all' || project.situation === filters.situation;

    return matchCategory && matchSituation;
  });
}

export function getRelatedProjectsBySituation(
  projects: ProjectCaseStudy[],
  situation: SituationId,
  limit = 3
): ProjectCaseStudy[] {
  const exact = projects.filter((p) => p.situation === situation);
  if (exact.length >= limit) {
    return exact.slice(0, limit);
  }
  const rest = projects.filter((p) => p.situation !== situation);
  return [...exact, ...rest].slice(0, limit);
}

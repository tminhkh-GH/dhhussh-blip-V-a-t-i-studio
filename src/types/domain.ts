export type SituationId =
  | 'mo-lan-dau'
  | 'cai-tao'
  | 'chuyen-mat-bang'
  | 'mo-them-diem-ban';

export type ShopCategory =
  | 'nha-pho'
  | 'biet-thu'
  | 'dich-vu-fb'
  | 'dich-vu-nghi-duong'
  | 'dich-vu-khac'
  | 'cai-tao';

export type MainCategoryGroup =
  | 'all'
  | 'nha-pho'
  | 'biet-thu'
  | 'cong-trinh-dich-vu'
  | 'cai-tao';

export type ServiceSubCategory =
  | 'all'
  | 'dich-vu-fb'
  | 'dich-vu-nghi-duong'
  | 'dich-vu-khac';

export type ArchitecturalStyle = 'all' | 'co-dien' | 'hien-dai';

export type InvestmentTier = 'tiet-kiem' | 'can-bang' | 'chuan-hoa';

export type BudgetBand = 'duoi-100' | '100-300' | 'tren-300' | 'chua-ro';

export type TimelineOption = 'ngay-thang-nay' | '1-3-thang' | 'dang-tim-mat-bang';

export type PreferredChannel = 'zalo' | 'phone';

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: ShopCategory;
  categoryLabel: string;
  archStyle?: 'co-dien' | 'hien-dai';
  situation: SituationId;
  situationLabel: string;
  areaSqm: number;
  budgetActualMillion: number;
  budgetDisplay: string;
  durationDays: number;
  completionYear: number;
  scopeItems: string[];
  imageUrl: string;
  beforeNote: string;
  duringNote: string;
  afterResult: string;
  functionalSolution: string;
  lessonLearned: string;
  clientQuote?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface LeadFormInput {
  fullName: string;
  phoneOrZalo: string;
  preferredChannel: PreferredChannel;
  situation?: SituationId;
  category: ShopCategory;
  city: string;
  areaSqm: string;
  spaceStatus: 'da-co-mat-bang' | 'dang-xem-mat-bang' | 'chua-co';
  budgetBand: BudgetBand;
  timeline: TimelineOption;
  note: string;
  source?: string;
  projectRef?: string;
  consentAccepted: boolean;
}

export interface LeadValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof LeadFormInput, string>>;
}

import type { InvestmentTier, ShopCategory, SituationId } from '../types/domain';

export interface BudgetLineItem {
  key: string;
  label: string;
  percent: number;
  minMillion: number;
  maxMillion: number;
  priorityNote: string;
}

export interface BudgetEstimateResult {
  areaSqm: number;
  totalMinMillion: number;
  totalMaxMillion: number;
  costPerSqmMinMillion: number;
  costPerSqmMaxMillion: number;
  estimatedDays: number;
  lineItems: BudgetLineItem[];
  savingTips: string[];
}

const BASE_RATE_PER_SQM: Record<ShopCategory, { min: number; max: number }> = {
  'nha-pho': { min: 3.0, max: 4.5 },
  'biet-thu': { min: 4.2, max: 6.2 },
  'dich-vu-fb': { min: 3.4, max: 5.0 },
  'dich-vu-nghi-duong': { min: 3.6, max: 5.4 },
  'dich-vu-khac': { min: 2.6, max: 3.8 },
  'cai-tao': { min: 2.2, max: 3.4 },
};

const SITUATION_MULTIPLIER: Record<SituationId, number> = {
  'mo-lan-dau': 1.0,
  'cai-tao': 0.72,
  'chuyen-mat-bang': 0.8,
  'mo-them-diem-ban': 0.94,
};

const TIER_MULTIPLIER: Record<InvestmentTier, number> = {
  'tiet-kiem': 0.82,
  'can-bang': 1.0,
  'chuan-hoa': 1.24,
};

interface AllocationSplit {
  design: number;
  renovation: number;
  furniture: number;
  lightingSignage: number;
  contingency: number;
}

const ALLOCATION_BY_SITUATION: Record<SituationId, AllocationSplit> = {
  'mo-lan-dau': {
    design: 8,
    renovation: 27,
    furniture: 40,
    lightingSignage: 17,
    contingency: 8,
  },
  'cai-tao': {
    design: 7,
    renovation: 33,
    furniture: 34,
    lightingSignage: 18,
    contingency: 8,
  },
  'chuyen-mat-bang': {
    design: 7,
    renovation: 35,
    furniture: 31,
    lightingSignage: 19,
    contingency: 8,
  },
  'mo-them-diem-ban': {
    design: 6,
    renovation: 28,
    furniture: 42,
    lightingSignage: 16,
    contingency: 8,
  },
};

function roundOneDecimal(val: number): number {
  return Math.round(val * 10) / 10;
}

export function calculateBudgetEstimate(params: {
  situation: SituationId;
  category: ShopCategory;
  areaSqm: number;
  tier: InvestmentTier;
}): BudgetEstimateResult {
  const safeArea = Math.max(12, Math.min(300, Math.round(params.areaSqm)));
  const base = BASE_RATE_PER_SQM[params.category];
  const sitMul = SITUATION_MULTIPLIER[params.situation];
  const tierMul = TIER_MULTIPLIER[params.tier];

  // Small economies of scale above 50m2
  const scaleFactor = safeArea > 50 ? 0.92 : safeArea < 25 ? 1.08 : 1.0;

  const costPerSqmMin = roundOneDecimal(base.min * sitMul * tierMul * scaleFactor);
  const costPerSqmMax = roundOneDecimal(base.max * sitMul * tierMul * scaleFactor);

  const totalMinMillion = Math.round(costPerSqmMin * safeArea);
  const totalMaxMillion = Math.round(costPerSqmMax * safeArea);

  const split = ALLOCATION_BY_SITUATION[params.situation];

  const makeLine = (key: string, label: string, percent: number, priorityNote: string): BudgetLineItem => ({
    key,
    label,
    percent,
    minMillion: Math.round((totalMinMillion * percent) / 100),
    maxMillion: Math.round((totalMaxMillion * percent) / 100),
    priorityNote,
  });

  const lineItems: BudgetLineItem[] = [
    makeLine(
      'design',
      'Khảo sát, thiết kế 2D/3D & hồ sơ bóc tách',
      split.design,
      'Khóa mặt bằng công năng và dự toán chi tiết trước khi gọi thợ'
    ),
    makeLine(
      'renovation',
      'Cải tạo mặt bằng, điện nước & trần sàn',
      split.renovation,
      'Ưu tiên hạ tầng an toàn, đi dây gọn, giữ lại nền/trần còn tốt'
    ),
    makeLine(
      'furniture',
      'Quầy thu ngân, kệ trưng bày & nội thất',
      split.furniture,
      'Thiết kế dạng module tháo lắp để dễ nâng cấp hoặc di dời về sau'
    ),
    makeLine(
      'lightingSignage',
      'Chiếu sáng bán hàng & mặt tiền biển hiệu',
      split.lightingSignage,
      'Tập trung ánh sáng rọi điểm sản phẩm và biển hiệu dễ nhận diện từ 15m'
    ),
    makeLine(
      'contingency',
      'Quỹ dự phòng phát sinh kiểm soát',
      split.contingency,
      'Giữ tách bạch để không thâm hụt vốn vận hành tháng khai trương'
    ),
  ];

  const baseDays = params.situation === 'cai-tao' ? 11 : params.situation === 'chuyen-mat-bang' ? 13 : 16;
  const areaDays = Math.ceil(safeArea / 18);
  const estimatedDays = baseDays + areaDays;

  const savingTips = getSavingTips(params.situation, params.category);

  return {
    areaSqm: safeArea,
    totalMinMillion,
    totalMaxMillion,
    costPerSqmMinMillion: costPerSqmMin,
    costPerSqmMaxMillion: costPerSqmMax,
    estimatedDays,
    lineItems,
    savingTips,
  };
}

function getSavingTips(situation: SituationId, category: ShopCategory): string[] {
  const tips: string[] = [];
  if (situation === 'mo-lan-dau') {
    tips.push('Giữ nguyên kết cấu tường/trần thô nếu không thấm dột, dồn 40% ngân sách vào quầy kệ và ánh sáng trưng bày.');
    tips.push('Đóng quầy kệ dạng module rời thay vì xây cố định để bảo toàn giá trị khi cần mở rộng hoặc chuyển chỗ.');
  } else if (situation === 'cai-tao') {
    tips.push('Kiểm kê hạng mục giữ lại được (cửa kính, điều hòa, đường điện trục chính) trước khi phá dỡ.');
    tips.push('Thi công cuốn chiếu ban đêm hoặc theo 2 pha để cửa hàng vẫn bán online/tại chỗ, giảm thất thu.');
  } else if (situation === 'chuyen-mat-bang') {
    tips.push('Đo đạc kích thước đồ cũ từ mặt bằng trước để cắt ghép lại vừa khít mặt bằng mới, tiết kiệm 25–35% tiền gỗ.');
    tips.push('Lập kế hoạch di dời trong 48 giờ cuối sau khi phần điện nước tại điểm mới đã hoàn thiện.');
  } else {
    tips.push('Chuẩn hóa 3–4 kích thước kệ và vật liệu cốt lõi (Melamine/thép sơn tĩnh điện) để đặt xưởng giá sỉ cho nhiều điểm.');
    tips.push('Chỉ tùy biến phần mặt tiền và vị trí quầy theo hiện trạng, giữ nguyên logic vận hành của điểm bán đầu.');
  }

  if (category === 'nha-pho') {
    tips.push('Tối ưu trục giếng trời, hộp kỹ thuật và kích thước cửa tiêu chuẩn để kiểm soát chi phí hoàn thiện mặt tiền nhà phố.');
  } else if (category === 'biet-thu') {
    tips.push('Phân tách gói vật liệu hoàn thiện theo khu vực sinh hoạt chính và khu phụ trợ giúp giữ tổng mức đầu tư biệt thự ổn định.');
  } else if (category === 'dich-vu-fb') {
    tips.push('Bố trí đường cấp thoát nước quầy pha chế/bếp gọn một trục để tránh đục nền tốn kém và dễ bảo trì.');
  } else if (category === 'dich-vu-nghi-duong') {
    tips.push('Chọn đồ nội thất module đồng bộ cho nhiều phòng (Homestay, Khách sạn, Airbnb) để hưởng chiết khấu xưởng 15–20%.');
  } else if (category === 'cai-tao') {
    tips.push('Đánh giá kỹ kết cấu và hệ thống điện nước âm tường để tận dụng tối đa hạng mục còn tốt, tránh đập phá tràn lan.');
  } else {
    tips.push('Ưu tiên hệ tủ kệ chuẩn kích thước sản phẩm (Nhà thuốc, Petshop) kết hợp đèn rọi CRI > 90 thay cho vách ốp cầu kỳ.');
  }

  return tips;
}

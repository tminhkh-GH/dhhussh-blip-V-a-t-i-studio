import type { LeadFormInput, LeadValidationResult } from '../types/domain';

export function normalizeVietnamesePhone(raw: string): string {
  return raw.replace(/[\s.\-()]/g, '').trim();
}

export function isValidVietnamesePhone(raw: string): boolean {
  const cleaned = normalizeVietnamesePhone(raw);
  // Matches 0xxxxxxxxx (10 digits) or +84xxxxxxxxx (11-12 chars)
  return /^(0[35789]\d{8}|\+84[35789]\d{8})$/.test(cleaned);
}

export function validateLeadForm(input: LeadFormInput): LeadValidationResult {
  const errors: LeadValidationResult['errors'] = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Vui lòng nhập họ tên hoặc tên cửa hàng (tối thiểu 2 ký tự).';
  }

  if (!input.phoneOrZalo.trim()) {
    errors.phoneOrZalo = 'Vui lòng nhập số điện thoại hoặc Zalo để đội ngũ liên hệ.';
  } else if (!isValidVietnamesePhone(input.phoneOrZalo)) {
    errors.phoneOrZalo = 'Số điện thoại Việt Nam chưa đúng định dạng (ví dụ: 0903 123 456).';
  }

  if (!input.city.trim()) {
    errors.city = 'Vui lòng chọn hoặc nhập khu vực triển khai.';
  }

  if (input.areaSqm.trim()) {
    const parsedArea = Number(input.areaSqm);
    if (Number.isNaN(parsedArea) || parsedArea < 5 || parsedArea > 2000) {
      errors.areaSqm = 'Diện tích dự kiến hợp lệ từ 5 m² đến 2.000 m².';
    }
  }

  if (!input.consentAccepted) {
    errors.consentAccepted = 'Vui lòng xác nhận đồng ý để chúng tôi liên hệ tư vấn theo chính sách bảo mật.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type LeadPriorityTier = 'uu-tien-cao' | 'nuoi-duong' | 'ngoai-pham-vi';

const SUPPORTED_AREA_KEYWORDS = [
  'hồ chí minh',
  'tp.hcm',
  'hcm',
  'sài gòn',
  'hà nội',
  'đà nẵng',
  'bình dương',
  'đồng nai',
  'cần thơ',
  'hải phòng',
  'long an',
];

export function evaluateLeadReadiness(input: LeadFormInput): {
  tier: LeadPriorityTier;
  nextStepMessage: string;
  responseSla: string;
} {
  const cityLower = input.city.toLowerCase();
  const inPrimaryZone = SUPPORTED_AREA_KEYWORDS.some((kw) => cityLower.includes(kw));

  if (!inPrimaryZone && cityLower.includes('tỉnh khác')) {
    return {
      tier: 'ngoai-pham-vi',
      responseSla: 'Trong 24 giờ làm việc',
      nextStepMessage:
        'Khu vực của bạn nằm ngoài đội thi công trực tiếp, chúng tôi sẽ liên hệ tư vấn gói Thiết kế hồ sơ kỹ thuật & bóc tách dự toán để thợ địa phương thi công chuẩn xác.',
    };
  }

  if (
    input.spaceStatus === 'da-co-mat-bang' &&
    input.timeline !== 'dang-tim-mat-bang' &&
    input.budgetBand !== 'chua-ro'
  ) {
    return {
      tier: 'uu-tien-cao',
      responseSla: 'Trong 2 giờ làm việc',
      nextStepMessage:
        'Kiến trúc sư phụ trách sẽ gọi/nhắn Zalo xác minh hiện trạng và hẹn lịch khảo sát đo đạc thực tế cùng bảng dự toán sơ bộ.',
    };
  }

  return {
    tier: 'nuoi-duong',
    responseSla: 'Trong 4 giờ làm việc',
    nextStepMessage:
      'Chuyên viên tư vấn sẽ gửi checklist chuẩn bị mặt bằng, các mẫu dự toán tương đồng và đồng hành khi bạn chốt lịch triển khai.',
  };
}

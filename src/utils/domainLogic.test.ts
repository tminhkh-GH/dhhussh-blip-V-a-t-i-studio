import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBudgetEstimate } from './budgetCalculator';
import { isValidVietnamesePhone, validateLeadForm, evaluateLeadReadiness } from './leadValidation';
import { filterProjects, getRelatedProjectsBySituation } from './projectFilter';
import type { LeadFormInput, ProjectCaseStudy } from '../types/domain';

test('calculateBudgetEstimate sums line item percentages to 100% and clamps area', () => {
  const res = calculateBudgetEstimate({
    situation: 'mo-lan-dau',
    category: 'dich-vu-fb',
    areaSqm: 40,
    tier: 'can-bang',
  });

  const totalPercent = res.lineItems.reduce((sum, item) => sum + item.percent, 0);
  assert.equal(totalPercent, 100);
  assert.equal(res.areaSqm, 40);
  assert.ok(res.totalMinMillion < res.totalMaxMillion);
  assert.ok(res.savingTips.length >= 2);

  // Clamps very small areas safely
  const clamped = calculateBudgetEstimate({
    situation: 'cai-tao',
    category: 'dich-vu-khac',
    areaSqm: 2,
    tier: 'tiet-kiem',
  });
  assert.equal(clamped.areaSqm, 12);
});

test('renovation situation produces lower total cost than brand-new build for same space', () => {
  const brandNew = calculateBudgetEstimate({
    situation: 'mo-lan-dau',
    category: 'nha-pho',
    areaSqm: 60,
    tier: 'can-bang',
  });
  const renovation = calculateBudgetEstimate({
    situation: 'cai-tao',
    category: 'nha-pho',
    areaSqm: 60,
    tier: 'can-bang',
  });
  assert.ok(renovation.totalMaxMillion < brandNew.totalMaxMillion);

  const villa = calculateBudgetEstimate({
    situation: 'mo-lan-dau',
    category: 'biet-thu',
    areaSqm: 120,
    tier: 'chuan-hoa',
  });
  assert.ok(villa.totalMinMillion > brandNew.totalMinMillion);
});

test('Vietnamese phone validation and lead form validation work strictly', () => {
  assert.equal(isValidVietnamesePhone('0903 123 456'), true);
  assert.equal(isValidVietnamesePhone('+84912345678'), true);
  assert.equal(isValidVietnamesePhone('12345'), false);

  const invalidLead: LeadFormInput = {
    fullName: 'A',
    phoneOrZalo: '123',
    preferredChannel: 'zalo',
    category: 'nha-pho',
    city: '',
    areaSqm: '30',
    spaceStatus: 'da-co-mat-bang',
    budgetBand: '100-300',
    timeline: 'ngay-thang-nay',
    note: '',
    consentAccepted: false,
  };

  const v1 = validateLeadForm(invalidLead);
  assert.equal(v1.valid, false);
  assert.ok(v1.errors.fullName);
  assert.ok(v1.errors.phoneOrZalo);
  assert.ok(v1.errors.city);
  assert.ok(v1.errors.consentAccepted);

  const validLead: LeadFormInput = {
    ...invalidLead,
    fullName: 'Nguyễn Minh Tuấn',
    phoneOrZalo: '0908 456 789',
    city: 'TP.HCM',
    consentAccepted: true,
  };

  const v2 = validateLeadForm(validLead);
  assert.equal(v2.valid, true);
  assert.equal(evaluateLeadReadiness(validLead).tier, 'uu-tien-cao');
});

test('filterProjects supports 3 main categories, 3 service subcategories, and independent situation filter', () => {
  const sample: ProjectCaseStudy[] = [
    {
      id: '1',
      slug: 'p1',
      title: 'Nhà phố Bình Thạnh',
      location: 'Bình Thạnh',
      category: 'nha-pho',
      categoryLabel: 'Nhà phố · Hiện đại',
      archStyle: 'hien-dai',
      situation: 'mo-lan-dau',
      situationLabel: 'Mở lần đầu',
      areaSqm: 72,
      budgetActualMillion: 290,
      budgetDisplay: 'Từ 290 triệu VNĐ',
      durationDays: 24,
      completionYear: 2025,
      scopeItems: ['Thiết kế', 'Thi công'],
      imageUrl: '/x.jpg',
      beforeNote: '',
      duringNote: '',
      afterResult: '',
      functionalSolution: '',
      lessonLearned: '',
    },
    {
      id: '2',
      slug: 'p2',
      title: 'Biệt thự Thủ Đức',
      location: 'Thủ Đức',
      category: 'biet-thu',
      categoryLabel: 'Biệt thự · Cổ điển',
      archStyle: 'co-dien',
      situation: 'mo-lan-dau',
      situationLabel: 'Mở lần đầu',
      areaSqm: 165,
      budgetActualMillion: 800,
      budgetDisplay: 'Từ 800 triệu VNĐ',
      durationDays: 42,
      completionYear: 2026,
      scopeItems: ['Thiết kế', 'Nội thất'],
      imageUrl: '/v.jpg',
      beforeNote: '',
      duringNote: '',
      afterResult: '',
      functionalSolution: '',
      lessonLearned: '',
    },
    {
      id: '3',
      slug: 'p3',
      title: 'Lại Café',
      location: 'Q3',
      category: 'dich-vu-fb',
      categoryLabel: 'F&B',
      situation: 'mo-lan-dau',
      situationLabel: 'Mở lần đầu',
      areaSqm: 38,
      budgetActualMillion: 165,
      budgetDisplay: 'Từ 165 triệu VNĐ',
      durationDays: 18,
      completionYear: 2025,
      scopeItems: ['Thiết kế', 'Thi công'],
      imageUrl: '/y.jpg',
      beforeNote: '',
      duringNote: '',
      afterResult: '',
      functionalSolution: '',
      lessonLearned: '',
    },
    {
      id: '4',
      slug: 'p4',
      title: 'Mây Homestay',
      location: 'Đà Lạt',
      category: 'dich-vu-nghi-duong',
      categoryLabel: 'Nghỉ dưỡng',
      situation: 'cai-tao',
      situationLabel: 'Cải tạo',
      areaSqm: 68,
      budgetActualMillion: 230,
      budgetDisplay: 'Từ 230 triệu VNĐ',
      durationDays: 20,
      completionYear: 2025,
      scopeItems: ['Cải tạo'],
      imageUrl: '/z.jpg',
      beforeNote: '',
      duringNote: '',
      afterResult: '',
      functionalSolution: '',
      lessonLearned: '',
    },
    {
      id: '5',
      slug: 'p5',
      title: 'Nhà thuốc Minh An',
      location: 'Tân Bình',
      category: 'dich-vu-khac',
      categoryLabel: 'Kinh doanh khác',
      situation: 'mo-them-diem-ban',
      situationLabel: 'Mở thêm điểm bán',
      areaSqm: 36,
      budgetActualMillion: 120,
      budgetDisplay: 'Từ 120 triệu VNĐ',
      durationDays: 13,
      completionYear: 2025,
      scopeItems: ['Thiết kế', 'Kệ'],
      imageUrl: '/w.jpg',
      beforeNote: '',
      duringNote: '',
      afterResult: '',
      functionalSolution: '',
      lessonLearned: '',
    },
    {
      id: '6',
      slug: 'p6',
      title: 'Cải tạo nhà phố Tân Phú',
      location: 'Tân Phú',
      category: 'cai-tao',
      categoryLabel: 'Cải tạo',
      situation: 'cai-tao',
      situationLabel: 'Cải tạo',
      areaSqm: 64,
      budgetActualMillion: 260,
      budgetDisplay: 'Từ 260 triệu VNĐ',
      durationDays: 22,
      completionYear: 2025,
      scopeItems: ['Cải tạo'],
      imageUrl: '/c.jpg',
      beforeNote: '',
      duringNote: '',
      afterResult: '',
      functionalSolution: '',
      lessonLearned: '',
    },
  ];

  assert.equal(filterProjects(sample, { mainGroup: 'all', subCategory: 'all', situation: 'all' }).length, 6);
  assert.equal(filterProjects(sample, { mainGroup: 'nha-pho', subCategory: 'all', archStyle: 'hien-dai', situation: 'all' }).length, 1);
  assert.equal(filterProjects(sample, { mainGroup: 'nha-pho', subCategory: 'all', archStyle: 'co-dien', situation: 'all' }).length, 0);
  assert.equal(filterProjects(sample, { mainGroup: 'biet-thu', subCategory: 'all', archStyle: 'co-dien', situation: 'all' }).length, 1);
  assert.equal(filterProjects(sample, { mainGroup: 'cong-trinh-dich-vu', subCategory: 'all', situation: 'all' }).length, 3);
  assert.equal(filterProjects(sample, { mainGroup: 'cai-tao', subCategory: 'all', situation: 'all' }).length, 1);
  assert.equal(filterProjects(sample, { mainGroup: 'cong-trinh-dich-vu', subCategory: 'dich-vu-fb', situation: 'all' }).length, 1);
  assert.equal(filterProjects(sample, { mainGroup: 'cong-trinh-dich-vu', subCategory: 'dich-vu-nghi-duong', situation: 'cai-tao' }).length, 1);
  assert.equal(filterProjects(sample, { mainGroup: 'cong-trinh-dich-vu', subCategory: 'dich-vu-khac', situation: 'cai-tao' }).length, 0);
  assert.equal(getRelatedProjectsBySituation(sample, 'cai-tao', 2).length, 2);
  assert.equal(getRelatedProjectsBySituation(sample, 'cai-tao', 2)[0].id, '4');
});

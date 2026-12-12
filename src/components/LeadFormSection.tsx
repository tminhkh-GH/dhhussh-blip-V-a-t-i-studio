import { useState, useEffect } from 'react';
import { Phone, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import { validateLeadForm, evaluateLeadReadiness } from '../utils/leadValidation';
import type {
  BudgetBand,
  LeadFormInput,
  PreferredChannel,
  ShopCategory,
  SituationId,
  TimelineOption,
} from '../types/domain';

interface LeadFormSectionProps {
  id?: string;
  defaultSituation?: SituationId;
  defaultCategory?: ShopCategory;
  defaultNote?: string;
  projectRef?: string;
  heading?: string;
  subheading?: string;
  onNavigatePrivacy?: () => void;
}

const CATEGORY_LABELS: Record<ShopCategory, string> = {
  'nha-pho': 'Nhà phố',
  'biet-thu': 'Biệt thự',
  'dich-vu-fb': 'F&B: Cà phê, Nhà hàng',
  'dich-vu-nghi-duong': 'Nghỉ dưỡng: Homestay, Khách sạn, Resort, Airbnb',
  'dich-vu-khac': 'Kinh doanh khác (Nhà thuốc, Petshop...)',
  'cai-tao': 'Cải tạo',
};

const INPUT_CLASS =
  'w-full h-11 px-3.5 type-body text-white bg-[#1A130F] rounded-lg border border-[#463529] placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#D4A853] focus:border-[#D4A853]';

export function LeadFormSection({
  id = 'nhan-tu-van',
  defaultSituation = 'mo-lan-dau',
  defaultCategory = 'dich-vu-fb',
  defaultNote = '',
  projectRef,
  heading = 'Nhận tư vấn phương án theo mặt bằng của bạn',
  subheading = 'Điền nhanh thông tin hiện trạng. Kiến trúc sư phụ trách sẽ liên hệ trao đổi phương án bố trí và ngưỡng vốn phù hợp — không làm phiền hay ép ký hợp đồng.',
  onNavigatePrivacy,
}: LeadFormSectionProps) {
  const [form, setForm] = useState<LeadFormInput>({
    fullName: '',
    phoneOrZalo: '',
    preferredChannel: 'zalo',
    situation: defaultSituation,
    category: defaultCategory,
    city: 'Quảng Ngãi',
    areaSqm: '',
    spaceStatus: 'da-co-mat-bang',
    budgetBand: '100-300',
    timeline: 'ngay-thang-nay',
    note: defaultNote,
    source: 'Website Organic',
    projectRef,
    consentAccepted: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormInput, string>>>({});
  const [submittedResult, setSubmittedResult] = useState<{
    referenceCode: string;
    categoryLabel: string;
    sla: string;
    nextStepMessage: string;
  } | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      situation: defaultSituation,
      category: defaultCategory,
      note: defaultNote || prev.note,
      projectRef: projectRef || prev.projectRef,
    }));
  }, [defaultSituation, defaultCategory, defaultNote, projectRef]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateLeadForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const readiness = evaluateLeadReadiness(form);
    const refCode = `VT-${Math.floor(100000 + Math.random() * 899999)}`;

    setSubmittedResult({
      referenceCode: refCode,
      categoryLabel: CATEGORY_LABELS[form.category],
      sla: readiness.responseSla,
      nextStepMessage: readiness.nextStepMessage,
    });
  };

  return (
    <section id={id} className="bg-[#1A130F] text-white py-16 sm:py-20 border-t border-[#463529]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Context & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="type-body font-semibold text-[#D4A853]">
                Kết nối tư vấn đúng nhu cầu
              </span>
              <h2 className="type-title font-extrabold text-[#D4A853] mt-2 text-balance">
                {heading}
              </h2>
              <p className="type-body text-white mt-3 leading-relaxed">
                {subheading}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#241B15] border border-[#463529] space-y-4">
              <div className="type-body font-semibold text-[#D4A853]">
                Cần trao đổi nhanh hoặc gửi ảnh mặt bằng ngay?
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href="https://zalo.me/0344989650"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-4 py-3 bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F] type-body font-semibold rounded-lg transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Nhắn Zalo: 0344 989 650</span>
                </a>
                <a
                  href="tel:0344989650"
                  className="inline-flex items-center justify-center gap-2.5 px-4 py-3 bg-[#1A130F] hover:bg-[#2D221B] border border-[#463529] text-white type-body font-semibold rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4A853]" />
                  <span>Gọi liên hệ: 0344 989 650</span>
                </a>
                <a
                  href="tel:0971964450"
                  className="inline-flex items-center justify-center gap-2.5 px-4 py-3 bg-[#1A130F] hover:bg-[#2D221B] border border-[#463529] text-white type-body font-semibold rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4A853]" />
                  <span>Gọi trực tiếp KTS phụ trách: 0971 964 450</span>
                </a>
              </div>
              <p className="type-body text-white/85 leading-relaxed">
                Thời gian làm việc: Thứ 2 – Thứ 7 (08:30 – 18:30). Thi công trực tiếp tại <strong className="text-[#D4A853]">QUẢNG NGÃI, TP. HCM</strong> & tư vấn hồ sơ kỹ thuật toàn quốc.
              </p>
            </div>

            <div className="space-y-2 type-body text-white/90">
              <div>• Đầu ra buổi trao đổi: Gợi ý bố trí công năng + khung vốn phù hợp.</div>
              <div>• Không ép chọn gói trọn gói nếu bạn chỉ cần bản vẽ kỹ thuật.</div>
            </div>
          </div>

          {/* Unified Single Form Container */}
          <div className="lg:col-span-7 bg-[#241B15] text-white rounded-xl p-6 sm:p-8 border border-[#463529]">
            {submittedResult ? (
              <div data-testid="lead-form-success" className="py-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-[#D4A853] shrink-0 mt-0.5" />
                  <div>
                    <div className="type-body font-mono-num text-white/80">
                      Mã yêu cầu: {submittedResult.referenceCode}
                    </div>
                    <h3 className="type-heading font-bold text-[#D4A853] mt-1">
                      Đã tiếp nhận nhu cầu: {submittedResult.categoryLabel}
                    </h3>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#1A130F] border border-[#463529] space-y-2 type-body">
                  <div>
                    <span className="font-semibold text-[#D4A853]">Thời gian phản hồi dự kiến: </span>
                    <span className="font-mono-num text-white font-semibold">
                      {submittedResult.sla}
                    </span>
                  </div>
                  <p className="text-white leading-relaxed">{submittedResult.nextStepMessage}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="https://zalo.me/0344989650"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D4A853] text-[#1A130F] type-body font-semibold rounded-lg"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Gửi thêm ảnh mặt bằng qua Zalo</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedResult(null)}
                    className="px-4 py-2.5 border border-[#463529] text-white hover:bg-[#2D221B] type-body font-semibold rounded-lg"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {projectRef && (
                  <div className="p-3.5 rounded-lg bg-[#2D221B] border border-[#D4A853]/40 type-body text-white">
                    Đang gắn nhu cầu tham khảo mẫu: <span className="font-semibold text-[#D4A853]">{projectRef}</span>
                  </div>
                )}

                {/* Group 1: Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-fullName`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                      Họ tên hoặc Tên shop *
                    </label>
                    <input
                      id={`${id}-fullName`}
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Ví dụ: Chị Minh Anh / Tiệm Trà Mộc"
                      className={INPUT_CLASS}
                    />
                    {errors.fullName && (
                      <p className="flex items-center gap-1 type-body text-[#FCA5A5] mt-1">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${id}-phone`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                      Số điện thoại / Zalo *
                    </label>
                    <input
                      id={`${id}-phone`}
                      type="tel"
                      value={form.phoneOrZalo}
                      onChange={(e) => setForm({ ...form, phoneOrZalo: e.target.value })}
                      placeholder="0903 123 456"
                      className={`${INPUT_CLASS} font-mono-num`}
                    />
                    {errors.phoneOrZalo && (
                      <p className="flex items-center gap-1 type-body text-[#FCA5A5] mt-1">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errors.phoneOrZalo}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Group 2: Project Category */}
                <div>
                  <label htmlFor={`${id}-category`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                    Hạng mục công trình *
                  </label>
                  <select
                    id={`${id}-category`}
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as ShopCategory })}
                    className={INPUT_CLASS}
                  >
                    <option value="nha-pho">Nhà phố</option>
                    <option value="biet-thu">Biệt thự</option>
                    <optgroup label="Công trình dịch vụ">
                      <option value="dich-vu-fb">F&B: Cà phê, Nhà hàng</option>
                      <option value="dich-vu-nghi-duong">Nghỉ dưỡng: Homestay, Khách sạn, Resort, Airbnb</option>
                      <option value="dich-vu-khac">Kinh doanh khác (Nhà thuốc, Petshop...)</option>
                    </optgroup>
                    <option value="cai-tao">Cải tạo</option>
                  </select>
                </div>

                {/* Group 3: Scale */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-city`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                      Khu vực triển khai *
                    </label>
                    <select
                      id={`${id}-city`}
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className={INPUT_CLASS}
                    >
                      <option value="Quảng Ngãi">Quảng Ngãi</option>
                      <option value="TP.HCM">TP.HCM</option>
                      <option value="Đà Nẵng / Miền Trung">Đà Nẵng / Miền Trung</option>
                      <option value="Bình Dương / Đồng Nai">Bình Dương / Đồng Nai</option>
                      <option value="Tỉnh khác (chỉ thiết kế hồ sơ)">Tỉnh khác (nhận thiết kế hồ sơ)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor={`${id}-area`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                      Diện tích dự kiến (m²)
                    </label>
                    <input
                      id={`${id}-area`}
                      type="number"
                      min={5}
                      max={2000}
                      value={form.areaSqm}
                      onChange={(e) => setForm({ ...form, areaSqm: e.target.value })}
                      placeholder="VD: 35"
                      className={`${INPUT_CLASS} font-mono-num`}
                    />
                    {errors.areaSqm && (
                      <p className="type-body text-[#FCA5A5] mt-1">{errors.areaSqm}</p>
                    )}
                  </div>
                </div>

                {/* Group 4: Space & Readiness */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-spaceStatus`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                      Trạng thái mặt bằng
                    </label>
                    <select
                      id={`${id}-spaceStatus`}
                      value={form.spaceStatus}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          spaceStatus: e.target.value as LeadFormInput['spaceStatus'],
                        })
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="da-co-mat-bang">Đã thuê mặt bằng</option>
                      <option value="dang-xem-mat-bang">Đang xem 1–2 mặt bằng</option>
                      <option value="chua-co">Đang lên kế hoạch, chưa thuê</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor={`${id}-budget`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                      Ngân sách dự kiến
                    </label>
                    <select
                      id={`${id}-budget`}
                      value={form.budgetBand}
                      onChange={(e) => setForm({ ...form, budgetBand: e.target.value as BudgetBand })}
                      className={INPUT_CLASS}
                    >
                      <option value="duoi-100">Dưới 100 triệu</option>
                      <option value="100-300">100 – 300 triệu</option>
                      <option value="tren-300">Trên 300 triệu</option>
                      <option value="chua-ro">Chưa rõ, cần tư vấn</option>
                    </select>
                  </div>
                </div>

                {/* Group 5: Timeline & Channel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-timeline`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                      Thời điểm triển khai
                    </label>
                    <select
                      id={`${id}-timeline`}
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value as TimelineOption })}
                      className={INPUT_CLASS}
                    >
                      <option value="ngay-thang-nay">Ngay trong tháng này</option>
                      <option value="1-3-thang">Trong 1–3 tháng tới</option>
                      <option value="dang-tim-mat-bang">Chờ chốt mặt bằng</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor={`${id}-channel`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                      Kênh liên hệ ưu tiên
                    </label>
                    <select
                      id={`${id}-channel`}
                      value={form.preferredChannel}
                      onChange={(e) =>
                        setForm({ ...form, preferredChannel: e.target.value as PreferredChannel })
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="zalo">Nhắn Zalo trước</option>
                      <option value="phone">Gọi điện trực tiếp</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor={`${id}-note`} className="block type-body font-semibold text-[#D4A853] mb-1.5">
                    Mô tả ngắn hiện trạng hoặc điều bạn băn khoăn nhất
                  </label>
                  <textarea
                    id={`${id}-note`}
                    rows={3}
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    placeholder="Ví dụ: Mặt bằng ngang 3.5m dài 10m, có sẵn nền gạch, muốn giữ lại quầy cũ để tiết kiệm..."
                    className="w-full px-3.5 py-2.5 type-body text-white bg-[#1A130F] rounded-lg border border-[#463529] placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#D4A853]"
                  />
                </div>

                {/* Group 5: Privacy Consent */}
                <div>
                  <label className="flex items-start gap-2.5 type-body text-white cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consentAccepted}
                      onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-[#463529] bg-[#1A130F] text-[#D4A853] focus:ring-[#D4A853]"
                    />
                    <span>
                      Tôi đồng ý cho VỪA TÚI STUDIO sử dụng thông tin trên để liên hệ tư vấn và gửi tài liệu theo{' '}
                      <button
                        type="button"
                        onClick={onNavigatePrivacy}
                        className="underline text-[#D4A853] font-semibold"
                      >
                        Chính sách bảo mật dữ liệu
                      </button>
                      .
                    </span>
                  </label>
                  {errors.consentAccepted && (
                    <p className="flex items-center gap-1 type-body text-[#FCA5A5] mt-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errors.consentAccepted}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F] type-body font-bold rounded-lg transition-colors"
                >
                  Gửi thông tin cho Kiến trúc sư
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

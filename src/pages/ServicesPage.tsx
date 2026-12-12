import { Check, X as XIcon, ArrowRight } from 'lucide-react';
import { ARCHITECTURE_PACKAGES } from '../data/services';

interface ServicesPageProps {
  onJumpToConsult: (note?: string) => void;
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onJumpToConsult }: ServicesPageProps) {
  return (
    <div className="bg-[#1A130F] min-h-screen">
      {/* Header */}
      <section className="bg-[#241B15] border-b border-[#463529] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 max-w-3xl space-y-4">
          <span className="type-body font-semibold text-[#D4A853]">
            Bảng gói & Phạm vi hồ sơ thiết kế
          </span>
          <h1 className="type-title font-extrabold text-[#D4A853] tracking-tight">
            DỊCH VỤ THIẾT KẾ - THI CÔNG KIẾN TRÚC
          </h1>
          <p className="type-body text-white leading-relaxed">
            So sánh trực tiếp phạm vi hồ sơ, đơn giá theo m² và quy định áp dụng diện tích của 3 gói thiết kế để chủ đầu tư lựa chọn phương án phù hợp nhất.
          </p>
        </div>
      </section>

      {/* Redesigned 3-Column Architectural Comparison Matrix */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-[#241B15] border border-[#463529] rounded-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#463529]">
              {ARCHITECTURE_PACKAGES.map((pkg) => (
                <div key={pkg.id} className="flex flex-col justify-between bg-[#241B15]">
                  {/* Top Header Band + Price Block */}
                  <div>
                    <div
                      className={`px-6 py-4 text-center border-b border-[#463529] ${
                        pkg.featured
                          ? 'bg-[#D4A853] text-[#1A130F]'
                          : 'bg-[#2D221B] text-[#D4A853]'
                      }`}
                    >
                      <h2 className="type-heading font-bold tracking-wide">
                        {pkg.name}
                      </h2>
                    </div>

                    <div className="p-6 sm:p-7 space-y-6">
                      {/* Crisp Rectangular Price Display (Zero-Pill) */}
                      <div
                        className={`py-3 px-4 rounded-lg text-center border ${
                          pkg.featured
                            ? 'bg-[#2D221B] border-[#D4A853] text-[#D4A853]'
                            : 'bg-[#1A130F] border-[#463529] text-[#D4A853]'
                        }`}
                      >
                        <span className="font-display-num type-heading font-extrabold tracking-tight">
                          {pkg.pricePerSqm}
                        </span>{' '}
                        <span className="type-body font-semibold text-white">{pkg.unitLabel}</span>
                      </div>

                      {/* Included Scope */}
                      <div className="space-y-3">
                        <div className="type-body font-bold text-[#D4A853] tracking-wide">
                          Hồ sơ thiết kế bao gồm:
                        </div>
                        <ul className="space-y-2.5 type-body text-white">
                          {pkg.includedItems.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <Check
                                className="w-4 h-4 text-[#D4A853] shrink-0 mt-1"
                                strokeWidth={2.25}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Excluded Scope (when applicable) */}
                      {pkg.excludedItems && pkg.excludedItems.length > 0 && (
                        <div className="pt-4 border-t border-[#463529] space-y-2.5">
                          <div className="type-body font-bold text-[#D4A853] tracking-wide">
                            Không bao gồm:
                          </div>
                          <ul className="space-y-2 type-body text-white/80">
                            {pkg.excludedItems.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <XIcon
                                  className="w-4 h-4 text-white/60 shrink-0 mt-1"
                                  strokeWidth={2}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Specification & CTA Row */}
                  <div className="border-t border-[#463529] bg-[#1A130F] p-6 space-y-5">
                    {pkg.pricingRules.length > 0 && (
                      <div className="space-y-2.5 type-body">
                        {pkg.pricingRules.map((rule) => (
                          <div
                            key={rule.label}
                            className="flex items-baseline justify-between gap-3 leading-relaxed"
                          >
                            <span className="text-white/85">{rule.label}:</span>
                            <span className="font-mono-num font-semibold text-[#D4A853] text-right shrink-0">
                              {rule.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        onJumpToConsult(
                          `Quan tâm ${pkg.name} (${pkg.pricePerSqm} ${pkg.unitLabel}). Cần tư vấn chi tiết theo diện tích.`
                        )
                      }
                      className={`w-full py-3 px-4 rounded-lg type-body font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                        pkg.featured
                          ? 'bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F]'
                          : 'bg-[#2D221B] hover:bg-[#3A2C23] border border-[#D4A853] text-[#D4A853]'
                      }`}
                    >
                      <span>Tư vấn {pkg.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="type-body text-white/80 text-center">
            * Đơn giá áp dụng tham khảo theo tổng diện tích sàn thiết kế. Liên hệ trực tiếp để nhận tư vấn và tiến độ chi tiết cho công trình của bạn.
          </p>
        </div>
      </section>
    </div>
  );
}

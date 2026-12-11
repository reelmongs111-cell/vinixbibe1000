import { ShieldAlert } from 'lucide-react';
import { SAFETY_PILLARS } from '../data/vinixContent';

export function SafetySection() {
  return (
    <section
      id="safety-info"
      className="bg-[#F6F3EC] py-20 sm:py-28 border-b border-[#D8C7AE]/60"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* High-Visibility Safety Header */}
        <div className="bg-[#172333] text-[#F6F3EC] p-7 sm:p-10 lg:p-12 mb-10 sm:mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-[780px]">
              <div className="flex items-center gap-3 text-[#D8C7AE] text-[15px] font-semibold tracking-[0.14em] uppercase mb-3">
                <ShieldAlert className="w-5 h-5 text-[#AA8A5B] shrink-0" aria-hidden="true" />
                <span>SAFETY &amp; PRESCRIPTION NOTICE</span>
              </div>

              <h2 className="font-editorial-serif text-[clamp(1.9rem,3vw,2.65rem)] leading-[1.25] font-semibold text-[#FFFFFF] text-balance mb-4">
                비닉스 의약품 안전정보 및 사용 전 필수 확인사항
              </h2>

              <p className="text-[19px] sm:text-[20px] leading-[1.8] text-[#D8C7AE]">
                비닉스구강붕해필름 100mg(실데나필시트르산염)은 공식 허가사항에 따라 의사의 처방과 약사의 복약지도가 반드시 필요한 전문의약품입니다. 아래 주요 안전정보를 정확히 확인하시기 바랍니다.
              </p>
            </div>

            <div className="lg:text-right shrink-0 border-t lg:border-t-0 lg:border-l border-[#D8C7AE]/25 pt-5 lg:pt-0 lg:pl-8">
              <p className="text-[16px] text-[#D8C7AE] mb-1">허가사항 기준 안내</p>
              <p className="font-editorial-serif text-[24px] font-semibold text-[#FFFFFF]">
                의사·약사 상담 필수
              </p>
            </div>
          </div>
        </div>

        {/* 2x2 High-Legibility Safety Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SAFETY_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="bg-[#FFFFFF] border border-[#D8C7AE]/80 p-7 sm:p-9 flex flex-col"
            >
              <p className="text-[16px] font-semibold tracking-[0.06em] text-[#AA8A5B] mb-2">
                {pillar.category}
              </p>
              <h3 className="font-editorial-serif text-[26px] leading-[1.3] font-semibold text-[#172333] mb-5 pb-4 border-b border-[#D8C7AE]/50">
                {pillar.title}
              </h3>

              <ul className="space-y-4 text-[18px] sm:text-[19px] leading-[1.8] text-[#242424]">
                {pillar.points.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-3 w-1.5 h-1.5 rounded-full bg-[#172333] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Official Regulatory Reminder */}
        <div className="mt-8 bg-[#EFE9DD] border border-[#D8C7AE] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-[18px] sm:text-[19px] leading-[1.75] text-[#172333] font-medium">
            임의로 용량을 증감하거나 타인의 처방 의약품을 복용하지 마십시오. 사용 중 이상반응이 의심될 경우 즉시 복용을 중단하고 의사 또는 약사와 상담하시기 바랍니다.
          </p>
          <span className="text-[16px] font-semibold text-[#57524A] whitespace-nowrap shrink-0">
            전문의약품 안전 수칙
          </span>
        </div>
      </div>
    </section>
  );
}

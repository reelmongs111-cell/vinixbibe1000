import { BRAND_MESSAGE_MEDIA } from '../data/vinixContent';
import { EditorialImage } from './EditorialImage';

export function BrandMessageSection() {
  return (
    <section
      id="philosophy"
      className="bg-[#EFE9DD] py-20 sm:py-28 border-b border-[#D8C7AE]/60"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Left Typographic Editorial Block */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <p className="text-[14px] font-semibold tracking-[0.2em] uppercase text-[#AA8A5B] mb-5">
              BRAND PHILOSOPHY
            </p>

            <h2 className="font-editorial-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.12] font-semibold text-[#172333] tracking-[0.01em] text-balance mb-7">
              CONFIDENCE NEVER
              <br />
              GOES OUT OF STYLE.
            </h2>

            <p className="font-editorial-serif text-[28px] sm:text-[34px] leading-[1.45] font-medium text-[#172333] mb-8">
              자신만의 품격은
              <br />
              시간이 지나도 변하지 않습니다.
            </p>

            <div className="max-w-[560px] space-y-5 text-[19px] sm:text-[20px] leading-[1.85] text-[#242424]">
              <p>
                진정한 자기 관리는 일시적인 과시가 아니라, 자신의 몸과 일상을 정확히 이해하고 돌보는 태도에서 시작됩니다.
              </p>
              <p>
                VINIX는 성숙한 남성이 마주하는 모든 순간을 존중하며, 무엇보다 정확하고 투명한 의약품 정보 전달을 최우선으로 삼습니다.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#172333]/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-[17px] font-medium text-[#172333]">
              <span>성숙한 자기관리</span>
              <span aria-hidden="true" className="text-[#AA8A5B]">·</span>
              <span>투명한 정보 전달</span>
              <span aria-hidden="true" className="text-[#AA8A5B]">·</span>
              <span>전문의 상담 중심</span>
            </div>
          </div>

          {/* Asymmetric Right Editorial Photography */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative bg-[#F6F3EC] p-4 sm:p-5 border border-[#D8C7AE]/70">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <EditorialImage
                  src={BRAND_MESSAGE_MEDIA.src}
                  alt={BRAND_MESSAGE_MEDIA.alt}
                  fallbackTitle="VINIX Brand Philosophy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 flex items-center justify-between text-[14px] text-[#57524A]">
                <span>Quiet Luxury &amp; Daily Poise</span>
                <span>01 / Editorial</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

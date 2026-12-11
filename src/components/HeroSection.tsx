import { ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/vinixContent';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full bg-[#172333] text-[#FFFFFF] overflow-hidden"
    >
      {/* Desktop Wide Campaign Image (hidden on < md) */}
      <div className="hidden md:block relative w-full min-h-[680px] lg:min-h-[780px] max-h-[860px]">
        <EditorialImage
          src={HERO_MEDIA.desktopSrc}
          alt={HERO_MEDIA.desktopAlt}
          loading="eager"
          fallbackTitle="VINIX — LIFE IS YOURS"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured contrast scrim concentrated on the right editorial zone & bottom edge */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#172333]/20 via-[#172333]/45 to-[#172333]/92"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#172333]/85 via-transparent to-[#172333]/15"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-8 lg:px-12 min-h-[680px] lg:min-h-[780px] flex items-center justify-end py-16">
          <div className="w-full max-w-[560px] pl-6">
            <p className="font-editorial-serif text-[16px] tracking-[0.2em] uppercase text-[#D8C7AE] font-semibold mb-4">
              VINIX · 비닉스구강붕해필름 100mg
            </p>

            <h1 className="font-editorial-serif text-[clamp(2.35rem,3.6vw,3.5rem)] leading-[1.14] tracking-[0.02em] text-[#FFFFFF] font-semibold text-balance mb-6">
              LIFE IS YOURS.
              <br />
              OWN EVERY MOMENT.
            </h1>

            <p className="font-editorial-serif text-[28px] lg:text-[34px] leading-[1.45] text-[#F6F3EC] font-medium mb-5">
              당신의 일상에는
              <br />
              당신만의 자신감이 있습니다.
            </p>

            <p className="text-[20px] leading-[1.7] text-[#D8C7AE] mb-9 max-w-[480px]">
              비닉스구강붕해필름 100mg 공식 제품 정보와 사용 전 확인사항을 알아보세요.
            </p>

            <div className="flex flex-col items-start gap-5">
              <a
                href="https://bitmon.shop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 min-h-[60px] px-10 bg-[#F6F3EC] text-[#172333] text-[19px] font-bold tracking-wide hover:bg-[#D8C7AE] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
              >
                <span>비닉스바로가기</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </a>

              <p className="text-[15px] text-[#D8C7AE]/90 tracking-wide">
                전문의약품 <span aria-hidden="true">·</span> 의사 처방 및 약사 복약지도 필요
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Dedicated Vertical Hero Crop (face preserved cleanly in upper frame) */}
      <div className="md:hidden flex flex-col bg-[#172333]">
        <div className="relative w-full aspect-[3/4] overflow-hidden">
          <EditorialImage
            src={HERO_MEDIA.mobileSrc}
            alt={HERO_MEDIA.mobileAlt}
            loading="eager"
            fallbackTitle="VINIX — LIFE IS YOURS"
            className="w-full h-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#172333] to-transparent"
          />
        </div>

        <div className="px-6 pt-2 pb-12 bg-[#172333]">
          <p className="font-editorial-serif text-[16px] tracking-[0.24em] uppercase text-[#D8C7AE] font-semibold mb-3">
            VINIX · 비닉스 공식 안내
          </p>

          <p className="font-editorial-serif text-[36px] leading-[1.15] tracking-[0.02em] text-[#FFFFFF] font-semibold mb-4">
            LIFE IS YOURS.
            <br />
            OWN EVERY MOMENT.
          </p>

          <p className="font-editorial-serif text-[25px] leading-[1.45] text-[#F6F3EC] font-medium mb-4">
            당신의 일상에는
            <br />
            당신만의 자신감이 있습니다.
          </p>

          <p className="text-[19px] leading-[1.7] text-[#D8C7AE] mb-7">
            비닉스구강붕해필름 100mg 제품 정보와 사용 전 확인사항을 알아보세요.
          </p>

          <a
            href="https://bitmon.shop"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 min-h-[58px] px-7 bg-[#F6F3EC] text-[#172333] text-[19px] font-bold hover:bg-[#D8C7AE] transition-colors"
          >
            <span>비닉스바로가기</span>
            <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
          </a>

          <p className="mt-4 text-[15px] text-[#D8C7AE]/90">
            전문의약품 <span aria-hidden="true">·</span> 의사 처방 및 약사 복약지도 필요
          </p>
        </div>
      </div>
    </section>
  );
}

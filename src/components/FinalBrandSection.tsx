import { ArrowUpRight } from 'lucide-react';
import { FINAL_BANNER_MEDIA } from '../data/vinixContent';
import { EditorialImage } from './EditorialImage';

export function FinalBrandSection() {
  return (
    <section className="relative w-full bg-[#172333] text-[#FFFFFF] overflow-hidden">
      <div className="relative min-h-[540px] sm:min-h-[620px] flex items-center">
        <EditorialImage
          src={FINAL_BANNER_MEDIA.src}
          alt={FINAL_BANNER_MEDIA.alt}
          fallbackTitle="YOUR LIFE. YOUR MOMENT."
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured gradient scrim for WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#172333]/92 via-[#172333]/72 to-[#172333]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#172333]/80 via-transparent to-[#172333]/25"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="max-w-[600px]">
            <p className="text-[14px] font-semibold tracking-[0.2em] uppercase text-[#D8C7AE] mb-5">
              VINIX LIFESTYLE
            </p>

            <h2 className="font-editorial-serif text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.15] font-semibold text-[#FFFFFF] text-balance mb-6">
              YOUR LIFE.
              <br />
              YOUR MOMENT.
              <br />
              YOUR CONFIDENCE.
            </h2>

            <p className="font-editorial-serif text-[25px] sm:text-[30px] leading-[1.5] text-[#F6F3EC] font-medium mb-9">
              당신의 순간을 이해하는 것부터
              <br />
              올바른 제품 정보 확인이 시작됩니다.
            </p>

            <a
              href="https://bitmon.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 min-h-[60px] px-10 bg-[#F6F3EC] text-[#172333] text-[19px] font-bold tracking-wide hover:bg-[#D8C7AE] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
            >
              <span>비닉스바로가기</span>
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { BookOpenCheck, Compass } from 'lucide-react';
import { EXPERTISE_GUIDES, EXPERIENCE_GUIDES } from '../data/vinixContent';

type EeatTab = 'experience' | 'expertise';

export function ExpertiseExperienceSection() {
  const [activeMode, setActiveMode] = useState<EeatTab>('experience');

  return (
    <section
      id="eeat-guide"
      className="bg-[#EFE9DD] py-20 sm:py-28 border-b border-[#D8C7AE]/60"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header targeting Korean Search Intent & E-E-A-T */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <p className="text-[14px] font-semibold tracking-[0.18em] uppercase text-[#AA8A5B] mb-3">
              EXPERIENCE &amp; EXPERTISE GUIDE
            </p>
            <h2 className="font-editorial-serif text-[clamp(2rem,3.3vw,2.9rem)] leading-[1.25] font-semibold text-[#172333] text-balance">
              비닉스 구강붕해필름의 제형 전문성과
              <br />
              올바른 복용·보관 실천 가이드
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[19px] sm:text-[20px] leading-[1.75] text-[#242424]">
              중장년 남성이 실제 진료와 복용 과정에서 가장 자주 궁금해하는 제형 원리부터 취급·보관 노하우까지 정확하게 정리했습니다.
            </p>
          </div>
        </div>

        {/* Accessible Mode Switcher on Mobile & Clear Dual-Pillar Layout on Desktop */}
        <div
          role="tablist"
          aria-label="경험 및 전문성 가이드 전환"
          className="lg:hidden grid grid-cols-2 bg-[#F6F3EC] p-1.5 border border-[#D8C7AE]/80 mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'experience'}
            onClick={() => setActiveMode('experience')}
            className={`min-h-[56px] px-4 text-[17px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeMode === 'experience'
                ? 'bg-[#172333] text-[#F6F3EC]'
                : 'text-[#242424] hover:text-[#172333]'
            }`}
          >
            실생활 복용·보관 경험
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'expertise'}
            onClick={() => setActiveMode('expertise')}
            className={`min-h-[56px] px-4 text-[17px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeMode === 'expertise'
                ? 'bg-[#172333] text-[#F6F3EC]'
                : 'text-[#242424] hover:text-[#172333]'
            }`}
          >
            제형·성분 전문성
          </button>
        </div>

        {/* Two-Column E-E-A-T Editorial Grid (both visible side-by-side on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Pillar 1: Experience (실사용 맥락 중심 경험 가이드) */}
          <div
            className={`lg:col-span-6 bg-[#FFFFFF] border border-[#D8C7AE]/80 p-7 sm:p-10 flex flex-col ${
              activeMode === 'experience' ? 'block' : 'hidden lg:flex'
            }`}
          >
            <div className="flex items-center gap-3 pb-6 mb-7 border-b border-[#D8C7AE]/60">
              <Compass className="w-6 h-6 text-[#AA8A5B] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[14px] font-semibold tracking-[0.14em] uppercase text-[#AA8A5B]">
                  PRACTICAL EXPERIENCE
                </p>
                <h3 className="font-editorial-serif text-[26px] font-semibold text-[#172333]">
                  40~60대 남성을 위한 실제 복용·보관 경험 가이드
                </h3>
              </div>
            </div>

            <div className="space-y-8 flex-1">
              {EXPERIENCE_GUIDES.map((item) => (
                <article key={item.id} className="pb-7 border-b border-[#D8C7AE]/45 last:border-b-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold text-[#AA8A5B] mb-2">
                    <span>{item.step}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#172333]">{item.context}</span>
                  </div>

                  <h4 className="font-editorial-serif text-[23px] leading-[1.35] font-semibold text-[#172333] mb-3">
                    {item.title}
                  </h4>

                  <p className="text-[18px] sm:text-[19px] leading-[1.8] text-[#242424] mb-3">
                    {item.guidance}
                  </p>

                  <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#172333] bg-[#F6F3EC] px-4 py-3 border border-[#D8C7AE]/60">
                    <strong className="font-semibold text-[#172333]">확인 포인트:</strong>{' '}
                    {item.caution}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Pillar 2: Expertise (약학·제형 전문성 정보) */}
          <div
            className={`lg:col-span-6 bg-[#172333] text-[#F6F3EC] border border-[#172333] p-7 sm:p-10 flex flex-col ${
              activeMode === 'expertise' ? 'block' : 'hidden lg:flex'
            }`}
          >
            <div className="flex items-center gap-3 pb-6 mb-7 border-b border-[#D8C7AE]/25">
              <BookOpenCheck className="w-6 h-6 text-[#AA8A5B] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[14px] font-semibold tracking-[0.14em] uppercase text-[#D8C7AE]">
                  PHARMACEUTICAL EXPERTISE
                </p>
                <h3 className="font-editorial-serif text-[26px] font-semibold text-[#FFFFFF]">
                  구강붕해필름(ODF) 제형 및 성분 전문 정보
                </h3>
              </div>
            </div>

            <div className="space-y-8 flex-1">
              {EXPERTISE_GUIDES.map((item) => (
                <article key={item.id} className="pb-7 border-b border-[#D8C7AE]/20 last:border-b-0 last:pb-0">
                  <p className="text-[15px] font-semibold tracking-[0.1em] text-[#D8C7AE] mb-2">
                    {item.code}
                  </p>

                  <h4 className="font-editorial-serif text-[23px] leading-[1.35] font-semibold text-[#FFFFFF] mb-2">
                    {item.title}
                  </h4>

                  <p className="text-[17px] font-medium text-[#D8C7AE] mb-3">
                    {item.summary}
                  </p>

                  <p className="text-[18px] sm:text-[19px] leading-[1.8] text-[#F6F3EC]/95">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#D8C7AE]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[15px] text-[#D8C7AE]">
              <span>근거 기준: 식품의약품안전처 허가사항 및 공식 첨부문서</span>
              <span>최종 정보 검수: 2026.11.21</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

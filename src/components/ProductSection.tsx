import { useEffect, useState } from 'react';
import { Maximize2, X, ExternalLink } from 'lucide-react';
import {
  PRODUCT_MEDIA,
  PRODUCT_BASIC_SPECS,
  PRODUCT_USAGE_STORAGE,
} from '../data/vinixContent';
import { EditorialImage } from './EditorialImage';

type ProductTab = 'specs' | 'usage';

export function ProductSection() {
  const [activeTab, setActiveTab] = useState<ProductTab>('specs');
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomOpen]);

  const rows = activeTab === 'specs' ? PRODUCT_BASIC_SPECS : PRODUCT_USAGE_STORAGE;

  return (
    <section
      id="product-info"
      className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#D8C7AE]/50"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-[780px] mb-12 sm:mb-16">
          <p className="text-[14px] font-semibold tracking-[0.18em] uppercase text-[#AA8A5B] mb-3">
            OFFICIAL PRODUCT INFORMATION
          </p>
          <h2 className="font-editorial-serif text-[clamp(2.1rem,3.4vw,3rem)] leading-[1.25] font-semibold text-[#172333] text-balance mb-4">
            비닉스구강붕해필름 100mg
          </h2>
          <p className="text-[19px] sm:text-[20px] leading-[1.75] text-[#242424]">
            Vinix ODF 100mg <span aria-hidden="true" className="mx-2 text-[#AA8A5B]">·</span> 전문의약품
          </p>
        </div>

        {/* Product Showcase + Structured Editorial Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Studio Product Photography with Click-to-Enlarge for Mature Users */}
          <div className="lg:col-span-5">
            <div className="bg-[#F6F3EC] border border-[#D8C7AE]/70 p-4 sm:p-6">
              <a
                href="https://bitmon.shop/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="비닉스 바로가기 (https://bitmon.shop/)"
                className="block relative aspect-video w-full overflow-hidden bg-[#EFE9DD] group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172333]"
              >
                <EditorialImage
                  src={PRODUCT_MEDIA.src}
                  alt={PRODUCT_MEDIA.alt}
                  fallbackTitle="Vinix ODF 100mg"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </a>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="text-[17px] text-[#242424]">
                  <p className="font-semibold text-[#172333]">실제 제품 패키지 및 파우치 안내</p>
                  <p className="text-[15px] text-[#57524A] mt-0.5">
                    전문의약품 · 의사의 처방에 의해서만 조제 가능
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 border border-[#172333]/30 bg-[#FFFFFF] text-[#172333] text-[16px] font-semibold hover:bg-[#172333] hover:text-[#F6F3EC] transition-colors shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172333]"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  <span>확대 보기</span>
                </button>
              </div>
            </div>

            <div className="mt-5 p-6 bg-[#F6F3EC] border border-[#D8C7AE]/60">
              <h3 className="font-editorial-serif text-[22px] font-semibold text-[#172333] mb-2">
                허가정보 확인 안내
              </h3>
              <p className="text-[18px] leading-[1.75] text-[#242424] mb-4">
                본 페이지에 기재되지 않은 세부 첨가제, 상세 성상 및 최신 변경 허가사항은 식품의약품안전처 공식 채널을 통해 확인하시기 바랍니다.
              </p>
              <a
                href="https://nedrug.mfds.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[17px] font-semibold text-[#172333] underline decoration-[#AA8A5B] underline-offset-4 hover:text-[#AA8A5B] transition-colors"
              >
                <span>의약품안전나라(nedrug.mfds.go.kr) 확인하기</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Tabbed Official Information Dossier */}
          <div className="lg:col-span-7">
            {/* Accessible Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="제품 상세 정보 구분"
              className="grid grid-cols-2 bg-[#F6F3EC] p-1.5 border border-[#D8C7AE]/70 mb-8"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'specs'}
                onClick={() => setActiveTab('specs')}
                className={`min-h-[58px] px-4 text-[18px] sm:text-[19px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'specs'
                    ? 'bg-[#172333] text-[#F6F3EC]'
                    : 'text-[#242424] hover:text-[#172333]'
                }`}
              >
                제품 기본 정보
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'usage'}
                onClick={() => setActiveTab('usage')}
                className={`min-h-[58px] px-4 text-[18px] sm:text-[19px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'usage'
                    ? 'bg-[#172333] text-[#F6F3EC]'
                    : 'text-[#242424] hover:text-[#172333]'
                }`}
              >
                보관 및 사용 안내
              </button>
            </div>

            {/* Structured Specification Rows */}
            <dl className="divide-y divide-[#D8C7AE]/60 border-t border-b border-[#172333]/20">
              {rows.map((item) => (
                <div
                  key={item.label}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <dt className="sm:col-span-4 text-[18px] font-semibold text-[#172333]">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-8">
                    <p className="text-[19px] sm:text-[20px] leading-[1.65] font-medium text-[#242424] tabular-nums">
                      {item.value}
                    </p>
                    {item.note && (
                      <p className="mt-2 text-[17px] leading-[1.75] text-[#4A463F]">
                        {item.note}
                      </p>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Clear CTA link to Safety Info */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F6F3EC] border border-[#D8C7AE]/70 p-6">
              <div>
                <p className="text-[19px] font-semibold text-[#172333]">
                  복용 전 반드시 안전정보와 금기사항을 확인하세요.
                </p>
                <p className="text-[16px] text-[#4A463F] mt-1">
                  병용 금기 약물 및 심혈관계 주의사항 안내
                </p>
              </div>
              <a
                href="#safety-info"
                className="inline-flex items-center justify-center min-h-[56px] px-8 bg-[#172333] text-[#F6F3EC] text-[17px] font-semibold hover:bg-[#24344B] transition-colors whitespace-nowrap shrink-0"
              >
                안전정보 자세히 보기
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Product Zoom Lightbox */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172333]/85 backdrop-blur-xs p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="비닉스구강붕해필름 100mg 제품 이미지 확대 보기"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-[960px] bg-[#F6F3EC] border border-[#D8C7AE] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#D8C7AE]/60">
              <div>
                <p className="text-[14px] font-semibold tracking-wider text-[#AA8A5B]">
                  VINIX ODF 100mg
                </p>
                <h3 className="font-editorial-serif text-[22px] font-semibold text-[#172333]">
                  비닉스구강붕해필름 100mg 제품 외관
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="확대 보기 닫기"
                className="inline-flex items-center justify-center w-12 h-12 border border-[#D8C7AE] bg-[#FFFFFF] text-[#172333] hover:bg-[#172333] hover:text-[#F6F3EC] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden bg-[#EFE9DD]">
              <EditorialImage
                src={PRODUCT_MEDIA.src}
                alt={PRODUCT_MEDIA.alt}
                fallbackTitle="Vinix ODF 100mg"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

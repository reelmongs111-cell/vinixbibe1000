import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { LIFESTYLE_SCENES, type LifestyleScene } from '../data/vinixContent';
import { EditorialImage } from './EditorialImage';

export function LifestyleSection() {
  const [selectedScene, setSelectedScene] = useState<LifestyleScene | null>(null);

  useEffect(() => {
    if (!selectedScene) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedScene(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedScene]);

  return (
    <section id="lifestyle" className="bg-[#F6F3EC] py-20 sm:py-28 border-b border-[#D8C7AE]/50">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="text-[14px] font-semibold tracking-[0.18em] uppercase text-[#AA8A5B] mb-3">
              MATURE LIFESTYLE CAMPAIGN
            </p>
            <h2 className="font-editorial-serif text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.25] font-semibold text-[#172333] text-balance">
              비닉스(VINIX)가 바라본
              <br />
              중장년 남성의 품격 있는 네 가지 순간
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[19px] sm:text-[20px] leading-[1.75] text-[#242424]">
              젊음을 흉내 내기보다 나만의 경험과 균형으로 일상을 가꾸는 40~60대 남성의 라이프스타일입니다.
            </p>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#57524A]">
              * 아래 화보는 브랜드가 지향하는 건강한 일상 이미지이며 의약품의 직접적 효능을 암시하지 않습니다.
            </p>
          </div>
        </div>

        {/* 4-Scene Asymmetric Magazine Spread */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
          {LIFESTYLE_SCENES.map((scene, idx) => (
            <article
              key={scene.id}
              className={`group flex flex-col ${idx % 2 === 1 ? 'lg:mt-10' : ''}`}
            >
              <button
                type="button"
                onClick={() => setSelectedScene(scene)}
                className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172333] cursor-pointer"
                aria-label={`${scene.label} ${scene.koreanTitle} 화보 자세히 보기`}
              >
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#EFE9DD] mb-5">
                  <EditorialImage
                    src={scene.imageSrc}
                    alt={scene.imageAlt}
                    fallbackTitle={scene.label}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-[15px] font-semibold tracking-[0.12em] text-[#AA8A5B] mb-2">
                  <span>{scene.label}</span>
                  <span aria-hidden="true" className="text-[#172333]/60 group-hover:text-[#172333] transition-colors">
                    +
                  </span>
                </div>

                <h3 className="font-editorial-serif text-[26px] leading-[1.3] font-semibold text-[#172333] mb-3 group-hover:text-[#AA8A5B] transition-colors">
                  {scene.koreanTitle}
                </h3>

                <p className="text-[18px] sm:text-[19px] leading-[1.75] text-[#242424]">
                  {scene.caption}
                </p>

                <div className="mt-3.5 pt-3 border-t border-[#D8C7AE]/60 text-[15px] text-[#57524A]">
                  {scene.locationContext}
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Lookbook Detail Modal */}
      {selectedScene && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172333]/75 backdrop-blur-xs p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scene-modal-title"
          onClick={() => setSelectedScene(null)}
        >
          <div
            className="relative w-full max-w-[900px] bg-[#F6F3EC] border border-[#D8C7AE] overflow-hidden grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-6 aspect-[3/4] md:aspect-auto md:h-full bg-[#EFE9DD]">
              <EditorialImage
                src={selectedScene.imageSrc}
                alt={selectedScene.imageAlt}
                fallbackTitle={selectedScene.label}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between bg-[#F6F3EC]">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="text-[15px] font-semibold tracking-[0.16em] text-[#AA8A5B]">
                    {selectedScene.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedScene(null)}
                    aria-label="화보 상세 닫기"
                    className="inline-flex items-center justify-center w-11 h-11 border border-[#D8C7AE] text-[#172333] hover:bg-[#172333] hover:text-[#F6F3EC] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3
                  id="scene-modal-title"
                  className="font-editorial-serif text-[32px] leading-[1.25] font-semibold text-[#172333] mb-4"
                >
                  {selectedScene.koreanTitle}
                </h3>

                <p className="text-[19px] leading-[1.75] text-[#242424] mb-5">
                  {selectedScene.caption}
                </p>

                <p className="text-[18px] leading-[1.8] text-[#45413B]">
                  {selectedScene.editorialNote}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#D8C7AE]/70 flex items-center justify-between text-[15px] text-[#57524A]">
                <span>{selectedScene.locationContext}</span>
                <span>VINIX Editorial</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

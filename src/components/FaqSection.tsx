import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/vinixContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#D8C7AE]/50"
    >
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-12 sm:mb-14">
          <p className="text-[14px] font-semibold tracking-[0.18em] uppercase text-[#AA8A5B] mb-3">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="font-editorial-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.25] font-semibold text-[#172333] text-balance mb-4">
            비닉스(VINIX) 자주 묻는 질문
          </h2>
          <p className="text-[19px] sm:text-[20px] leading-[1.75] text-[#242424]">
            비닉스구강붕해필름 100mg의 제형, 성분 및 사용 전 확인사항에 대한 공식 안내입니다.
          </p>
        </div>

        <div className="divide-y divide-[#D8C7AE]/70 border-t border-b border-[#172333]/20">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div key={item.id} className="bg-[#FFFFFF]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[76px] py-6 px-2 sm:px-4 flex items-center justify-between gap-6 text-left hover:bg-[#F6F3EC]/60 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#172333]"
                  >
                    <span className="flex items-baseline gap-4 pr-2">
                      <span className="text-[18px] font-semibold text-[#AA8A5B] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[20px] sm:text-[23px] leading-[1.45] font-semibold text-[#172333]">
                        {item.question}
                      </span>
                    </span>

                    <ChevronDown
                      className={`w-6 h-6 text-[#172333] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#AA8A5B]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={isOpen ? 'pb-7 pt-1 px-2 sm:px-4 pl-10 sm:pl-14' : 'hidden'}
                >
                  <p className="text-[18px] sm:text-[19px] leading-[1.85] text-[#242424] max-w-[780px]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

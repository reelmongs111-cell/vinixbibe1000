import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#lifestyle', label: '라이프스타일' },
  { href: '#product-info', label: '제품 정보' },
  { href: '#eeat-guide', label: '복용·제형 가이드' },
  { href: '#safety-info', label: '안전정보' },
  { href: '#faq', label: '자주 묻는 질문' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#F6F3EC]/95 backdrop-blur-md border-b border-[#D8C7AE]/50">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-[76px] flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-editorial-serif text-2xl sm:text-[28px] font-semibold tracking-[0.14em] text-[#172333] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172333]"
          >
            VINIX
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden lg:flex items-center gap-7 text-[17px] font-medium text-[#242424]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-2 text-[#242424] hover:text-[#172333] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-1 after:w-full after:h-[1px] after:bg-[#AA8A5B] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172333]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://bitmon.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center min-h-[48px] px-6 bg-[#172333] text-[#F6F3EC] text-[17px] font-semibold tracking-wide hover:bg-[#24344B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172333]"
            >
              비닉스바로가기
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#172333] border border-[#D8C7AE] bg-[#FFFFFF] hover:bg-[#F6F3EC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172333]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F6F3EC] border-t border-[#D8C7AE]/60 px-5 py-6">
            <nav aria-label="모바일 메뉴" className="flex flex-col divide-y divide-[#D8C7AE]/50">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-4 text-[19px] font-medium text-[#172333] hover:text-[#AA8A5B] transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-[#AA8A5B] text-base" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Bottom Fixed Quick-Action Bar (<= 15% mobile viewport height, ~64px) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#172333] border-t border-[#AA8A5B]/40 px-4 py-2 shadow-[0_-4px_20px_rgba(23,35,51,0.16)]">
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          <a
            href="https://bitmon.shop"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center min-h-[48px] bg-[#F6F3EC] text-[#172333] text-[17px] font-bold whitespace-nowrap"
          >
            비닉스바로가기
          </a>
          <a
            href="#safety-info"
            className="flex items-center justify-center min-h-[48px] border border-[#D8C7AE]/60 text-[#F6F3EC] text-[17px] font-medium whitespace-nowrap"
          >
            안전정보 보기
          </a>
        </div>
      </div>
    </>
  );
}

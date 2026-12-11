export function Footer() {
  return (
    <footer className="bg-[#172333] text-[#D8C7AE] border-t border-[#AA8A5B]/30 pb-24 md:pb-12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D8C7AE]/20">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-editorial-serif text-[28px] font-semibold tracking-[0.14em] text-[#FFFFFF]"
            >
              VINIX
            </a>
            <p className="mt-4 text-[17px] leading-[1.75] text-[#D8C7AE] max-w-[440px]">
              비닉스구강붕해필름 100mg (Vinix ODF 100mg) 공식 제품 정보 및 중장년 남성 라이프스타일 브랜드 캠페인 페이지입니다.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[15px] font-semibold tracking-[0.14em] uppercase text-[#AA8A5B] mb-4">
              바로가기
            </p>
            <ul className="space-y-3 text-[17px]">
              <li>
                <a href="#lifestyle" className="hover:text-[#FFFFFF] transition-colors">
                  라이프스타일
                </a>
              </li>
              <li>
                <a href="#philosophy" className="hover:text-[#FFFFFF] transition-colors">
                  브랜드 철학
                </a>
              </li>
              <li>
                <a href="#product-info" className="hover:text-[#FFFFFF] transition-colors">
                  제품 정보
                </a>
              </li>
              <li>
                <a href="#eeat-guide" className="hover:text-[#FFFFFF] transition-colors">
                  복용·제형 가이드
                </a>
              </li>
              <li>
                <a href="#safety-info" className="hover:text-[#FFFFFF] transition-colors">
                  안전정보
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FFFFFF] transition-colors">
                  자주 묻는 질문
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[15px] font-semibold tracking-[0.14em] uppercase text-[#AA8A5B] mb-4">
              의약품 정보 및 법적 고지
            </p>
            <div className="space-y-3 text-[16px] leading-[1.75] text-[#D8C7AE]/90">
              <p>
                본 제품은 의사 처방이 필요한 <strong className="text-[#FFFFFF] font-semibold">전문의약품</strong>입니다. 본 페이지는 의약품 구매·판매를 유도하거나 효능을 보증하지 않으며, 객관적인 제품 정보와 안전 수칙 안내를 목적으로 합니다.
              </p>
              <p>
                주성분: 실데나필시트르산염 <span aria-hidden="true">·</span> 제형: 구강붕해필름
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[15px] text-[#D8C7AE]/85">
          <p>© VINIX Product Information Portal. All rights reserved.</p>
          <p>사용 전 의사 및 약사와 반드시 상담하십시오.</p>
        </div>
      </div>
    </footer>
  );
}

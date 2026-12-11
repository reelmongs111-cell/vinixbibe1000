import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LifestyleSection } from './components/LifestyleSection';
import { BrandMessageSection } from './components/BrandMessageSection';
import { ProductSection } from './components/ProductSection';
import { ExpertiseExperienceSection } from './components/ExpertiseExperienceSection';
import { SafetySection } from './components/SafetySection';
import { FaqSection } from './components/FaqSection';
import { FinalBrandSection } from './components/FinalBrandSection';
import { Footer } from './components/Footer';

export default function App() {
  const [showTempDownload, setShowTempDownload] = useState(false);

  useEffect(() => {
    if (import.meta.env.DEV) {
      setShowTempDownload(true);
    }
  }, []);

  const handleDownloadZip = async () => {
    const res = await fetch('/__temp_download_zip');
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vinix-vibe-clean.zip';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#242424]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <LifestyleSection />
        <BrandMessageSection />
        <ProductSection />
        <ExpertiseExperienceSection />
        <SafetySection />
        <FaqSection />
        <FinalBrandSection />
      </main>
      <Footer />
      {showTempDownload && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#172333] text-[#F6F3EC] border border-[#AA8A5B] p-4 shadow-xl max-w-xs">
          <p className="text-[14px] font-semibold mb-2">임시 프로젝트 ZIP 다운로드 (1.7MB)</p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleDownloadZip}
              className="w-full py-2.5 px-4 bg-[#AA8A5B] text-[#172333] font-bold text-[14px] cursor-pointer hover:bg-[#c09f6d] transition-colors"
            >
              ZIP 파일 다운로드
            </button>
            <a
              href="/__temp_download_zip"
              download="vinix-vibe-clean.zip"
              className="text-center text-[12px] underline text-[#D8C7AE]"
            >
              버튼이 안 되면 여기 클릭
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

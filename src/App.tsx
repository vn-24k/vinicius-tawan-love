import React, { Suspense, lazy, useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { FloatingHeartsCanvas } from './components/FloatingHeartsCanvas';
import { TranscontinentalAtmosphere } from './components/TranscontinentalAtmosphere';
import { MagneticMarquee } from './components/MagneticMarquee';
import { LanguageProvider } from './context/LanguageContext';
import { soundEngine } from './audio/CinematicAudio';

// Seções abaixo da dobra carregadas sob demanda (code-splitting), reduzindo o JS inicial
const StorySection = lazy(() => import('./components/StorySection').then((m) => ({ default: m.StorySection })));
const ChaptersSection = lazy(() => import('./components/ChaptersSection').then((m) => ({ default: m.ChaptersSection })));
const CulinaryShowcase = lazy(() => import('./components/CulinaryShowcase').then((m) => ({ default: m.CulinaryShowcase })));
const CulturalAlchemy = lazy(() => import('./components/CulturalAlchemy').then((m) => ({ default: m.CulturalAlchemy })));
const VowsAndGuestbook = lazy(() => import('./components/VowsAndGuestbook').then((m) => ({ default: m.VowsAndGuestbook })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));

/** Espaço reservado enquanto uma seção carrega (evita saltos de layout). */
const SectionFallback: React.FC = () => <div className="min-h-[60vh]" aria-hidden="true" />;

/** Após carregar as seções sob demanda, rola até a âncora da URL (ex.: /#votos). */
const ScrollToHashOnLoad: React.FC = () => {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return null;
};

function MainApp() {
  const [audioActive, setAudioActive] = useState(false);

  const handleToggleAudio = async () => {
    const newState = await soundEngine.toggle();
    setAudioActive(newState);
  };

  return (
    <div className="relative min-h-screen bg-[#07050a] text-[#FAF8F5] selection:bg-[#d4a359] selection:text-black">
      {/* Link "pular para o conteúdo" para navegação por teclado */}
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#d4a359] focus:text-[#090710] focus:font-bold focus:text-sm"
      >
        Pular para o conteúdo
      </a>

      {/* 8K Living Transcontinental Atmosphere (Rio de Janeiro, Bangkok Wat Arun, Yi Peng Lanterns, Amazonia) */}
      <TranscontinentalAtmosphere />

      {/* Dynamic Starfield Canvas Background from Arsenal */}
      <StarfieldCanvas intensity={0.7} />

      {/* Romantic Ambient Floating Hearts & Mouse Trail Canvas */}
      <FloatingHeartsCanvas />

      {/* Main Content Sections */}
      <div className="relative z-10 flex flex-col">
        {/* Hero Section (Cream top fading into Dark Luxury, with Clocks & Live Weather, Language Switcher) */}
        <HeroSection
          audioActive={audioActive}
          onToggleAudio={handleToggleAudio}
        />

        <main id="conteudo" tabIndex={-1} className="flex flex-col focus:outline-none">
          {/* Kinetic Magnetic Marquee Ticker */}
          <MagneticMarquee speed={1.2} direction="left" />

          <Suspense fallback={<SectionFallback />}>
            {/* Section 02: Story & Asymmetric Visual with Heartbeat Sync */}
            <StorySection />

            {/* Section 03: Chapters & 3D Interactive Timeline Cards */}
            <ChaptersSection />

            {/* Section 03.5: Culinary Showcase (Cards de Rolagem de Comidas do Brasil & Tailândia) */}
            <CulinaryShowcase />

            {/* Second Kinetic Marquee Ribbon */}
            <MagneticMarquee speed={0.9} direction="right" />

            {/* Section 04: Cultural Alchemy & Flight Path Simulation */}
            <CulturalAlchemy />

            {/* Section 05: Vows & Interactive Guestbook with Confetti */}
            <VowsAndGuestbook />

            <ScrollToHashOnLoad />
          </Suspense>
        </main>

        {/* Section 06: Editorial Luxury Footer */}
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}

export default App;

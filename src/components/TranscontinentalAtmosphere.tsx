import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Compass, Moon, Sun, Trees } from 'lucide-react';
import { atmosphereImages } from '../data/images';
import { prefersReducedMotion } from '../lib/motion';

export type AtmosphereMode = 'fusion' | 'lanterns' | 'sanctuary' | 'metropolis';

interface AtmosphereOption {
  id: AtmosphereMode;
  namePt: string;
  nameTh: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ATMOSPHERES: AtmosphereOption[] = [
  {
    id: 'fusion',
    namePt: 'Fusão Panorâmica (Rio ⇄ Bangkok)',
    nameTh: 'ทไวไลท์ ริโอ ⇄ กรุงเทพฯ ไร้รอยต่อ',
    subtitle: 'Pão de Açúcar e Templos de Wat Arun em um só horizonte',
    icon: Sun,
  },
  {
    id: 'lanterns',
    namePt: 'Noite das Lanternas (Yi Peng)',
    nameTh: 'เทศกาลยี่เป็ง',
    subtitle: 'Milhares de lanternas sagradas no céu noturno',
    icon: Sparkles,
  },
  {
    id: 'sanctuary',
    namePt: 'Amazônia & Buda Sagrado',
    nameTh: 'ป่าอเมซอน & วัดศักดิ์สิทธิ์',
    subtitle: 'Florestas tropicais e templos milenares fundidos',
    icon: Trees,
  },
  {
    id: 'metropolis',
    namePt: 'São Paulo ⇄ Bangkok Noturna',
    nameTh: 'แสงไฟเซาเปาโล & กรุงเทพฯ',
    subtitle: 'A vibração luminosa contínua das duas capitais',
    icon: Moon,
  },
];

const STORAGE_KEY = 'vt_atmosphere_mode';
const VALID_MODES: AtmosphereMode[] = ['fusion', 'lanterns', 'sanctuary', 'metropolis'];

const readSavedMode = (): AtmosphereMode => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as AtmosphereMode | null;
    if (saved && VALID_MODES.includes(saved)) return saved;
  } catch {
    // localStorage indisponível (modo privado/bloqueado): mantém o padrão
  }
  return 'fusion';
};

export const TranscontinentalAtmosphere: React.FC = () => {
  const [mode, setMode] = useState<AtmosphereMode>(readSavedMode);
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  // Só baixa a imagem de um cenário quando ele é exibido pela primeira vez
  // (antes, as 4 imagens de ~2,5 MB eram carregadas logo na abertura do site).
  const [loadedModes, setLoadedModes] = useState<AtmosphereMode[]>(() => [mode]);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    // Parallax desativado para quem prefere menos movimento
    if (prefersReducedMotion()) return;
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const progress = maxScroll > 0 ? Math.min(Math.max(currentY / maxScroll, 0), 1) : 0;
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setLoadedModes((prev) => (prev.includes(mode) ? prev : [...prev, mode]));
  }, [mode]);

  // Escape fecha o seletor de cenários e devolve o foco ao botão
  useEffect(() => {
    if (!isSelectorOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSelectorOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isSelectorOpen]);

  const handleSelectMode = (newMode: AtmosphereMode) => {
    setMode(newMode);
    try {
      localStorage.setItem(STORAGE_KEY, newMode);
    } catch {
      // ignora falha de armazenamento
    }
  };

  const bgImageProps = (id: AtmosphereMode, sizes: string) => {
    const img = atmosphereImages[id];
    return {
      src: img.src,
      srcSet: img.srcSet,
      sizes,
      width: img.width,
      height: img.height,
      decoding: 'async' as const,
      fetchPriority: (id === mode ? 'high' : 'low') as 'high' | 'low',
    };
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#07050a]">
      {/* As imagens de fundo são decorativas (alt vazio); o nome do cenário aparece no seletor. */}
      {/* =========================================================================
          CAMADA 1 (PRINCIPAL): FUSÃO PANORÂMICA TOTALMENTE CONTÍNUA (RIO ⇄ BANGKOK)
          Jornada contínua de scroll: do amanhecer dourado no Brasil aos templos de Bangkok
          Nitidez cristalina, alto contraste e movimento contínuo como um só mundo
      ========================================================================== */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          mode === 'fusion' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translate3d(${-scrollProgress * 25}%, ${-scrollProgress * 45}px, 0)`,
          transition: 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      >
        {loadedModes.includes('fusion') && (
          <img
            {...bgImageProps('fusion', '135vw')}
            alt=""
            className="w-[135vw] min-w-[135vw] max-w-none h-[115vh] object-cover object-[center_30%] filter brightness-[1.04] contrast-[1.24] saturate-[1.3] drop-shadow-2xl"
          />
        )}

        {/* Vinheta sutil e nobre preservando 100% da nitidez e contraste da imagem */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/45 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,184,105,0.08)_0%,transparent_75%)] pointer-events-none" />
      </div>

      {/* =========================================================================
          CAMADA 2: FESTIVAL DAS LANTERNAS YI PENG (CÉU VIVO COM MILHARES DE LUZES)
          As lanternas ascendem com o scroll de forma poética e contínua
      ========================================================================== */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          mode === 'lanterns' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translate3d(0, ${-scrollProgress * 15}%, 0)`,
          transition: 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      >
        {loadedModes.includes('lanterns') && (
          <img
            {...bgImageProps('lanterns', '100vw')}
            alt=""
            className="w-full h-[130vh] object-cover object-center filter brightness-[1.02] contrast-[1.24] saturate-[1.35] drop-shadow-2xl"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/50 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(229,184,105,0.2)_0%,transparent_65%)] pointer-events-none" />
      </div>

      {/* =========================================================================
          CAMADA 3: AMAZÔNIA & BUDA SAGRADO (PANORAMA CONTÍNUO SEM CORTES)
      ========================================================================== */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          mode === 'sanctuary' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translate3d(${-scrollProgress * 25}%, ${-scrollProgress * 45}px, 0)`,
          transition: 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      >
        {loadedModes.includes('sanctuary') && (
          <img
            {...bgImageProps('sanctuary', '135vw')}
            alt=""
            className="w-[135vw] min-w-[135vw] max-w-none h-[115vh] object-cover object-[center_35%] filter brightness-[1.03] contrast-[1.22] saturate-[1.28] drop-shadow-2xl"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/45 pointer-events-none" />
      </div>

      {/* =========================================================================
          CAMADA 4: SÃO PAULO ⇄ BANGKOK NOTURNA (PANORAMA METROPOLITANO CONTÍNUO)
      ========================================================================== */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          mode === 'metropolis' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translate3d(${-scrollProgress * 25}%, ${-scrollProgress * 45}px, 0)`,
          transition: 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      >
        {loadedModes.includes('metropolis') && (
          <img
            {...bgImageProps('metropolis', '135vw')}
            alt=""
            className="w-[135vw] min-w-[135vw] max-w-none h-[115vh] object-cover object-[center_40%] filter brightness-[1.05] contrast-[1.25] saturate-[1.30] drop-shadow-2xl"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/50 pointer-events-none" />
      </div>

      {/* =========================================================================
          CAMADA DE PARTÍCULAS DE LANTERNAS FLUTUANTES (YI PENG FLOATING EMBERS)
      ========================================================================== */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="lantern-particle lp-1" />
        <div className="lantern-particle lp-2" />
        <div className="lantern-particle lp-3" />
        <div className="lantern-particle lp-4" />
        <div className="lantern-particle lp-5" />
        <div className="lantern-particle lp-6" />
        <div className="lantern-particle lp-7" />
        <div className="lantern-particle lp-8" />
      </div>

      {/* =========================================================================
          CONTROLE INTERATIVO FLUTUANTE DE AMBIENTES (ATMOSPHERE SELECTOR PILL)
      ========================================================================== */}
      <aside aria-label="Controle de Cenário Atmosférico" className="fixed bottom-6 left-6 z-50 pointer-events-auto flex flex-col items-start gap-2">
        {isSelectorOpen && (
          <div
            id="seletor-cenarios"
            role="group"
            aria-label="Escolha o cenário de fundo"
            className="p-3 rounded-2xl bg-black/95 backdrop-blur-2xl border border-[#d4a359]/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col gap-1.5 w-72 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="px-2 py-1 flex items-center justify-between border-b border-[#d4a359]/20 pb-2">
              <span className="text-[11px] font-mono tracking-widest text-[#d4a359] uppercase font-bold flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#d4a359]" />
                Atmosferas Contínuas 8K
              </span>
              <span className="text-[10px] font-mono text-stone-300">BR ⇄ TH</span>
            </div>
            {ATMOSPHERES.map((atm) => {
              const Icon = atm.icon;
              const isSelected = mode === atm.id;
              return (
                <button
                  key={atm.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectMode(atm.id)}
                  className={`w-full px-3 py-2.5 rounded-xl text-left transition-all flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-[#d4a359]/30 border border-[#d4a359] text-white shadow-md'
                      : 'hover:bg-white/10 text-stone-200 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${isSelected ? 'text-[#d4a359]' : 'text-stone-300'}`} />
                  <div>
                    <div className="text-xs font-semibold leading-tight">{atm.namePt}</div>
                    <div className="text-[10px] text-stone-300 font-mono mt-0.5">{atm.subtitle}</div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Botão de Toggle do Menu de Cenários */}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setIsSelectorOpen(!isSelectorOpen)}
          aria-expanded={isSelectorOpen}
          aria-controls="seletor-cenarios"
          title="Alternar atmosfera e cenário cinematográfico de fundo"
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-black/85 hover:bg-black/95 backdrop-blur-xl border border-[#d4a359]/50 hover:border-[#d4a359] text-white text-xs font-mono shadow-[0_10px_30px_rgba(0,0,0,0.8)] transition-all duration-300 group hover:scale-105"
        >
          <Sparkles className="w-4 h-4 text-[#d4a359] animate-spin group-hover:rotate-180 transition-transform duration-700" />
          <span className="hidden sm:inline font-medium">Cenário:</span>
          <span className="text-[#e5b869] font-bold">
            {ATMOSPHERES.find((a) => a.id === mode)?.namePt.split('(')[0].trim()}
          </span>
        </button>
      </aside>
    </div>
  );
};

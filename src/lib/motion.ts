// Utilitários de performance e acessibilidade para animações em canvas.

/** Usuário pediu menos movimento no sistema operacional. */
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Telas pequenas (celulares) recebem menos partículas para poupar CPU/bateria. */
export const isSmallScreen = (): boolean =>
  typeof window !== 'undefined' && window.innerWidth < 768;

/** Dispositivo com mouse/trackpad (evita efeitos de rastro em telas de toque). */
export const hasFinePointer = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(pointer: fine)').matches;

/** devicePixelRatio limitado, para não multiplicar o custo de desenho em telas de alta densidade. */
export const cappedDpr = (max = 2): number =>
  Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, max);

interface LoopOptions {
  /** Elemento observado: o loop pausa quando ele sai da tela. */
  observe?: Element | null;
}

/**
 * Loop de requestAnimationFrame que pausa automaticamente quando a aba fica oculta
 * ou quando o elemento observado sai da área visível. Retorna uma função de limpeza.
 */
export function startAnimationLoop(frame: () => void, options: LoopOptions = {}): () => void {
  let animId = 0;
  let running = false;
  let tabVisible = !document.hidden;
  let inView = true;

  const tick = () => {
    frame();
    animId = requestAnimationFrame(tick);
  };

  const update = () => {
    const shouldRun = tabVisible && inView;
    if (shouldRun && !running) {
      running = true;
      animId = requestAnimationFrame(tick);
    } else if (!shouldRun && running) {
      running = false;
      cancelAnimationFrame(animId);
    }
  };

  const onVisibility = () => {
    tabVisible = !document.hidden;
    update();
  };
  document.addEventListener('visibilitychange', onVisibility);

  let observer: IntersectionObserver | null = null;
  if (options.observe && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        update();
      },
      { rootMargin: '100px' }
    );
    observer.observe(options.observe);
  }

  update();

  return () => {
    running = false;
    cancelAnimationFrame(animId);
    document.removeEventListener('visibilitychange', onVisibility);
    observer?.disconnect();
  };
}

import React, { useState, useEffect, useRef } from 'react';

export default function KaraokeReader({
  text,
  containerRef,
  isPlaying,
  togglePlay,
  theme,
  fontFamily,
  fontSize,
  lineHeight,
  letterSpacing,
  textAlign,
  highlightColor = 'amber', // amber, cyan, green, fuchsia
  scrollProgress
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const paragraphRefs = useRef([]);

  const isHighContrast = theme === 'highcontrast';

  // Split text into paragraphs
  const paragraphs = text
    .split('\n')
    .filter(p => p.trim().length > 0);

  // Map font class name
  const fontClass = 
    fontFamily === 'serif' ? 'font-serif' :
    fontFamily === 'dyslexic' ? 'font-dyslexic' :
    'font-sans';

  // Map theme class
  const themeClass = 
    theme === 'light' ? 'theme-light' :
    theme === 'dark' ? 'theme-dark' :
    theme === 'sepia' ? 'theme-sepia' :
    theme === 'mint' ? 'theme-mint' :
    'theme-highcontrast';

  // Dynamically calculate which paragraph is currently in the active reading zone
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const containerRect = container.getBoundingClientRect();
      // Target reading line is positioned at ~35% from the top of the container
      const targetY = containerRect.top + containerRect.height * 0.35;

      let closestIdx = 0;
      let minDistance = Infinity;

      paragraphRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const paragraphCenter = rect.top + rect.height / 2;
        const distance = Math.abs(paragraphCenter - targetY);

        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    // Calculate initial & listen to scroll events
    handleScroll();
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [containerRef, text]);

  // Color styles for active highlighted text vs non-active text
  const getActiveTextStyles = (isActive) => {
    if (!isActive) {
      // Inactive paragraph style (crisp text with soft opacity contrast)
      return isHighContrast
        ? 'opacity-40 transition-all duration-300'
        : 'opacity-40 hover:opacity-75 transition-all duration-300';
    }

    // Active paragraph style: Distinct color highlight with bold weight and glow
    if (isHighContrast) {
      return 'text-[#FFFF00] font-black scale-[1.02] origin-left drop-shadow-[0_0_12px_rgba(255,255,0,0.8)] transition-all duration-300';
    }

    switch (highlightColor) {
      case 'cyan':
        return theme === 'light'
          ? 'text-cyan-600 font-extrabold scale-[1.02] origin-left transition-all duration-300'
          : 'text-cyan-300 font-extrabold scale-[1.02] origin-left drop-shadow-[0_0_10px_rgba(34,211,238,0.5)] transition-all duration-300';
      case 'green':
        return theme === 'light'
          ? 'text-emerald-600 font-extrabold scale-[1.02] origin-left transition-all duration-300'
          : 'text-emerald-400 font-extrabold scale-[1.02] origin-left drop-shadow-[0_0_10px_rgba(52,211,153,0.5)] transition-all duration-300';
      case 'fuchsia':
        return theme === 'light'
          ? 'text-fuchsia-600 font-extrabold scale-[1.02] origin-left transition-all duration-300'
          : 'text-fuchsia-400 font-extrabold scale-[1.02] origin-left drop-shadow-[0_0_10px_rgba(232,121,249,0.5)] transition-all duration-300';
      case 'amber':
      default:
        return theme === 'light'
          ? 'text-amber-600 font-extrabold scale-[1.02] origin-left transition-all duration-300'
          : 'text-amber-400 font-extrabold scale-[1.02] origin-left drop-shadow-[0_0_10px_rgba(251,191,36,0.5)] transition-all duration-300';
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-140px)] overflow-hidden flex flex-col justify-between">
      
      {/* Live Region for Screen Readers (WCAG 2.1 AA) */}
      <div 
        aria-live="polite" 
        aria-atomic="true" 
        className="sr-only"
      >
        {isPlaying ? `Lectura en curso. Párrafo ${activeIndex + 1} de ${paragraphs.length}. Progreso ${Math.round(scrollProgress)} por ciento.` : 'Lectura pausada.'}
      </div>

      {/* Scrollable Crisp Reading Area */}
      <main
        ref={containerRef}
        role="region"
        aria-label="Área de lectura con resaltado de párrafo activo"
        tabIndex={0}
        onClick={togglePlay}
        className={`w-full h-full overflow-y-auto px-6 sm:px-12 md:px-24 pt-[calc(35vh-40px)] pb-[calc(50vh)] transition-colors cursor-pointer select-none sm:select-text ${themeClass} ${fontClass}`}
        style={{
          scrollBehavior: 'auto'
        }}
      >
        <div 
          className="max-w-4xl mx-auto flex flex-col gap-10 transition-all"
          style={{
            fontSize: `${fontSize}px`,
            lineHeight: lineHeight,
            letterSpacing: `${letterSpacing}px`,
            textAlign: textAlign
          }}
        >
          {paragraphs.length > 0 ? (
            paragraphs.map((paragraph, idx) => {
              const isActive = idx === activeIndex;
              return (
                <p 
                  key={idx} 
                  ref={el => paragraphRefs.current[idx] = el}
                  className={`p-3 rounded-2xl transition-all duration-300 ${getActiveTextStyles(isActive)}`}
                >
                  {paragraph}
                </p>
              );
            })
          ) : (
            <div className="text-center py-20 opacity-70">
              <p>No se ha ingresado texto para leer.</p>
              <p className="text-sm mt-2">Vuelve a la pestaña "Editar" para escribir o pegar un texto.</p>
            </div>
          )}
        </div>
      </main>

    </div>
  );
}

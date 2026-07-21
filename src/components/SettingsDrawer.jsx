import React, { useEffect, useRef } from 'react';
import { X, Type, Palette, Sun, Moon, Coffee, Leaf, Zap, AlignLeft, AlignCenter, Sparkles } from 'lucide-react';

export default function SettingsDrawer({
  isOpen,
  onClose,
  theme,
  onThemeChange,
  fontFamily,
  onFontFamilyChange,
  fontSize,
  onFontSizeChange,
  lineHeight,
  onLineHeightChange,
  letterSpacing,
  onLetterSpacingChange,
  textAlign,
  onTextAlignChange,
  highlightColor,
  onHighlightColorChange
}) {
  const drawerRef = useRef(null);
  const isHighContrast = theme === 'highcontrast';

  // Keyboard trap Esc to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isOpen && e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end">
      
      {/* Click backdrop to close */}
      <div 
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Content Container */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Panel de ajustes de accesibilidad y resalte de texto"
        className={`relative w-full max-w-md h-full shadow-2xl overflow-y-auto p-6 flex flex-col gap-6 transition-transform ${
          isHighContrast ? 'bg-black text-yellow-300 border-l border-yellow-400' :
          theme === 'light' ? 'bg-white text-slate-900' :
          theme === 'dark' ? 'bg-slate-900 text-slate-100 border-l border-slate-800' :
          theme === 'sepia' ? 'bg-[#F4ECD8] text-[#30231D] border-l border-[#D3C4A5]' :
          'bg-[#E8F5E9] text-[#1B3B2B] border-l border-[#B2D8B7]'
        }`}
      >
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-4 border-b border-current/20">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-bold">Ajustes de Lectura</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar panel de ajustes"
            className="p-2 rounded-xl border border-current/20 hover:bg-current/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. Resalte de Texto Activo (Active Text Highlight Color) */}
        <section aria-label="Color de Resalte del Texto Activo" className="flex flex-col gap-3">
          <h3 className="text-sm font-bold uppercase tracking-wider opacity-80 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Color del Texto Destacado
          </h3>
          <p className="text-xs opacity-75">
            El texto que pasa por la línea de lectura cambiará automáticamente a este color sin franjas borrosas.
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => onHighlightColorChange('amber')}
              aria-pressed={highlightColor === 'amber'}
              className={`p-3 rounded-xl border flex items-center gap-2 text-xs font-extrabold transition-all ${
                highlightColor === 'amber'
                  ? 'border-amber-400 bg-amber-400/20 text-amber-500 ring-2 ring-amber-400'
                  : 'border-current/20 hover:bg-current/10'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full bg-amber-400 shadow-sm" />
              <span>Ámbar / Dorado</span>
            </button>

            <button
              onClick={() => onHighlightColorChange('cyan')}
              aria-pressed={highlightColor === 'cyan'}
              className={`p-3 rounded-xl border flex items-center gap-2 text-xs font-extrabold transition-all ${
                highlightColor === 'cyan'
                  ? 'border-cyan-400 bg-cyan-400/20 text-cyan-400 ring-2 ring-cyan-400'
                  : 'border-current/20 hover:bg-current/10'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full bg-cyan-400 shadow-sm" />
              <span>Azul Cían</span>
            </button>

            <button
              onClick={() => onHighlightColorChange('green')}
              aria-pressed={highlightColor === 'green'}
              className={`p-3 rounded-xl border flex items-center gap-2 text-xs font-extrabold transition-all ${
                highlightColor === 'green'
                  ? 'border-emerald-400 bg-emerald-400/20 text-emerald-400 ring-2 ring-emerald-400'
                  : 'border-current/20 hover:bg-current/10'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 shadow-sm" />
              <span>Verde Esmeralda</span>
            </button>

            <button
              onClick={() => onHighlightColorChange('fuchsia')}
              aria-pressed={highlightColor === 'fuchsia'}
              className={`p-3 rounded-xl border flex items-center gap-2 text-xs font-extrabold transition-all ${
                highlightColor === 'fuchsia'
                  ? 'border-fuchsia-400 bg-fuchsia-400/20 text-fuchsia-400 ring-2 ring-fuchsia-400'
                  : 'border-current/20 hover:bg-current/10'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full bg-fuchsia-400 shadow-sm" />
              <span>Púrpura / Magenta</span>
            </button>
          </div>
        </section>

        {/* 2. Theme / Contrast Selection */}
        <section aria-label="Selección de Temas y Contraste" className="flex flex-col gap-3 pt-4 border-t border-current/20">
          <h3 className="text-sm font-bold uppercase tracking-wider opacity-80 flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-500" />
            Temas de Contraste (WCAG)
          </h3>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => onThemeChange('light')}
              aria-pressed={theme === 'light'}
              className={`p-3 rounded-xl border flex items-center gap-2.5 text-sm font-semibold transition-all ${
                theme === 'light'
                  ? 'border-amber-500 ring-2 ring-amber-500 bg-slate-100 text-slate-900'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Claro</span>
            </button>

            <button
              onClick={() => onThemeChange('dark')}
              aria-pressed={theme === 'dark'}
              className={`p-3 rounded-xl border flex items-center gap-2.5 text-sm font-semibold transition-all ${
                theme === 'dark'
                  ? 'border-amber-500 ring-2 ring-amber-500 bg-slate-800 text-white'
                  : 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Moon className="w-4 h-4 text-indigo-400" />
              <span>Oscuro</span>
            </button>

            <button
              onClick={() => onThemeChange('sepia')}
              aria-pressed={theme === 'sepia'}
              className={`p-3 rounded-xl border flex items-center gap-2.5 text-sm font-semibold transition-all ${
                theme === 'sepia'
                  ? 'border-amber-700 ring-2 ring-amber-700 bg-[#EADFC9] text-[#30231D]'
                  : 'border-[#D3C4A5] bg-[#F4ECD8] text-[#30231D] hover:bg-[#EADFC9]'
              }`}
            >
              <Coffee className="w-4 h-4 text-amber-700" />
              <span>Sepia</span>
            </button>

            <button
              onClick={() => onThemeChange('mint')}
              aria-pressed={theme === 'mint'}
              className={`p-3 rounded-xl border flex items-center gap-2.5 text-sm font-semibold transition-all ${
                theme === 'mint'
                  ? 'border-emerald-600 ring-2 ring-emerald-600 bg-[#D0E7D2] text-[#1B3B2B]'
                  : 'border-[#B2D8B7] bg-[#E8F5E9] text-[#1B3B2B] hover:bg-[#D0E7D2]'
              }`}
            >
              <Leaf className="w-4 h-4 text-emerald-600" />
              <span>Menta</span>
            </button>
          </div>

          <button
            onClick={() => onThemeChange('highcontrast')}
            aria-pressed={theme === 'highcontrast'}
            className={`w-full p-3.5 rounded-xl border-2 flex items-center justify-between text-sm font-extrabold transition-all ${
              theme === 'highcontrast'
                ? 'bg-black text-yellow-300 border-yellow-400 ring-4 ring-yellow-400/50 shadow-lg'
                : 'bg-black text-yellow-300 border-yellow-400/60 hover:border-yellow-400'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Zap className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span>Alto Contraste (Amarillo / Negro Puro)</span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded bg-yellow-400 text-black font-bold">
              WCAG AAA
            </span>
          </button>
        </section>

        {/* 3. Typography Controls */}
        <section aria-label="Ajustes de Tipografía" className="flex flex-col gap-4 pt-4 border-t border-current/20 pb-6">
          <h3 className="text-sm font-bold uppercase tracking-wider opacity-80 flex items-center gap-2">
            <Type className="w-4 h-4 text-amber-500" />
            Tipografía y Formato
          </h3>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold">Familia de Fuente:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => onFontFamilyChange('sans')}
                aria-pressed={fontFamily === 'sans'}
                className={`p-2.5 rounded-xl border text-xs font-sans font-semibold transition-all ${
                  fontFamily === 'sans' ? 'border-amber-500 bg-amber-500/20 font-bold' : 'border-current/20 hover:bg-current/10'
                }`}
              >
                Sans-serif
              </button>
              <button
                onClick={() => onFontFamilyChange('serif')}
                aria-pressed={fontFamily === 'serif'}
                className={`p-2.5 rounded-xl border text-xs font-serif font-semibold transition-all ${
                  fontFamily === 'serif' ? 'border-amber-500 bg-amber-500/20 font-bold' : 'border-current/20 hover:bg-current/10'
                }`}
              >
                Merriweather
              </button>
              <button
                onClick={() => onFontFamilyChange('dyslexic')}
                aria-pressed={fontFamily === 'dyslexic'}
                className={`p-2.5 rounded-xl border text-xs font-dyslexic font-semibold transition-all ${
                  fontFamily === 'dyslexic' ? 'border-amber-500 bg-amber-500/20 font-bold' : 'border-current/20 hover:bg-current/10'
                }`}
                title="Fuente optimizada para dislexia"
              >
                OpenDyslexic
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <label htmlFor="font-size-slider">Tamaño de Texto:</label>
              <span className="font-mono">{fontSize}px</span>
            </div>
            <input
              id="font-size-slider"
              type="range"
              min={18}
              max={54}
              step={2}
              value={fontSize}
              onChange={(e) => onFontSizeChange(Number(e.target.value))}
              className="accent-amber-500 h-2 bg-current/20 rounded-lg cursor-pointer"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <label htmlFor="line-height-slider">Interlineado:</label>
              <span className="font-mono">{lineHeight}</span>
            </div>
            <input
              id="line-height-slider"
              type="range"
              min={1.2}
              max={2.6}
              step={0.1}
              value={lineHeight}
              onChange={(e) => onLineHeightChange(Number(e.target.value))}
              className="accent-amber-500 h-2 bg-current/20 rounded-lg cursor-pointer"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <label htmlFor="letter-spacing-slider">Espaciado de Letras:</label>
              <span className="font-mono">{letterSpacing}px</span>
            </div>
            <input
              id="letter-spacing-slider"
              type="range"
              min={0}
              max={6}
              step={0.5}
              value={letterSpacing}
              onChange={(e) => onLetterSpacingChange(Number(e.target.value))}
              className="accent-amber-500 h-2 bg-current/20 rounded-lg cursor-pointer"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold">Alineación del Texto:</label>
            <div className="flex gap-2">
              <button
                onClick={() => onTextAlignChange('left')}
                aria-pressed={textAlign === 'left'}
                className={`flex-1 p-2 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all ${
                  textAlign === 'left' ? 'border-amber-500 bg-amber-500/20 font-bold' : 'border-current/20 hover:bg-current/10'
                }`}
              >
                <AlignLeft className="w-4 h-4" />
                Izquierda
              </button>
              <button
                onClick={() => onTextAlignChange('center')}
                aria-pressed={textAlign === 'center'}
                className={`flex-1 p-2 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all ${
                  textAlign === 'center' ? 'border-amber-500 bg-amber-500/20 font-bold' : 'border-current/20 hover:bg-current/10'
                }`}
              >
                <AlignCenter className="w-4 h-4" />
                Centro
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

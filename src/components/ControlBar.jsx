import React from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Gauge, 
  Sparkles, 
  Sliders, 
  Maximize, 
  Minimize, 
  Plus, 
  Minus 
} from 'lucide-react';

export default function ControlBar({
  isPlaying,
  onTogglePlay,
  speed,
  onSpeedChange,
  onReset,
  scrollProgress,
  theme,
  onOpenSettings,
  isFullscreen,
  onToggleFullscreen
}) {
  const isHighContrast = theme === 'highcontrast';

  const setPresetSpeed = (targetSpeed) => {
    onSpeedChange(targetSpeed);
  };

  return (
    <footer
      aria-label="Barra flotante de controles de lectura"
      className="fixed bottom-0 left-0 right-0 z-40 p-2 sm:p-4 pointer-events-none"
    >
      <div className="max-w-4xl mx-auto pointer-events-auto flex flex-col gap-2">
        
        {/* Progress Bar */}
        <div 
          role="progressbar" 
          aria-label="Progreso de lectura" 
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
          className={`w-full h-2 rounded-full overflow-hidden border ${
            isHighContrast ? 'bg-black border-yellow-400' : 'bg-slate-900/40 border-white/20 backdrop-blur'
          }`}
        >
          <div 
            className={`h-full transition-all duration-150 ${
              isHighContrast ? 'bg-yellow-400' : 'bg-gradient-to-r from-amber-500 to-amber-400'
            }`}
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Main Floating Bar */}
        <div 
          role="toolbar"
          aria-label="Herramientas de reproducción y velocidad"
          className={`p-3 sm:p-4 rounded-2xl border shadow-2xl backdrop-blur-md flex flex-wrap items-center justify-between gap-3 sm:gap-4 transition-colors ${
            isHighContrast ? 'bg-black border-yellow-400 text-yellow-300' :
            theme === 'light' ? 'bg-white/95 border-slate-300 text-slate-900' :
            theme === 'dark' ? 'bg-slate-900/95 border-slate-800 text-slate-100' :
            theme === 'sepia' ? 'bg-[#EADFC9]/95 border-[#D3C4A5] text-[#30231D]' :
            'bg-[#D0E7D2]/95 border-[#B2D8B7] text-[#1B3B2B]'
          }`}
        >
          {/* Left section: Play/Pause & Reset */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onTogglePlay}
              aria-label={isPlaying ? "Pausar desplazamiento (Tecla Espacio)" : "Iniciar desplazamiento (Tecla Espacio)"}
              className={`px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 text-base transition-all shadow-md active:scale-95 ${
                isHighContrast
                  ? 'bg-yellow-400 text-black hover:bg-yellow-300 ring-2 ring-yellow-400'
                  : isPlaying
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5 fill-current" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>Reproducir</span>
                </>
              )}
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] uppercase font-mono rounded bg-black/20 text-current opacity-80">
                Espacio
              </kbd>
            </button>

            <button
              onClick={onReset}
              aria-label="Reiniciar lectura desde el principio (Tecla R)"
              className="p-2.5 rounded-xl border border-current/20 hover:bg-current/10 transition-colors flex items-center justify-center"
              title="Ir al inicio (R)"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Center section: Speed Slider & Fine Tuning */}
          <div className="flex-1 min-w-[220px] max-w-sm flex items-center gap-3 px-2">
            <Gauge className="w-5 h-5 flex-shrink-0 opacity-80" />
            
            <div className="flex-1 flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <label htmlFor="speed-slider" className="cursor-pointer">
                  Velocidad:
                </label>
                <span className="font-mono bg-current/10 px-2 py-0.5 rounded text-xs">
                  {speed} px/s
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onSpeedChange(speed - 5)}
                  aria-label="Disminuir velocidad en 5 píxeles por segundo"
                  className="p-1 rounded hover:bg-current/10 transition-colors text-xs font-bold"
                  title="Disminuir velocidad"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <input
                  id="speed-slider"
                  type="range"
                  min={5}
                  max={150}
                  step={5}
                  value={speed}
                  onChange={(e) => onSpeedChange(Number(e.target.value))}
                  aria-valuemin={5}
                  aria-valuemax={150}
                  aria-valuenow={speed}
                  aria-valuetext={`${speed} píxeles por segundo`}
                  className="flex-1 accent-amber-500 h-2 bg-current/20 rounded-lg cursor-pointer"
                />

                <button
                  onClick={() => onSpeedChange(speed + 5)}
                  aria-label="Aumentar velocidad en 5 píxeles por segundo"
                  className="p-1 rounded hover:bg-current/10 transition-colors text-xs font-bold"
                  title="Aumentar velocidad"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right section: Presets & Toggles */}
          <div className="flex items-center gap-2">
            
            {/* Speed Presets */}
            <div className="hidden lg:flex items-center gap-1 bg-current/10 p-1 rounded-xl">
              <button
                onClick={() => setPresetSpeed(15)}
                className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors ${speed === 15 ? 'bg-amber-500 text-slate-950' : 'hover:bg-current/10'}`}
                title="Velocidad Lenta (15 px/s)"
              >
                15
              </button>
              <button
                onClick={() => setPresetSpeed(35)}
                className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors ${speed === 35 ? 'bg-amber-500 text-slate-950' : 'hover:bg-current/10'}`}
                title="Velocidad Normal (35 px/s)"
              >
                35
              </button>
              <button
                onClick={() => setPresetSpeed(70)}
                className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors ${speed === 70 ? 'bg-amber-500 text-slate-950' : 'hover:bg-current/10'}`}
                title="Velocidad Rápida (70 px/s)"
              >
                70
              </button>
            </div>

            {/* Settings Drawer Trigger */}
            <button
              onClick={onOpenSettings}
              aria-label="Abrir panel de ajustes tipográficos, temas y color de resalte"
              className="p-2.5 rounded-xl border border-current/20 hover:bg-current/10 transition-colors flex items-center justify-center gap-1.5"
              title="Panel de Ajustes y Colores"
            >
              <Sliders className="w-5 h-5" />
              <span className="hidden md:inline text-xs font-semibold">Ajustes</span>
            </button>

            {/* Fullscreen Toggle */}
            <button
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? "Salir de pantalla completa" : "Modo pantalla completa"}
              className="p-2.5 rounded-xl border border-current/20 hover:bg-current/10 transition-colors hidden sm:flex items-center justify-center"
              title="Pantalla Completa"
            >
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}

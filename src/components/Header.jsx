import React from 'react';
import { Play, Edit3, HelpCircle, Eye, Settings, Sparkles } from 'lucide-react';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  theme, 
  onOpenShortcuts,
  onOpenSettings,
  wordCount 
}) {
  const isHighContrast = theme === 'highcontrast';

  return (
    <header 
      aria-label="Navegación y cabecera de KaraokeText"
      className={`sticky top-0 z-30 border-b px-4 py-3 sm:px-6 transition-colors shadow-sm ${
        theme === 'light' ? 'bg-white/95 border-slate-200 text-slate-900 backdrop-blur' :
        theme === 'dark' ? 'bg-slate-900/95 border-slate-800 text-slate-100 backdrop-blur' :
        theme === 'sepia' ? 'bg-[#EADFC9] border-[#D3C4A5] text-[#30231D]' :
        theme === 'mint' ? 'bg-[#D0E7D2] border-[#B2D8B7] text-[#1B3B2B]' :
        'bg-black border-yellow-400 text-yellow-300'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl flex items-center justify-center font-bold text-xl ${
            isHighContrast ? 'bg-yellow-400 text-black' : 'bg-gradient-to-tr from-amber-500 to-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
          }`}>
            <span>🎙️</span>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
              KaraokeText
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                isHighContrast ? 'border border-yellow-400 text-yellow-300' : 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
              }`}>
                WCAG 2.1 AA
              </span>
            </h1>
            <p className="text-xs opacity-80 hidden sm:block">
              Lectura asistida con desplazamiento automático y alta accesibilidad
            </p>
          </div>
        </div>

        {/* Tab Switcher & Action Tools */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Navigation Segmented Control */}
          <nav aria-label="Modo de vista" className="flex items-center p-1 rounded-xl bg-black/10 dark:bg-white/10 border border-current/10">
            <button
              onClick={() => setActiveTab('edit')}
              aria-pressed={activeTab === 'edit'}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'edit'
                  ? (isHighContrast ? 'bg-yellow-400 text-black font-bold' : 'bg-amber-500 text-slate-950 shadow')
                  : 'hover:opacity-80'
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>Editar</span>
            </button>

            <button
              onClick={() => setActiveTab('read')}
              aria-pressed={activeTab === 'read'}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'read'
                  ? (isHighContrast ? 'bg-yellow-400 text-black font-bold' : 'bg-amber-500 text-slate-950 shadow')
                  : 'hover:opacity-80'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Leer / Karaoke</span>
              {wordCount > 0 && (
                <span className="text-xs px-1.5 py-0.5 rounded-md bg-black/20 text-current">
                  {wordCount}
                </span>
              )}
            </button>
          </nav>

          {/* Quick Settings Drawer trigger button */}
          <button
            onClick={onOpenSettings}
            aria-label="Abrir panel de ajustes de accesibilidad y tipografía"
            className="p-2 rounded-xl border border-current/20 hover:bg-current/10 transition-colors flex items-center justify-center"
            title="Ajustes de Tipografía y Tema"
          >
            <Settings className="w-5 h-5" />
          </button>

          {/* Shortcuts modal trigger button */}
          <button
            onClick={onOpenShortcuts}
            aria-label="Ver atajos de teclado (Presiona signo de interrogación)"
            className="p-2 rounded-xl border border-current/20 hover:bg-current/10 transition-colors flex items-center justify-center"
            title="Atajos de Teclado (?)"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>

      </div>
    </header>
  );
}

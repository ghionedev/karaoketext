import React, { useEffect } from 'react';
import { X, Keyboard, Command } from 'lucide-react';

export default function ShortcutsModal({ isOpen, onClose, theme }) {
  const isHighContrast = theme === 'highcontrast';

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

  const shortcuts = [
    { key: 'Espacio / K', action: 'Reproducir / Pausar el auto-scroll' },
    { key: 'Flechas ↑ / ↓', action: 'Aumentar / Disminuir velocidad en 5 px/s' },
    { key: '[ / ]', action: 'Ajuste fino de velocidad' },
    { key: 'R / Inicio', action: 'Reiniciar y volver al principio del texto' },
    { key: 'G', action: 'Activar / Desactivar Línea Guía de Enfoque' },
    { key: 'M', action: 'Alternar entre vista Editar y Leer' },
    { key: '?', action: 'Abrir / Cerrar esta ventana de ayuda' },
    { key: 'Esc', action: 'Cerrar cuadros de diálogo y modales' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="fixed inset-0" 
        onClick={onClose} 
        aria-hidden="true" 
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Atajos de Teclado de KaraokeText"
        className={`relative w-full max-w-lg rounded-2xl p-6 shadow-2xl border flex flex-col gap-6 z-10 ${
          isHighContrast ? 'bg-black text-yellow-300 border-yellow-400' :
          theme === 'light' ? 'bg-white text-slate-900 border-slate-200' :
          theme === 'dark' ? 'bg-slate-900 text-slate-100 border-slate-800' :
          theme === 'sepia' ? 'bg-[#F4ECD8] text-[#30231D] border-[#D3C4A5]' :
          'bg-[#E8F5E9] text-[#1B3B2B] border-[#B2D8B7]'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-current/20">
          <div className="flex items-center gap-2.5">
            <Keyboard className="w-6 h-6 text-amber-500" />
            <h2 className="text-xl font-bold">Atajos de Teclado</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar ventana de atajos"
            className="p-1.5 rounded-xl border border-current/20 hover:bg-current/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shortcuts Table */}
        <div className="flex flex-col gap-3">
          {shortcuts.map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-center justify-between p-2.5 rounded-xl bg-current/5 border border-current/10"
            >
              <span className="text-sm font-medium">{item.action}</span>
              <kbd className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold shadow-sm ${
                isHighContrast ? 'bg-yellow-400 text-black' : 'bg-amber-500 text-slate-950'
              }`}>
                {item.key}
              </kbd>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <p className="text-xs opacity-75 text-center">
          Todos los controles son totalmente accesibles mediante la tecla <kbd className="px-1 py-0.5 rounded bg-current/20">Tab</kbd>.
        </p>

      </div>
    </div>
  );
}

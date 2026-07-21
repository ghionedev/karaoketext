import React from 'react';
import { Play, Clipboard, Trash2, FileText, Sparkles, BookOpen, Clock } from 'lucide-react';

const SAMPLE_TEXTS = {
  quijote: `En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor. Una olla de algo más vaca que carnero, salpicón las más noches, duelos y quebrantos los sábados, lantejas los viernes, algún palomino de añadidura los domingos, consumían las tres partes de su hacienda. El resto della concluían sayo de velarte, calzas de velludo para las fiestas, con sus pantuflos de lo mesmo, y los días de entresemana se honraba con su vellorí de lo más fino. Tenía en su casa una ama que pasaba de los cuarenta, y una sobrina que no llegaba a los veinte, y un mozo de campo y plaza, que así ensillaba el rocín como tomaba la podadera. Frisaba la edad de nuestro hidalgo con los cincuenta años; era de complexión recia, seco de carnes, enjuto de rostro, gran madrugador y amigo de la caza. Quieren decir que tenía el sobrenombre de Quijada, o Quesada, que en esto hay alguna diferencia en los autores que deste caso escriben; aunque, por conjeturas verosímiles, se deja entender que se llamaba Quijana. Pero esto importa poco a nuestro cuento; basta que en la puntualidad dél no se salga un punto de la verdad.`,
  accessibility: `La accesibilidad web (WCAG 2.1 AA) garantiza que todas las personas, independientemente de sus capacidades físicas, sensoriales o cognitivas, puedan acceder, comprender e interactuar de forma autónoma con el contenido digital. 

Esta aplicación KaraokeText integra principios fundamentales de diseño universal:
1. Perceptible: Soporte para fuentes legibles como OpenDyslexic, alto contraste (texto amarillo brillante sobre fondo negro puro) y una guía visual central para evitar distracciones.
2. Operable: Control total de desplazamiento mediante teclado (tecla Espacio para pausar/reanudar), velocidades ajustables y atajos directos.
3. Comprensible: Tipografía personalizable, control fino de interlineado y escala de texto adaptable para baja visión o dislexia.
4. Robusto: Estructura HTML5 semántica y etiquetas ARIA para lectores de pantalla.`,
  discurso: `Tengo un sueño de que un día esta nación se levantará y vivirá el verdadero significado de su credo: "Sostenemos que estas verdades son evidentes por sí mismas: que todos los hombres son creados iguales".

Tengo un sueño de que un día, en las rojas colinas de Georgia, los hijos de los antiguos esclavos y los hijos de los antiguos dueños de esclavos se sentarán juntos en la mesa de la fraternidad.

Tengo un sueño de que un día, incluso el estado de Mississippi, un estado sofocado por el calor de la injusticia y la opresión, se transformará en un oasis de libertad y justicia.`
};

export default function TextInputPanel({ 
  text, 
  setText, 
  onStartReading, 
  theme 
}) {
  const isHighContrast = theme === 'highcontrast';

  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  // Estimated reading time assuming ~150 words per minute
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 150));

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      if (clipboardText) {
        setText(clipboardText);
      }
    } catch (err) {
      console.error('No se pudo acceder al portapapeles:', err);
    }
  };

  const loadSample = (key) => {
    if (SAMPLE_TEXTS[key]) {
      setText(SAMPLE_TEXTS[key]);
    }
  };

  return (
    <section 
      aria-label="Panel de ingreso de texto"
      className="max-w-5xl mx-auto p-4 sm:p-6 my-6 flex flex-col gap-6"
    >
      {/* Action Banner */}
      <div className={`p-6 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm ${
        isHighContrast ? 'border-yellow-400 bg-black text-yellow-300' :
        theme === 'light' ? 'bg-white border-slate-200 text-slate-900' :
        theme === 'dark' ? 'bg-slate-800/80 border-slate-700 text-slate-100' :
        theme === 'sepia' ? 'bg-[#EADFC9] border-[#D3C4A5] text-[#30231D]' :
        'bg-[#D0E7D2] border-[#B2D8B7] text-[#1B3B2B]'
      }`}>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-amber-500" />
            Ingresa o Pega tu Texto
          </h2>
          <p className="text-sm opacity-80 mt-1">
            Escribe o pega el texto largo que deseas leer en modo teleprompter / karaoke.
          </p>
        </div>

        <button
          onClick={onStartReading}
          disabled={!text.trim()}
          className={`w-full md:w-auto px-6 py-3.5 rounded-xl font-bold flex items-center justify-center gap-3 text-lg transition-all shadow-lg ${
            !text.trim()
              ? 'opacity-40 cursor-not-allowed bg-gray-500 text-gray-200'
              : isHighContrast
              ? 'bg-yellow-400 text-black hover:bg-yellow-300 ring-2 ring-yellow-400'
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/30 hover:scale-[1.02] active:scale-95'
          }`}
        >
          <Play className="w-6 h-6 fill-current" />
          <span>Iniciar Lectura Karaoke</span>
        </button>
      </div>

      {/* Quick Text Preset Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold opacity-80 mr-2 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          Textos de Muestra:
        </span>
        <button
          onClick={() => loadSample('quijote')}
          className="px-3 py-1.5 rounded-lg border border-current/20 text-xs sm:text-sm font-medium hover:bg-current/10 transition-colors"
        >
          📖 Don Quijote
        </button>
        <button
          onClick={() => loadSample('accessibility')}
          className="px-3 py-1.5 rounded-lg border border-current/20 text-xs sm:text-sm font-medium hover:bg-current/10 transition-colors"
        >
          ♿ Accesibilidad (WCAG)
        </button>
        <button
          onClick={() => loadSample('discurso')}
          className="px-3 py-1.5 rounded-lg border border-current/20 text-xs sm:text-sm font-medium hover:bg-current/10 transition-colors"
        >
          🎤 Discurso Famoso
        </button>
      </div>

      {/* Textarea Input Container */}
      <div className="relative">
        <label htmlFor="karaoke-text-input" className="sr-only">
          Contenido de texto para la lectura asistida
        </label>
        <textarea
          id="karaoke-text-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe o pega aquí el texto largo que deseas leer..."
          rows={14}
          className={`w-full p-5 rounded-2xl border text-lg sm:text-xl leading-relaxed resize-y focus:outline-none transition-all ${
            isHighContrast ? 'bg-black text-yellow-300 border-yellow-400 placeholder:text-yellow-700' :
            theme === 'light' ? 'bg-white border-slate-300 text-slate-900 focus:border-amber-500 placeholder:text-slate-400' :
            theme === 'dark' ? 'bg-slate-900 border-slate-700 text-slate-100 focus:border-amber-500 placeholder:text-slate-500' :
            theme === 'sepia' ? 'bg-[#F4ECD8] border-[#D3C4A5] text-[#30231D] placeholder:text-[#8C5A2B]/60' :
            'bg-[#E8F5E9] border-[#B2D8B7] text-[#1B3B2B] placeholder:text-[#2E7D32]/60'
          }`}
        />

        {/* Toolbar bottom-right in textarea area */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <button
            onClick={handlePaste}
            type="button"
            className="p-2 rounded-lg bg-black/20 dark:bg-white/20 hover:bg-black/30 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Pegar texto desde el portapapeles"
          >
            <Clipboard className="w-4 h-4" />
            <span className="hidden sm:inline">Pegar</span>
          </button>
          
          {text.length > 0 && (
            <button
              onClick={() => setText('')}
              type="button"
              className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-600 dark:text-red-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Borrar todo el texto"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Limpiar</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Text Statistics Bar */}
      <div className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-4 text-sm font-medium ${
        isHighContrast ? 'border-yellow-400 text-yellow-300 bg-black' : 'border-current/10 bg-current/5'
      }`}>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-500" />
            <span>Palabras: <strong>{wordCount}</strong></span>
          </div>
          <div>
            <span>Caracteres: <strong>{charCount}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-500" />
            <span>Tiempo est.: <strong>~{readingMinutes} min</strong></span>
          </div>
        </div>

        {wordCount > 0 && (
          <span className="text-xs opacity-75">
            Listo para ser reproducido en modo Karaoke
          </span>
        )}
      </div>

    </section>
  );
}

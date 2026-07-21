import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import TextInputPanel from './components/TextInputPanel';
import KaraokeReader from './components/KaraokeReader';
import ControlBar from './components/ControlBar';
import SettingsDrawer from './components/SettingsDrawer';
import ShortcutsModal from './components/ShortcutsModal';
import { useAutoScroll } from './hooks/useAutoScroll';

const DEFAULT_TEXT = `Bienvenido a KaraokeText, la herramienta de lectura asistida con auto-scroll y accesibilidad avanzada (WCAG 2.1 AA).

Esta plataforma ha sido desarrollada para ofrecer una experiencia de lectura fluida, inclusiva y libre de distracciones visuales. Es ideal para estudiantes, profesionales, creadores de contenido (teleprompter) y personas con dislexia, baja visión o atención reducida.

Instrucciones rápidas:
1. Presiona la tecla Espacio en cualquier momento para Reproducir o Pausar el desplazamiento automático.
2. Ajusta la velocidad de avance con el deslizador inferior (medido en píxeles por segundo).
3. A medida que avanza la lectura, el párrafo que estás leyendo se resalta dinámicamente en tu color preferido (Ámbar, Cían, Verde o Magenta) con total nitidez.
4. Explora las distintas fuentes integradas en el panel de Ajustes, incluyendo OpenDyslexic (diseñada especialmente para la dislexia), Merriweather y Sans-serif.
5. Selecciona entre 5 modos visuales de alto contraste: Modo Claro, Oscuro, Sepia, Menta y Alto Contraste (Texto Amarillo sobre Fondo Negro puro para estándar WCAG AAA).

¡Puedes volver a la pestaña "Editar" arriba para escribir o pegar tu propio texto largo cuando lo desees!`;

export default function App() {
  // Navigation View State
  const [activeTab, setActiveTab] = useState('read'); // 'edit' or 'read'

  // Text Content State
  const [text, setText] = useState(DEFAULT_TEXT);

  // Settings & Theme State
  const [theme, setTheme] = useState('dark'); // light, dark, sepia, mint, highcontrast
  const [fontFamily, setFontFamily] = useState('sans'); // sans, serif, dyslexic
  const [fontSize, setFontSize] = useState(28);
  const [lineHeight, setLineHeight] = useState(1.8);
  const [letterSpacing, setLetterSpacing] = useState(0.5);
  const [textAlign, setTextAlign] = useState('left');

  // Active Text Highlight Color State
  const [highlightColor, setHighlightColor] = useState('amber'); // amber, cyan, green, fuchsia

  // Modals & Drawers State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Auto-scroll Container Ref
  const readerContainerRef = useRef(null);

  // Auto-scroll Hook Integration
  const {
    isPlaying,
    togglePlay,
    play,
    pause,
    speed,
    setSpeed,
    scrollProgress,
    scrollToTop
  } = useAutoScroll({
    containerRef: readerContainerRef,
    initialSpeed: 35,
    onEnd: () => {
      console.log('Lectura finalizada');
    }
  });

  // Calculate Word Count
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  // Toggle Fullscreen mode
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => console.error(err));
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => {
          setIsFullscreen(false);
        }).catch(err => console.error(err));
      }
    }
  };

  // Global Keyboard Shortcuts (WCAG Keyboard accessibility)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const targetTag = e.target.tagName.toLowerCase();
      if (targetTag === 'textarea' || targetTag === 'input') {
        return;
      }

      // Space key or 'K' -> Play/Pause
      if (e.code === 'Space' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        togglePlay();
      }

      // Arrow Up -> Speed Up
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSpeed(speed + 5);
      }

      // Arrow Down -> Speed Down
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSpeed(speed - 5);
      }

      // '[' -> Decrease speed, ']' -> Increase speed
      if (e.key === '[') {
        e.preventDefault();
        setSpeed(speed - 5);
      }
      if (e.key === ']') {
        e.preventDefault();
        setSpeed(speed + 5);
      }

      // 'R' -> Restart scroll to top
      if (e.key === 'r' || e.key === 'R' || e.key === 'Home') {
        e.preventDefault();
        scrollToTop();
      }

      // 'M' -> Toggle View mode (Edit vs Read)
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setActiveTab(prev => (prev === 'edit' ? 'read' : 'edit'));
      }

      // '?' -> Open Shortcuts Help
      if (e.key === '?') {
        e.preventDefault();
        setIsShortcutsOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, speed, setSpeed, scrollToTop]);

  // Handle Start Reading action from TextInputPanel
  const handleStartReading = () => {
    setActiveTab('read');
    scrollToTop();
    play();
  };

  // Determine root theme class
  const themeClass = 
    theme === 'light' ? 'theme-light' :
    theme === 'dark' ? 'theme-dark' :
    theme === 'sepia' ? 'theme-sepia' :
    theme === 'mint' ? 'theme-mint' :
    'theme-highcontrast';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${themeClass}`}>
      
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        wordCount={wordCount}
      />

      {/* Main Content Area */}
      {activeTab === 'edit' ? (
        <TextInputPanel
          text={text}
          setText={setText}
          onStartReading={handleStartReading}
          theme={theme}
        />
      ) : (
        <KaraokeReader
          text={text}
          containerRef={readerContainerRef}
          isPlaying={isPlaying}
          togglePlay={togglePlay}
          theme={theme}
          fontFamily={fontFamily}
          fontSize={fontSize}
          lineHeight={lineHeight}
          letterSpacing={letterSpacing}
          textAlign={textAlign}
          highlightColor={highlightColor}
          scrollProgress={scrollProgress}
        />
      )}

      {/* Floating Control Bar (Visible in Read mode) */}
      {activeTab === 'read' && (
        <ControlBar
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          speed={speed}
          onSpeedChange={setSpeed}
          onReset={scrollToTop}
          scrollProgress={scrollProgress}
          theme={theme}
          onOpenSettings={() => setIsSettingsOpen(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {/* Settings Drawer */}
      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        onThemeChange={setTheme}
        fontFamily={fontFamily}
        onFontFamilyChange={setFontFamily}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        lineHeight={lineHeight}
        onLineHeightChange={setLineHeight}
        letterSpacing={letterSpacing}
        onLetterSpacingChange={setLetterSpacing}
        textAlign={textAlign}
        onTextAlignChange={setTextAlign}
        highlightColor={highlightColor}
        onHighlightColorChange={setHighlightColor}
      />

      {/* Keyboard Shortcuts Modal */}
      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
        theme={theme}
      />

    </div>
  );
}

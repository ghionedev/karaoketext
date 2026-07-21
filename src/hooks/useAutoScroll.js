import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for smooth auto-scrolling using requestAnimationFrame
 * @param {Object} options Options for auto scroll
 * @param {React.RefObject} options.containerRef Ref to the scrollable container element
 * @param {number} options.initialSpeed Initial speed in pixels per second
 * @param {Function} options.onEnd Callback when reaching the end of the content
 */
export function useAutoScroll({ containerRef, initialSpeed = 30, onEnd }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed); // pixels per second
  const [scrollProgress, setScrollProgress] = useState(0);

  const animFrameIdRef = useRef(null);
  const lastTimeRef = useRef(null);
  const accumulatorRef = useRef(0);
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(speed);

  // Keep refs in sync for requestAnimationFrame closure
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  // Calculate current scroll progress percentage
  const updateProgress = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      return;
    }
    const currentProgress = Math.min(100, Math.max(0, (el.scrollTop / maxScroll) * 100));
    setScrollProgress(currentProgress);
  }, [containerRef]);

  // Scroll step function called inside requestAnimationFrame
  const scrollStep = useCallback((timestamp) => {
    if (!isPlayingRef.current) return;

    if (lastTimeRef.current === null) {
      lastTimeRef.current = timestamp;
    }

    const deltaTime = (timestamp - lastTimeRef.current) / 1000; // seconds
    lastTimeRef.current = timestamp;

    const el = containerRef.current;
    if (el) {
      const maxScroll = el.scrollHeight - el.clientHeight;

      if (maxScroll > 0) {
        // Accumulate sub-pixel movement
        accumulatorRef.current += speedRef.current * deltaTime;

        if (accumulatorRef.current >= 1) {
          const pixelsToMove = Math.floor(accumulatorRef.current);
          accumulatorRef.current -= pixelsToMove;

          el.scrollTop += pixelsToMove;
          updateProgress();

          // Check if we reached the bottom (with 2px tolerance)
          if (el.scrollTop >= maxScroll - 2) {
            setIsPlaying(false);
            isPlayingRef.current = false;
            if (onEnd) onEnd();
            return;
          }
        }
      }
    }

    animFrameIdRef.current = requestAnimationFrame(scrollStep);
  }, [containerRef, updateProgress, onEnd]);

  // Handle Play / Pause animation loop
  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = null;
      accumulatorRef.current = 0;
      animFrameIdRef.current = requestAnimationFrame(scrollStep);
    } else {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    }

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [isPlaying, scrollStep]);

  // Control Functions
  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const play = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const scrollToTop = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
      updateProgress();
    }
  }, [containerRef, updateProgress]);

  const changeSpeed = useCallback((newSpeed) => {
    const clamped = Math.max(5, Math.min(200, newSpeed));
    setSpeed(clamped);
  }, []);

  // Update progress on manual user scroll
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleManualScroll = () => {
      updateProgress();
    };

    el.addEventListener('scroll', handleManualScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleManualScroll);
  }, [containerRef, updateProgress]);

  return {
    isPlaying,
    togglePlay,
    play,
    pause,
    speed,
    setSpeed: changeSpeed,
    scrollProgress,
    scrollToTop,
    updateProgress
  };
}

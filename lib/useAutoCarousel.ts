'use client';

import { useRef, useState, useEffect, useCallback } from 'react';

interface UseAutoCarouselOptions {
  itemCount: number;
  intervalMs?: number;
  transitionMs?: number;
  infinite?: boolean;
}

export function useAutoCarousel({
  itemCount,
  intervalMs = 500,
  transitionMs = 400,
  infinite = false,
}: UseAutoCarouselOptions) {
  const cloneCount = infinite && itemCount > 1 ? Math.min(itemCount, 4) : 0;

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [virtualIndex, setVirtualIndex] = useState(cloneCount);
  const [maxIndex, setMaxIndex] = useState(Math.max(0, itemCount - 1));
  const [stepPx, setStepPx] = useState(353);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const firstChild = track.firstElementChild as HTMLElement | null;
    if (!firstChild) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '20') || 20;
    const step = firstChild.offsetWidth + gap;
    if (step <= 0) return;

    const visibleCount = Math.max(1, Math.floor((viewport.clientWidth + gap + 2) / step));
    const nextMax = Math.max(0, itemCount - visibleCount);

    setStepPx(step);
    setMaxIndex(nextMax);
    if (!infinite) {
      setVirtualIndex((prev) => Math.min(prev, nextMax));
    }
  }, [infinite, itemCount]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const clearTimers = useCallback(() => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    if (animTimerRef.current) {
      clearTimeout(animTimerRef.current);
      animTimerRef.current = null;
    }
  }, []);

  const registerInteraction = useCallback(() => {
    setIsInteracting(true);
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, Math.max(intervalMs, 1000));
  }, [intervalMs]);

  const snapWithoutTransition = useCallback((nextIdx: number) => {
    setTransitionEnabled(false);
    setVirtualIndex(nextIdx);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTransitionEnabled(true);
        setIsAnimating(false);
      });
    });
  }, []);

  const goToVirtual = useCallback(
    (targetVirtual: number, fromAuto = false) => {
      if (isAnimating && fromAuto) return;
      if (!fromAuto) registerInteraction();

      if (animTimerRef.current) {
        clearTimeout(animTimerRef.current);
      }

      if (infinite && cloneCount > 0) {
        if (prefersReducedMotion) {
          const normalized =
            cloneCount + ((((targetVirtual - cloneCount) % itemCount) + itemCount) % itemCount);
          setVirtualIndex(normalized);
          return;
        }

        setTransitionEnabled(true);
        setIsAnimating(true);
        setVirtualIndex(targetVirtual);

        animTimerRef.current = setTimeout(() => {
          if (targetVirtual >= cloneCount + itemCount) {
            snapWithoutTransition(targetVirtual - itemCount);
          } else if (targetVirtual < cloneCount) {
            snapWithoutTransition(targetVirtual + itemCount);
          } else {
            setIsAnimating(false);
          }
        }, transitionMs);
        return;
      }

      const clamped =
        targetVirtual > maxIndex ? 0 : targetVirtual < 0 ? maxIndex : targetVirtual;

      if (!prefersReducedMotion) {
        setTransitionEnabled(true);
        setIsAnimating(true);
        animTimerRef.current = setTimeout(() => {
          setIsAnimating(false);
        }, transitionMs);
      }
      setVirtualIndex(clamped);
    },
    [
      cloneCount,
      infinite,
      isAnimating,
      itemCount,
      maxIndex,
      prefersReducedMotion,
      registerInteraction,
      snapWithoutTransition,
      transitionMs,
    ]
  );

  const scrollByDirection = useCallback(
    (direction: -1 | 1, fromAuto = false) => {
      if (itemCount <= 1 || (!infinite && maxIndex <= 0)) return;
      goToVirtual(virtualIndex + direction, fromAuto);
    },
    [goToVirtual, infinite, itemCount, maxIndex, virtualIndex]
  );

  const scrollToIndex = useCallback(
    (index: number) => {
      if (infinite && cloneCount > 0) {
        const clamped = Math.min(itemCount - 1, Math.max(0, index));
        goToVirtual(cloneCount + clamped, false);
      } else {
        goToVirtual(Math.min(maxIndex, Math.max(0, index)), false);
      }
    },
    [cloneCount, goToVirtual, infinite, itemCount, maxIndex]
  );

  const canLoop = infinite ? itemCount > 1 && maxIndex > 0 : maxIndex > 0;
  const isPaused =
    prefersReducedMotion ||
    !canLoop ||
    isHovered ||
    isFocused ||
    isDragging ||
    isInteracting ||
    isAnimating;

  useEffect(() => {
    if (isPaused) {
      if (autoTimerRef.current) {
        clearTimeout(autoTimerRef.current);
        autoTimerRef.current = null;
      }
      return;
    }

    autoTimerRef.current = setTimeout(() => {
      scrollByDirection(1, true);
    }, intervalMs);

    return () => {
      if (autoTimerRef.current) {
        clearTimeout(autoTimerRef.current);
        autoTimerRef.current = null;
      }
    };
  }, [isPaused, intervalMs, scrollByDirection]);

  useEffect(() => {
    return () => {
      clearTimers();
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, [clearTimers]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByDirection(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByDirection(1);
    }
  };

  const translateX = Math.max(0, virtualIndex * stepPx - dragOffsetPx);

  const trackStyle: React.CSSProperties = {
    transform: `translate3d(-${translateX}px, 0, 0)`,
    transition:
      isDragging || prefersReducedMotion || !transitionEnabled
        ? 'none'
        : `transform ${transitionMs}ms cubic-bezier(0.25, 0.8, 0.25, 1)`,
    willChange: 'transform',
  };

  const activeIndex =
    infinite && cloneCount > 0
      ? (((virtualIndex - cloneCount) % itemCount) + itemCount) % itemCount
      : virtualIndex;

  const canPrev = infinite ? canLoop : maxIndex > 0 && activeIndex > 0;
  const canNext = infinite ? canLoop : maxIndex > 0 && activeIndex < maxIndex;

  return {
    viewportRef,
    trackRef,
    trackStyle,
    cloneCount,
    canPrev,
    canNext,
    activeIndex,
    maxIndex,
    scrollByDirection,
    scrollToIndex,
    containerProps: {
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
      onFocusCapture: () => setIsFocused(true),
      onBlurCapture: (e: React.FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      },
      onTouchStart: (e: React.TouchEvent<HTMLDivElement>) => {
        touchStartXRef.current = e.touches[0].clientX;
        setIsDragging(true);
        setDragOffsetPx(0);
      },
      onTouchMove: (e: React.TouchEvent<HTMLDivElement>) => {
        if (touchStartXRef.current === null) return;
        const delta = e.touches[0].clientX - touchStartXRef.current;
        setDragOffsetPx(delta);
      },
      onTouchEnd: () => {
        if (touchStartXRef.current === null) return;
        const delta = dragOffsetPx;
        touchStartXRef.current = null;
        setIsDragging(false);
        setDragOffsetPx(0);
        if (Math.abs(delta) > 40) {
          scrollByDirection(delta < 0 ? 1 : -1, false);
        } else {
          registerInteraction();
        }
      },
      onKeyDown: handleKeyDown,
    },
  };
}

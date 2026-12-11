// src/hooks/useMotion.ts
import React, { useCallback, useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

/**
 * Updates a scroll progress bar directly on the compositor via `transform: scaleX(...)`
 * without triggering React re-renders during scroll.
 */
export function useScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const bar = barRef.current;
      if (!bar) return;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return barRef;
}

/**
 * Observes all `[data-reveal]` elements and sets `data-revealed="true"` once
 * when entering the viewport. Supports up, left, right, scale, clip, and mask variants.
 */
export function useScrollRevealObserver(routeKey = 'home'): void {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (nodes.length === 0) return;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.setAttribute('data-revealed', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            observer.unobserve(entry.target);
          } else if (entry.boundingClientRect.top >= window.innerHeight) {
            entry.target.setAttribute('data-revealed', 'false');
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -44px 0px',
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [reduced, routeKey]);
}

/**
 * Tracks which top-level section is currently active in viewport for Header indicator.
 */
export type NavSectionId =
  | 'inicio'
  | 'quem-somos'
  | 'nossa-fe'
  | 'programacao'
  | 'oferta'
  | 'contato';

export function useActiveSection(sectionIds: NavSectionId[]): NavSectionId {
  const [active, setActive] = useState<NavSectionId>('inicio');

  useEffect(() => {
    let ticking = false;

    const evaluateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 140) {
        setActive('inicio');
        return;
      }

      if (scrollY + viewportHeight >= docHeight - 100) {
        setActive('contato');
        return;
      }

      const probeY = scrollY + Math.min(280, viewportHeight * 0.36);
      let matched: NavSectionId = 'inicio';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= probeY) {
          matched = id;
        }
      }

      setActive(matched);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          evaluateActiveSection();
          ticking = false;
        });
      }
    };

    evaluateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds]);

  return active;
}

/**
 * Lightweight GPU-composited parallax directly updating `transform: translate3d(...)`
 * on the target image element without touching parent CSS variables.
 */
export function useImageParallax<T extends HTMLElement>(speed = 0.12, baseScale = 1.06) {
  const ref = useRef<T | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) {
      if (el) el.style.transform = 'none';
      return;
    }

    let rafId = 0;
    let ticking = false;

    const update = () => {
      const target = ref.current;
      if (!target) return;
      const container = target.parentElement;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom >= -120 && rect.top <= vh + 120) {
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const translateY = Math.max(-30, Math.min(30, -centerOffset * speed));
        target.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${baseScale})`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduced, speed, baseScale]);

  return ref;
}

/**
 * Pointer-tracked spotlight handler that moves a dedicated `.spotlight-orb` child
 * via `translate3d` on the GPU without triggering style recalculations on siblings.
 */
export function useSpotlightPointer() {
  const reduced = usePrefersReducedMotion();

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reduced || e.pointerType === 'touch') return;
      const card = e.currentTarget;
      const orb = card.querySelector<HTMLElement>('.spotlight-orb');
      if (!orb) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      orb.style.transform = `translate3d(${(x - 140).toFixed(1)}px, ${(y - 140).toFixed(1)}px, 0)`;
    },
    [reduced]
  );

  return onPointerMove;
}

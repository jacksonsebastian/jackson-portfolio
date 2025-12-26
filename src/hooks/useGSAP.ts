import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useGSAP = () => {
  const scopeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return { scopeRef, gsap, ScrollTrigger };
};

export const fadeInUp = (element: gsap.TweenTarget, delay = 0) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 0.8, delay, ease: 'power3.out' }
  );
};

export const staggerFadeIn = (elements: gsap.TweenTarget, stagger = 0.1) => {
  return gsap.fromTo(
    elements,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, stagger, ease: 'power3.out' }
  );
};

export const createScrollTrigger = (
  element: gsap.TweenTarget,
  animation: gsap.core.Tween,
  start = 'top 80%'
) => {
  return ScrollTrigger.create({
    trigger: element as gsap.DOMTarget,
    start,
    animation,
    toggleActions: 'play none none reverse',
  });
};

export const textReveal = (element: gsap.TweenTarget, delay = 0) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 100, skewY: 5 },
    { opacity: 1, y: 0, skewY: 0, duration: 1, delay, ease: 'power4.out' }
  );
};

export const scaleIn = (element: gsap.TweenTarget, delay = 0) => {
  return gsap.fromTo(
    element,
    { opacity: 0, scale: 0.9 },
    { opacity: 1, scale: 1, duration: 0.6, delay, ease: 'back.out(1.7)' }
  );
};

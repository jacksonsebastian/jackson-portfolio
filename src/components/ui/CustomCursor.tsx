import { useEffect, useRef, memo } from 'react';
import gsap from 'gsap';

const CustomCursor = memo(() => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const magneticElements = useRef<Element[]>([]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    const cursorText = cursorTextRef.current;
    
    if (!cursor || !cursorDot || !cursorText) return;

    // Hide default cursor
    document.body.style.cursor = 'none';

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };

      // Smooth follow for outer ring
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: 'power3.out',
      });
      
      // Faster follow for dot
      gsap.to(cursorDot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power2.out',
      });

      // Check for magnetic elements
      magneticElements.current.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
          Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        );
        const magneticRadius = Math.max(rect.width, rect.height) * 0.8;

        if (distance < magneticRadius) {
          const strength = 1 - distance / magneticRadius;
          const moveX = (centerX - e.clientX) * strength * 0.4;
          const moveY = (centerY - e.clientY) * strength * 0.4;

          gsap.to(cursor, {
            x: e.clientX + moveX,
            y: e.clientY + moveY,
            scale: 1.5,
            duration: 0.3,
          });

          gsap.to(cursorDot, {
            x: e.clientX + moveX * 0.5,
            y: e.clientY + moveY * 0.5,
            duration: 0.15,
          });

          // Move the element slightly toward cursor
          gsap.to(el, {
            x: (e.clientX - centerX) * 0.2,
            y: (e.clientY - centerY) * 0.2,
            duration: 0.3,
            ease: 'power2.out',
          });
        }
      });
    };

    const onMouseEnterMagnetic = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      
      gsap.to(cursor, {
        scale: 2,
        opacity: 0.6,
        borderColor: 'hsl(190, 100%, 50%)',
        duration: 0.3,
      });

      gsap.to(cursorDot, {
        scale: 0,
        duration: 0.2,
      });

      // Check for data-cursor-text
      const text = el.getAttribute('data-cursor-text');
      if (text) {
        cursorText.textContent = text;
        gsap.to(cursorText, {
          opacity: 1,
          scale: 1,
          duration: 0.3,
        });
      }
    };

    const onMouseLeaveMagnetic = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      
      gsap.to(cursor, {
        scale: 1,
        opacity: 1,
        borderColor: 'hsl(0, 0%, 98%)',
        duration: 0.3,
      });

      gsap.to(cursorDot, {
        scale: 1,
        duration: 0.2,
      });

      gsap.to(cursorText, {
        opacity: 0,
        scale: 0.8,
        duration: 0.2,
      });

      // Reset element position
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      });
    };

    const onMouseDown = () => {
      gsap.to(cursor, {
        scale: 0.8,
        duration: 0.15,
      });
      gsap.to(cursorDot, {
        scale: 1.5,
        duration: 0.15,
      });
    };

    const onMouseUp = () => {
      gsap.to(cursor, {
        scale: 1,
        duration: 0.15,
      });
      gsap.to(cursorDot, {
        scale: 1,
        duration: 0.15,
      });
    };

    const onMouseLeaveWindow = () => {
      gsap.to([cursor, cursorDot], {
        opacity: 0,
        duration: 0.2,
      });
    };

    const onMouseEnterWindow = () => {
      gsap.to(cursor, {
        opacity: 1,
        duration: 0.2,
      });
      gsap.to(cursorDot, {
        opacity: 1,
        duration: 0.2,
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeaveWindow);
    document.addEventListener('mouseenter', onMouseEnterWindow);

    // Find and setup magnetic elements
    const setupMagneticElements = () => {
      magneticElements.current = Array.from(
        document.querySelectorAll('a, button, .magnetic, [data-magnetic]')
      );

      magneticElements.current.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterMagnetic);
        el.addEventListener('mouseleave', onMouseLeaveMagnetic);
        (el as HTMLElement).style.cursor = 'none';
      });
    };

    // Initial setup with delay for dynamic content
    setTimeout(setupMagneticElements, 500);

    // Re-setup on DOM changes
    const observer = new MutationObserver(() => {
      setupMagneticElements();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.removeEventListener('mouseenter', onMouseEnterWindow);
      observer.disconnect();
      document.body.style.cursor = '';

      magneticElements.current.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterMagnetic);
        el.removeEventListener('mouseleave', onMouseLeaveMagnetic);
      });
    };
  }, []);

  return (
    <>
      {/* Outer ring */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-12 h-12 pointer-events-none z-[9999] mix-blend-difference hidden md:flex items-center justify-center"
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <div className="w-full h-full rounded-full border-2 border-foreground opacity-80 transition-colors duration-300" />
        <span
          ref={cursorTextRef}
          className="absolute text-[10px] font-medium text-foreground uppercase tracking-wider opacity-0 scale-75"
        />
      </div>
      {/* Inner dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 pointer-events-none z-[9999] hidden md:block"
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <div className="w-full h-full rounded-full bg-primary shadow-[0_0_10px_hsl(190,100%,50%)]" />
      </div>
    </>
  );
});

CustomCursor.displayName = 'CustomCursor';

export default CustomCursor;

import { useEffect, useRef } from 'react';

const FRAMES = [
  '/assets/aistudio/0001_b48c2786.jpg',
  '/assets/aistudio/0003_6ac8094b.jpg',
  '/assets/aistudio/0005_b87805d3.jpg',
  '/assets/aistudio/0007_7b046714.jpg',
  '/assets/aistudio/0009_53b997be.jpg',
  '/assets/aistudio/0011_2b7198e0.jpg',
  '/assets/aistudio/0013_4ac66e6b.jpg',
  '/assets/aistudio/0015_ed92452a.jpg',
  '/assets/aistudio/0017_95be82bf.jpg',
  '/assets/aistudio/0019_2d393d3d.jpg',
  '/assets/aistudio/0021_86a68916.jpg',
  '/assets/aistudio/0023_57837b95.jpg',
  '/assets/aistudio/0025_48cea003.jpg',
  '/assets/aistudio/0027_dc53be15.jpg',
  '/assets/aistudio/0029_0a1a1820.jpg',
  '/assets/aistudio/0031_1d8e257c.jpg',
  '/assets/aistudio/0033_997efa7d.jpg',
  '/assets/aistudio/0035_48067da1.jpg',
] as const;

export function ScrollSequenceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const images: (HTMLImageElement | null)[] = new Array(FRAMES.length).fill(null);
    const loadedFlags: boolean[] = new Array(FRAMES.length).fill(false);

    let targetProgress = 0;
    let currentProgress = 0;
    let needsRender = true;
    let rafId = 0;
    let lastTime = performance.now();
    let viewWidth = document.documentElement.clientWidth || window.innerWidth;
    let viewHeight = window.innerHeight;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    const getScrollProgress = (): number => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const updateCanvasSize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewWidth = parent?.clientWidth || document.documentElement.clientWidth || window.innerWidth;
      viewHeight = parent?.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(viewWidth * dpr));
      canvas.height = Math.max(1, Math.floor(viewHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      targetProgress = getScrollProgress();
      needsRender = true;
    };

    const findNearestLoaded = (index: number): HTMLImageElement | null => {
      if (loadedFlags[index] && images[index]) return images[index];
      for (let offset = 1; offset < FRAMES.length; offset++) {
        if (index - offset >= 0 && loadedFlags[index - offset] && images[index - offset]) {
          return images[index - offset];
        }
        if (
          index + offset < FRAMES.length &&
          loadedFlags[index + offset] &&
          images[index + offset]
        ) {
          return images[index + offset];
        }
      }
      return null;
    };

    const drawFrame = (img: HTMLImageElement, alpha: number) => {
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;

      // Full-bleed cover on landscape (desktop/laptop/landscape tablet),
      // and smart center-subject framing on portrait devices so both hands & ring stay visible.
      const aspect = viewWidth / viewHeight;
      const scale =
        aspect >= 1
          ? Math.max(viewWidth / iw, viewHeight / ih)
          : Math.max(viewWidth / (iw * 0.62), Math.min(viewWidth / iw, viewHeight / ih));

      const drawWidth = iw * scale;
      const drawHeight = ih * scale;
      const dx = (viewWidth - drawWidth) * 0.5;
      const dy = (viewHeight - drawHeight) * 0.5;

      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, drawWidth, drawHeight);
    };

    const render = () => {
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, viewWidth, viewHeight);

      const exactFrame = currentProgress * (FRAMES.length - 1);
      const indexA = Math.floor(exactFrame);
      const indexB = Math.min(FRAMES.length - 1, indexA + 1);
      const blend = exactFrame - indexA;

      const imgA = findNearestLoaded(indexA);
      const imgB = findNearestLoaded(indexB);

      if (imgA) {
        drawFrame(imgA, 1);
      }

      if (imgB && imgB !== imgA && blend > 0.001) {
        drawFrame(imgB, blend);
      }

      ctx.globalAlpha = 1;
    };

    const onScroll = () => {
      targetProgress = getScrollProgress();
      needsRender = true;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (prefersReducedMotion) {
        if (currentProgress !== targetProgress) {
          currentProgress = targetProgress;
          needsRender = true;
        }
      } else {
        const diff = targetProgress - currentProgress;
        if (Math.abs(diff) > 0.00005) {
          const factor = 1 - Math.exp(-10 * dt);
          currentProgress += diff * factor;
          needsRender = true;
        } else if (currentProgress !== targetProgress) {
          currentProgress = targetProgress;
          needsRender = true;
        }
      }

      if (needsRender) {
        render();
        needsRender = false;
      }

      rafId = requestAnimationFrame(tick);
    };

    FRAMES.forEach((src, idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        const markReady = () => {
          images[idx] = img;
          loadedFlags[idx] = true;
          needsRender = true;
        };
        if (typeof img.decode === 'function') {
          img.decode().then(markReady).catch(markReady);
        } else {
          markReady();
        }
      };
      img.src = src;
    });

    const resizeObserver = new ResizeObserver(() => {
      updateCanvasSize();
    });
    resizeObserver.observe(document.documentElement);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    updateCanvasSize();
    targetProgress = getScrollProgress();
    currentProgress = targetProgress;

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateCanvasSize, { passive: true });
    window.visualViewport?.addEventListener('resize', updateCanvasSize, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateCanvasSize);
      window.visualViewport?.removeEventListener('resize', updateCanvasSize);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-dvh z-0 pointer-events-none bg-black overflow-hidden"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}

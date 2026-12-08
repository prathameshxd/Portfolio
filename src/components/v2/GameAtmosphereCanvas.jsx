import { useEffect, useRef } from 'react';
import { GAME_ATMOSPHERES } from './atmospheres/gameAtmospheres';

const CROSSFADE_MS = 600;

export default function GameAtmosphereCanvas({
  activeGameId,
  sectionRef,
  isInView,
  reducedMotion,
  className,
}) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({
    x: 0,
    y: 0,
    active: false,
    tapStamp: 0,
    vx: 0,
    vy: 0,
  });

  // Tracks live & outgoing layers so switches crossfade smoothly over ~600ms
  const layersRef = useRef([]);
  const activeIdRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const sectionEl = sectionRef.current;
    if (!canvas || !sectionEl) return undefined;

    const updateFromEvent = (e, isTap = false) => {
      const rect = (canvasRef.current || sectionEl).getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointerRef.current.vx = nx - pointerRef.current.x;
      pointerRef.current.vy = ny - pointerRef.current.y;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
      pointerRef.current.active = true;
      if (isTap) {
        pointerRef.current.tapStamp += 1;
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
        updateFromEvent(e, false);
      }
    };

    const onPointerDown = (e) => {
      updateFromEvent(e, true);
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    sectionEl.addEventListener('pointermove', onPointerMove, { passive: true });
    sectionEl.addEventListener('pointerdown', onPointerDown, { passive: true });
    sectionEl.addEventListener('pointerleave', onPointerLeave);

    return () => {
      sectionEl.removeEventListener('pointermove', onPointerMove);
      sectionEl.removeEventListener('pointerdown', onPointerDown);
      sectionEl.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [sectionRef]);

  // Trigger 600ms crossfade whenever activeGameId changes
  useEffect(() => {
    const canvas = canvasRef.current;
    const width = canvas ? canvas.clientWidth || 800 : 800;
    const height = canvas ? canvas.clientHeight || 500 : 500;
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

    if (activeIdRef.current === activeGameId) return;
    activeIdRef.current = activeGameId;

    // Begin fading out any existing layers
    layersRef.current.forEach((layer) => {
      layer.target = 0;
    });

    if (activeGameId) {
      const cfg = GAME_ATMOSPHERES[activeGameId];
      if (cfg && typeof cfg.createRenderer === 'function') {
        layersRef.current.push({
          id: activeGameId,
          alpha: 0,
          target: 1,
          draw: cfg.createRenderer({ width, height, isMobile }),
        });
      }
    }
  }, [activeGameId]);

  // Main animation loop: pauses off-screen, in a hidden tab, or under reduced motion
  useEffect(() => {
    const canvas = canvasRef.current;
    const sectionEl = sectionRef.current;
    if (!canvas || !sectionEl) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (reducedMotion) {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      return () => ro.disconnect();
    }

    let rafId = 0;
    let lastTime = performance.now();
    let tabHidden = typeof document !== 'undefined' && document.hidden;

    const onVisibility = () => {
      tabHidden = document.hidden;
      if (!tabHidden && isInView && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);

    const loop = (now) => {
      if (tabHidden || !isInView) {
        rafId = 0;
        return;
      }

      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05);

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const fadeStep = (dt * 1000) / CROSSFADE_MS;
      const activeLayers = layersRef.current;

      for (let i = activeLayers.length - 1; i >= 0; i -= 1) {
        const layer = activeLayers[i];
        if (layer.alpha < layer.target) {
          layer.alpha = Math.min(layer.target, layer.alpha + fadeStep);
        } else if (layer.alpha > layer.target) {
          layer.alpha = Math.max(layer.target, layer.alpha - fadeStep);
        }

        if (layer.alpha <= 0.002 && layer.target === 0) {
          activeLayers.splice(i, 1);
          continue;
        }

        layer.draw(ctx, dt, {
          w,
          h,
          alpha: layer.alpha,
          time: now / 1000,
          pointer: pointerRef.current,
        });
      }

      if (activeLayers.length > 0 || activeIdRef.current) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    if (isInView && !tabHidden && (layersRef.current.length > 0 || activeGameId)) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activeGameId, isInView, reducedMotion, sectionRef]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

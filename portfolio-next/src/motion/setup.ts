import { gsap } from 'gsap';
import { ease, setLoaderFormat, setLoaderExit, setTransition, onScroll } from '@/engine';
import { getUniforms, startRenderLoop } from '@/engine/gl';
import { idle, startIdle } from './idle';

let point = { x: 0, y: 0 };

export function setupMotion() {
  const uniforms = getUniforms();

  if (typeof window !== 'undefined') {
    point = { x: innerWidth / 2, y: innerHeight / 2 };
    addEventListener('pointerdown', (e) => { point = { x: e.clientX, y: e.clientY }; });
  }

  setLoaderFormat((p) => `OFFSET 0x${Math.round(p * 0xFFFFFF).toString(16).padStart(6, '0').toUpperCase()}`);

  setLoaderExit((root) => gsap.timeline()
    .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -110, duration: 0.6, ease: ease.inOut, stagger: 0.05 })
    .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: ease.inOut }, '-=0.2')
    .to(root.querySelector('.loader__name'), { autoAlpha: 0, duration: 0.01 })
  );

  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'),
        { clipPath: `circle(0% at ${point.x}px ${point.y}px)` },
        { clipPath: `circle(150% at ${point.x}px ${point.y}px)`, duration: 0.9, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'circle(0% at 50% 50%)', duration: 0.9, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  startIdle();

  onScroll(({ progress, velocity }) => {
    const eventProgress = progress;
    const backpressure = Math.min(1, Math.abs(velocity) / 2000);
    uniforms.uEventProgress.value = eventProgress;
    uniforms.uBackpressure.value = backpressure;
  });

  if (typeof window !== 'undefined') {
    addEventListener('pointermove', (e) => {
      uniforms.uPointer.value = [e.clientX / innerWidth, e.clientY / innerHeight];
    }, { passive: true });
  }

  startRenderLoop();
}
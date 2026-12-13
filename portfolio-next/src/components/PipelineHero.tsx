'use client';

import { usePage } from '@/engine/next';
import { gsap } from 'gsap';
import { getUniforms } from '@/engine/gl';

const uniforms = getUniforms();

export default function PipelineHero() {
  usePage(() => {
    const heroPipeline = document.querySelector<HTMLElement>('[data-gl]');
    if (!heroPipeline) return;

    const st = gsap.timeline({
      scrollTrigger: {
        trigger: heroPipeline,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          uniforms.uStage.value = self.progress;
        },
      },
    });

    return () => { st.kill(); };
  });

  return (
    <>
      {/* Hero — Sticky Pipeline Stage */}
      <section className="section-full" style={{ paddingTop: 'calc(var(--gutter) + 80px)' }}>
        <div className="container">
          <div className="corner-frame" style={{ position: 'relative', zIndex: 10 }}>
            <span className="corner-frame__label">MILAN GABRIEL — DATA SYSTEMS</span>
            <span className="corner-frame__status" id="sys-status">SYS_STATUS: OPERATIONAL</span>
          </div>

          <h1 className="display-mega" style={{ marginTop: 'calc(var(--u) * 12)', marginBottom: 'var(--u)' }}>
            P I P E L I N E
          </h1>
          <p className="body-m text-muted" style={{ maxWidth: '50ch', marginBottom: 'calc(var(--u) * 8)' }}>
            Architecting distributed backbones. Real-time streams. Massive-scale batch. Zero fluff.
          </p>

          {/* Pipeline Visualization — Sticky Stage */}
          <div
            className="hero-pipeline"
            data-gl
            data-gl-instant
            style={{
              position: 'sticky',
              top: 0,
              height: '100svh',
              minHeight: '400px',
              maxHeight: '600px',
              containerType: 'inline-size',
            }}
            aria-label="Pipeline topology visualization"
          >
            <div className="gl-fallback" role="img" aria-label="Pipeline: Kafka → Flink → TimescaleDB → ClickHouse" />
          </div>
        </div>
      </section>
    </>
  );
}
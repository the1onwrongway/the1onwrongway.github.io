import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { projects, site } from '@/data/site';
import { supreme, spaceGrotesk, jetbrainsMono } from '@/app/fonts';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Pipeline Not Found' };
  return {
    title: project.title,
    description: `${project.summary} — ${project.role}, ${project.year}`,
    openGraph: { title: project.title, description: project.summary, type: 'article' },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <article className="min-h-screen" style={{ fontFamily: 'var(--f-body)' }}>
      {/* Back link + Project Title */}
      <div className="corner-frame" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 'var(--z-header)', background: 'rgba(10,10,10,0.9)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--c-line)' }}>
        <Link href="/" className="mono-xs text-[var(--c-muted)] hover:text-[var(--c-accent)] transition-colors" >
          ← BACK TO PIPELINE
        </Link>
        <span className="display-l text-[var(--c-accent)]">{project.title.toUpperCase()}</span>
      </div>

      {/* Sticky Hero — Pipeline Topology */}
      <section className="case-hero" data-gl data-gl-instant style={{ paddingTop: '80px' }}>
        <div className="container" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ position: 'relative', height: '100%', minHeight: '500px' }}>
            <div className="gl-fallback" role="img" aria-label={`Pipeline topology for ${project.title}`} style={{ height: '100%', width: '100%' }} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center p-8" style={{ background: 'rgba(10,10,10,0.8)', border: '1px solid var(--c-line)', borderRadius: 'var(--radius)' }}>
                <p className="mono-s text-[var(--c-accent)] mb-2">SCROLL TO TRACE EVENT FLOW</p>
                <p className="mono-xs text-[var(--c-muted)]">KAFKA → FLINK → TIMESCALEDB → CLICKHOUSE</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Body */}
      <section className="case-body container">
        {project.body.map((section, idx) => (
          <div key={idx} className="case-section" data-reveal="up" data-delay={idx * 0.1}>
            <h2 className="case-section__title">{section.heading}</h2>
            <p className="case-section__text">{section.text}</p>
          </div>
        ))}

        {/* Media Frames */}
        <div className="case-media" data-reveal="up" data-delay="0.4">
          <figure className="case-media__frame">
            <figcaption className="sr-only">Schema Registry implementation</figcaption>
            <div className="gl-fallback" role="img" aria-label="Schema Registry with Avro evolution rules" style={{ height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="mono-xs text-[var(--c-muted)]">SCHEMA REGISTRY</span>
            </div>
          </figure>
          <figure className="case-media__frame">
            <figcaption className="sr-only">Backpressure handling</figcaption>
            <div className="gl-fallback" role="img" aria-label="Flink credit-based flow control visualization" style={{ height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="mono-xs text-[var(--c-muted)]">BACKPRESSURE</span>
            </div>
          </figure>
          <figure className="case-media__frame">
            <figcaption className="sr-only">Failover testing results</figcaption>
            <div className="gl-fallback" role="img" aria-label="Zero duplicate events verified during failover" style={{ height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="mono-xs text-[var(--c-muted)]">FAILOVER TEST</span>
            </div>
          </figure>
        </div>

        {/* Next Project */}
        <Link href={`/work/${nextProject.slug}/`} className="case-next" >
          <span className="mono-xs text-[var(--c-muted)]">NEXT PIPELINE</span>
          <span className="case-next__link">{nextProject.title.toUpperCase()}</span>
        </Link>
      </section>
    </article>
  );
}
'use client';

import { projects, site } from '@/data/site';
import PipelineNode from '@/components/PipelineNode';
import ControlPlane from '@/components/ControlPlane';
import Footer from '@/components/Footer';
import PipelineHero from '@/components/PipelineHero';

const community = [
  {
    role: 'Open Source Contributor & Maintainer',
    organization: 'Data Engineering Community',
    period: '2024 — Present',
    description: 'Authoring documentation, providing code reviews, and contributing to open-source distributed database connectors. Focus: Airbyte CDK, Flink SQL, dbt adapters.',
    links: [
      { label: 'Airbyte PRs', href: 'https://github.com/airbytehq/airbyte/pulls?q=author%3Athe1onwrongway' },
      { label: 'Flink Contributions', href: 'https://github.com/apache/flink/pulls?q=author%3Athe1onwrongway' },
    ],
  },
  {
    role: 'Technical Speaker & Mentor',
    organization: 'Local Tech Meetups',
    period: '2023 — Present',
    description: 'Mentoring junior data engineers, conducting pipeline design workshops, and advocating for robust data observability. Regular speaker at DataEng Bytes and Kafka Summit local chapters.',
    links: [
      { label: 'Talk: Observable Pipelines', href: 'https://youtube.com/@dataengbytes' },
      { label: 'Workshop Materials', href: 'https://github.com/the1onwrongway/pipeline-workshops' },
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <PipelineHero />
      <section id="pipeline" className="section-airy">
        <div className="container">
          <div className="flex items-center gap-4 mb-[calc(var(--u)*8)]">
            <h2 className="display-xl">FEATURED INFRASTRUCTURES</h2>
            <div className="h-[1px] bg-[var(--c-line)] flex-grow" />
            <span className="mono-xs text-muted">TOPOLOGY // 01</span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {projects.map((project) => (
              <PipelineNode key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <ControlPlane community={community} />
      <Footer site={site} />
    </div>
  );
}
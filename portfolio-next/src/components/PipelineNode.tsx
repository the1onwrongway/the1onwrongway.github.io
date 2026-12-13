'use client';

import { useState } from 'react';
import { Project } from '@/data/site';

interface PipelineNodeProps {
  project: Project;
}

export default function PipelineNode({ project }: PipelineNodeProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <article
      className="pipeline-node"
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
    >
      <div className="pipeline-node__header">
        <div>
          <span className="pipeline-node__role">{project.role}</span>
          <h3 className="pipeline-node__title">{project.title}</h3>
        </div>
        <button
          onClick={() => setRevealed(!revealed)}
          className="pipeline-node__action"
          aria-expanded={revealed}
          aria-controls={`topology-${project.slug}`}
        >
          {revealed ? 'HIDE ARCHITECTURE' : 'VIEW ARCHITECTURE'}
        </button>
      </div>

      <p className="pipeline-node__desc">{project.description}</p>

      <div className="pipeline-node__metrics">
        {project.metrics.map((metric, idx) => (
          <span key={idx} className="pipeline-node__metric">{metric}</span>
        ))}
      </div>

      <div
        id={`topology-${project.slug}`}
        className={`pipeline-node__topology ${revealed ? 'pipeline-node__topology--open' : 'pipeline-node__topology--closed'}`}
        role="region"
        aria-label={`System topology for ${project.title}`}
      >
        <span className="pipeline-node__topology-label">SYSTEM TOPOLOGY:</span>
        <div className="pipeline-node__topology-grid">
          <div>
            <span className="pipeline-node__layer-title">1. INGESTION</span>
            {project.architecture.ingestion}
          </div>
          <div>
            <span className="pipeline-node__layer-title">2. COMPUTE</span>
            {project.architecture.processing}
          </div>
          <div>
            <span className="pipeline-node__layer-title">3. STORAGE</span>
            {project.architecture.storage}
          </div>
        </div>
      </div>
    </article>
  );
}
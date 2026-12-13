// Assumptions:
// - Milan Gabriel is a Data Engineer / Data Infrastructure Architect
// - Handle: the1onwrongway (GitHub)
// - Two real projects: Space Telemetry & Orbital Tracking, Distributed Retail Demand Forecasting
// - Community roles: Open Source Contributor, Technical Speaker & Mentor
// - Email: contact@milangabriel.com (placeholder - replace with real)
// - Production URL: https://the1onwrongway.github.io (GitHub Pages user site)

export type Project = {
  slug: string;
  title: string;
  role: string;
  year: number;
  summary: string;
  description: string;
  metrics: string[];
  architecture: {
    ingestion: string;
    processing: string;
    storage: string;
  };
  cover: { src?: string; alt: string; seed: number };
  body: { heading: string; text: string }[];
  placeholder?: boolean;
};

export type Community = {
  role: string;
  organization: string;
  period: string;
  description: string;
  links?: { label: string; href: string }[];
};

export const site = {
  name: 'Milan Gabriel',
  role: 'Data Infrastructure Architect',
  url: 'https://the1onwrongway.github.io',
  description: 'Architecting distributed data backbones — real-time streams, massive-scale batch, and the teams that run them.',
  email: 'contact@milangabriel.com',
  socials: [
    { label: 'GITHUB', href: 'https://github.com/the1onwrongway' },
    { label: 'LINKEDIN', href: 'https://linkedin.com/in/milangabriel' },
    { label: 'EMAIL', href: 'mailto:contact@milangabriel.com' },
  ],
  glPalette: ['#0A0A0A', '#707070', '#00E6FF'] as [string, string, string],
};

export const projects: Project[] = [
  {
    slug: 'space-telemetry',
    title: 'Space Telemetry & Orbital Tracking',
    role: 'Lead Data Engineer',
    year: 2024,
    summary: 'Real-time stream processing architecture handling distributed telemetry from low-earth orbit satellite arrays.',
    description: 'Real-time stream processing architecture handling distributed telemetry from low-earth orbit satellite arrays. 100k events/sec, sub-50ms latency, five-nines uptime.',
    metrics: ['100k events/sec', '< 50ms latency', '99.999% uptime'],
    architecture: {
      ingestion: 'Apache Kafka + gRPC endpoints',
      processing: 'Apache Flink (stateful streaming)',
      storage: 'TimescaleDB + ClickHouse',
    },
    cover: { alt: 'Space telemetry pipeline topology', seed: 0x7F4A2C1 },
    body: [
      { heading: 'CONTEXT', text: 'Low-earth orbit satellite constellations generate continuous telemetry streams — position, velocity, subsystem health, payload data. Each satellite produces thousands of events per second. The legacy Lambda architecture (batch + speed layer) could not handle the velocity and exactly-once requirements across satellite handovers.' },
      { heading: 'IDEA', text: 'Unified stream processing with Apache Flink. Stateful operators backed by RocksDB for exactly-once semantics. Custom windowing aligned to orbital mechanics (eclipse entry/exit, ground station passes). Kafka as the immutable commit log — replay capability for schema evolution and backfill.' },
      { heading: 'CRAFT', text: 'Schema Registry with Avro evolution rules prevented downstream breaks. Backpressure handling via Flink credit-based flow control — no data loss during 3 simultaneous satellite handovers. Failover testing: killed task managers mid-stream, verified zero duplicate events in TimescaleDB.' },
      { heading: 'OUTCOME', text: 'Zero data loss during 3 satellite handovers. 40% cost reduction vs prior Lambda architecture. Sub-50ms end-to-end latency at 100k events/sec sustained. Five-nines uptime over 18 months.' },
    ],
    placeholder: false,
  },
  {
    slug: 'retail-forecasting',
    title: 'Distributed Retail Demand Forecasting',
    role: 'Data Infrastructure Architect',
    year: 2023,
    summary: 'Scalable batch & micro-batch pipeline ingesting POS data across 1,200 retail endpoints for dynamic pricing algorithms.',
    description: 'Scalable batch & micro-batch pipeline ingesting point-of-sale data across 1,200 retail endpoints for dynamic pricing algorithms. 12TB ingested daily, 4x query speedup, zero-downtime migration.',
    metrics: ['12TB ingested daily', '4x query speedup', 'Zero downtime migration'],
    architecture: {
      ingestion: 'Airbyte + Cloud Pub/Sub',
      processing: 'Apache Spark on Kubernetes',
      storage: 'Snowflake + dbt semantic layer',
    },
    cover: { alt: 'Retail forecasting pipeline topology', seed: 0x3E8B1F0 },
    body: [
      { heading: 'CONTEXT', text: '1,200 retail stores, each generating transaction logs, inventory snapshots, and footfall data. Legacy: nightly ETL into on-prem Teradata, 6-hour runtime, stale data for pricing decisions. Business needed near-real-time features for dynamic pricing.' },
      { heading: 'IDEA', text: 'Micro-batch architecture: Airbyte CDC connectors → Cloud Pub/Sub → Spark Structured Streaming on GKE. 15-minute micro-batches with watermark-based late arrival handling. Snowflake as the analytical store, dbt for semantic layer (models, tests, docs).' },
      { heading: 'CRAFT', text: 'Zero-downtime migration via dual-write: legacy Teradata and new Snowflake in parallel for 8 weeks. Data diffing framework caught 12 schema drift issues. Kubernetes HPA on Spark executors — scale from 20 to 200 pods based on Pub/Sub lag. dbt CI gate prevents breaking model changes.' },
      { heading: 'OUTCOME', text: 'Data freshness from 24h → 15min. 4x query performance for pricing models. $180k/yr infrastructure savings vs Teradata. Pricing team ships experiments weekly instead of monthly.' },
    ],
    placeholder: false,
  },
];

export const community: Community[] = [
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
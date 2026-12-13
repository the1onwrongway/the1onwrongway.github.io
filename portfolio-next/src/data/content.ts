export interface Project {
  id: string;
  title: string;
  role: string;
  description: string;
  metrics: string[];
  architecture: {
    ingestion: string;
    processing: string;
    storage: string;
  };
}

export interface CommunityRole {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export const PROJECTS: Project[] = [
  {
    id: "space-data-pipeline",
    title: "Space Telemetry & Orbital Tracking",
    role: "Lead Data Engineer",
    description: "Real-time stream processing architecture handling distributed telemetry from low-earth orbit satellite arrays.",
    metrics: ["100k events/sec", "< 50ms latency", "99.999% uptime"],
    architecture: {
      ingestion: "Apache Kafka + gRPC endpoints",
      processing: "Apache Flink (stateful streaming)",
      storage: "TimescaleDB + ClickHouse"
    }
  },
  {
    id: "retail-intelligence",
    title: "Distributed Retail Demand Forecasting",
    role: "Data Infrastructure Architect",
    description: "Scalable batch & micro-batch pipeline ingesting point-of-sale data across 1,200 retail endpoints for dynamic pricing algorithms.",
    metrics: ["12TB ingested daily", "4x query speedup", "Zero downtime migration"],
    architecture: {
      ingestion: "Airbyte + Cloud Pub/Sub",
      processing: "Apache Spark on Kubernetes",
      storage: "Snowflake + dbt semantic layer"
    }
  }
];

export const COMMUNITY_ROLES: CommunityRole[] = [
  {
    role: "Open Source Contributor & Maintainer",
    organization: "Data Engineering Community",
    period: "2024 — Present",
    description: "Authoring documentation, providing code reviews, and contributing to open-source distributed database connectors."
  },
  {
    role: "Technical Speaker & Mentor",
    organization: "Local Tech Meetups",
    period: "2023 — Present",
    description: "Mentoring junior data engineers, conducting pipeline design workshops, and advocating for robust data observability."
  }
];

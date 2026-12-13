'use client';

interface ControlPlaneProps {
  community: Array<{
    role: string;
    organization: string;
    period: string;
    description: string;
    links?: { label: string; href: string }[];
  }>;
}

export default function ControlPlane({ community }: ControlPlaneProps) {
  return (
    <section id="community" className="section-airy">
      <div className="container">
        <div className="flex items-center gap-4 mb-[calc(var(--u)*8)]">
          <h2 className="display-xl">COMMUNITY & ECOSYSTEM</h2>
          <div className="h-[1px] bg-[var(--c-line)] flex-grow" />
          <span className="mono-xs text-muted">CONTROL // 02</span>
        </div>

        <div className="control-plane">
          {/* Topology Visualization */}
          <div className="control-plane__viz" data-gl data-gl-instant aria-label="Service topology graph">
            <div className="gl-fallback" role="img" aria-label="Service topology: producers, consumers, storage" />
          </div>

          {/* Community Cards */}
          <div className="grid grid-cols-1 gap-6">
            {community.map((role, idx) => (
              <article key={idx} className="community-card control-plane__card">
                <span className="community-card__period">{role.period}</span>
                <h3 className="community-card__role">{role.role}</h3>
                <p className="community-card__org">{role.organization}</p>
                <p className="community-card__desc">{role.description}</p>
                {role.links && (
                  <div className="flex flex-wrap gap-3 mt-4">
                    {role.links.map((link, i) => (
                      <a
                        key={i}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono-xs text-[var(--c-accent)] hover:underline"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
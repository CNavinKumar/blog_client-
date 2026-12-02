import React from 'react';
import Breadcrumb from '../../components/common/Breadcrumb';

function AboutPage() {
  const breadcrumbs = [{ label: 'About Us' }];

  const team = [
    {
      name: 'Rahul Sharma',
      role: 'Staff Software Architect & Lead Contributor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      bio: 'Over 12 years designing high-throughput distributed microservices and micro-frontends. Specializes in Node.js event-loop optimization and React internals.',
    },
    {
      name: 'Priya Sundaram',
      role: 'Principal AI & Machine Learning Scientist',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      bio: 'PhD in Computer Science. Researches retrieval-augmented generation (RAG), vector indexing algorithms, and enterprise AI safety guardrails.',
    },
    {
      name: 'Karthik Raja',
      role: 'Security Engineering Lead & Cloud Architect',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      bio: 'Specialist in Kubernetes zero-trust mesh architectures, mutual TLS authentication, and cryptographic token verification pipelines.',
    },
  ];

  return (
    <div style={{ padding: '48px 0 80px 0', backgroundColor: '#ffffff' }}>
      <div className="container">
        <Breadcrumb items={breadcrumbs} />

        {/* Hero Banner */}
        <div style={{ maxWidth: '780px', margin: '0 auto 64px auto', textAlign: 'center' }}>
          <span className="badge badge-primary" style={{ marginBottom: '12px' }}>
            About TechPulse
          </span>
          <h1 style={{ fontSize: 'var(--text-4xl)', marginBottom: '16px' }}>
            Engineering Clarity in an Era of Complexity
          </h1>
          <p style={{ fontSize: 'var(--text-lg)', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
            TechPulse is an independent corporate technology publication dedicated to
            demystifying full-stack software engineering, distributed systems, cloud infrastructure,
            and machine learning.
          </p>
        </div>

        {/* Editorial Values Section */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            marginBottom: '80px',
          }}
        >
          <div
            style={{
              padding: '32px',
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🎯</div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>Production-Tested Insights</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
              We do not publish theoretical fluff. Every tutorial, code pattern, and architecture diagram
              is verified against real production workloads.
            </p>
          </div>

          <div
            style={{
              padding: '32px',
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🔍</div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>Deep Technical Rigor</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
              From libuv event loop bottlenecks to vector database embeddings, our articles dive deep into
              the underlying computer science mechanics.
            </p>
          </div>

          <div
            style={{
              padding: '32px',
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🛡️</div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>Zero Marketing Noise</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
              Our editorial mission is strictly educational. We respect our readers' time by providing
              direct, actionable engineering knowledge without sponsored bias.
            </p>
          </div>
        </div>

        {/* Meet the Editorial & Engineering Team */}
        <div>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 48px auto' }}>
            <span className="badge badge-primary" style={{ marginBottom: '8px' }}>
              Our Contributors
            </span>
            <h2 style={{ fontSize: 'var(--text-3xl)' }}>Meet Our Technical Writers</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-base)' }}>
              Subject-matter experts and senior software architects who author TechPulse technical articles.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '32px',
            }}
          >
            {team.map((member, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  padding: '36px 24px',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  style={{
                    width: '96px',
                    height: '96px',
                    borderRadius: 'var(--radius-full)',
                    objectFit: 'cover',
                    marginBottom: '16px',
                    border: '3px solid var(--color-primary-light)',
                  }}
                />
                <h4 style={{ fontSize: 'var(--text-xl)', marginBottom: '4px' }}>{member.name}</h4>
                <div
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-primary)',
                    fontWeight: 'var(--font-semibold)',
                    marginBottom: '14px',
                  }}
                >
                  {member.role}
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;

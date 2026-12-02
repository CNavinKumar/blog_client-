import React from 'react';

function AuthorBio({ author }) {
  if (!author) return null;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '20px',
        backgroundColor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px',
        margin: '48px 0',
      }}
    >
      <img
        src={author.avatar}
        alt={author.name}
        style={{
          width: '64px',
          height: '64px',
          borderRadius: 'var(--radius-full)',
          objectFit: 'cover',
          border: '2px solid var(--color-border)',
          flexShrink: 0,
        }}
      />
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <h4 style={{ margin: 0, fontSize: 'var(--text-lg)' }}>{author.name}</h4>
          <span
            style={{
              fontSize: 'var(--text-xs)',
              backgroundColor: 'var(--color-primary-light)',
              color: 'var(--color-primary-dark)',
              padding: '2px 8px',
              borderRadius: 'var(--radius-full)',
              fontWeight: 'var(--font-medium)',
            }}
          >
            Author
          </span>
        </div>
        <p
          style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-muted)',
            fontWeight: 'var(--font-medium)',
            marginBottom: '10px',
          }}
        >
          {author.role || 'Senior Technology Contributor'}
        </p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.6 }}>
          Passionate about distributed cloud systems, modern React architectures, and zero-trust engineering.
          Regularly shares research reports and production-tested case studies on TechPulse.
        </p>
      </div>
    </div>
  );
}

export default AuthorBio;

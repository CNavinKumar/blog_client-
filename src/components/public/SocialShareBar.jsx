import React, { useState } from 'react';

function SocialShareBar({ title, url }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = url || window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '16px 0',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        margin: '32px 0',
        flexWrap: 'wrap',
      }}
    >
      <span
        style={{
          fontSize: 'var(--text-xs)',
          fontWeight: 'var(--font-bold)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          color: 'var(--color-text-muted)',
        }}
      >
        Share this article:
      </span>

      {/* Twitter */}
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline"
        style={{ padding: '6px 14px', fontSize: 'var(--text-xs)' }}
      >
        🐦 Twitter / X
      </a>

      {/* LinkedIn */}
      <a
        href={linkedInUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline"
        style={{ padding: '6px 14px', fontSize: 'var(--text-xs)' }}
      >
        💼 LinkedIn
      </a>

      {/* Copy Link */}
      <button
        type="button"
        onClick={handleCopyLink}
        className="btn btn-outline"
        style={{ padding: '6px 14px', fontSize: 'var(--text-xs)' }}
      >
        {copied ? '✓ Link Copied!' : '🔗 Copy Link'}
      </button>
    </div>
  );
}

export default SocialShareBar;

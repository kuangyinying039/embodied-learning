import Link from 'next/link';
import React from 'react';

export function Tag({
  children,
  tone = 'blue',
}: {
  children: React.ReactNode;
  tone?: 'blue' | 'purple' | 'green' | 'amber' | 'rose';
}) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

export function Section({
  eyebrow,
  title,
  desc,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div style={{ margin: '36px 0 18px' }}>
      {eyebrow && (
        <div
          style={{
            color: 'var(--accent)',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 1.4,
            textTransform: 'uppercase',
          }}
        >
          {eyebrow}
        </div>
      )}
      <h2 style={{ fontSize: 'clamp(22px, 2.6vw, 26px)', fontWeight: 700, margin: '6px 0 6px', lineHeight: 1.3, color: 'var(--text-strong)' }}>
        {title}
      </h2>
      {desc && (
        <p className="muted" style={{ margin: 0, lineHeight: 1.7, maxWidth: 820, fontSize: 14.5 }}>
          {desc}
        </p>
      )}
    </div>
  );
}

export function Card({
  title,
  desc,
  href,
  tags,
  badge,
}: {
  title: string;
  desc: string;
  href?: string;
  tags?: string[];
  badge?: string;
}) {
  const body = (
    <div className="card card-hover" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {badge && (
        <div style={{ marginBottom: 8 }}>
          <Tag tone="blue">{badge}</Tag>
        </div>
      )}
      <h3 style={{ margin: '0 0 8px', fontSize: 17, lineHeight: 1.4, color: 'var(--text-strong)' }}>{title}</h3>
      <p className="muted" style={{ lineHeight: 1.7, fontSize: 14, flex: 1, margin: '0 0 12px' }}>
        {desc}
      </p>
      {tags && tags.length > 0 && (
        <div>
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

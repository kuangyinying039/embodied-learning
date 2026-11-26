import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, ListTree } from 'lucide-react';
import { getAllDocs, getDocBySlug, getDocGroups, getAdjacentDocs } from '../../../lib/docs';
import { MarkdownRenderer } from '../../../components/MarkdownRenderer';
import { StudyProgressToggle, StudyDot } from '../../../components/StudyProgressToggle';
import { Tag } from '../../../components/cards';

export function generateStaticParams() {
  return getAllDocs().map((doc) => ({ slug: doc.slug }));
}

export default async function KnowledgeDocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return notFound();

  const groups = getDocGroups();
  const { prev, next } = getAdjacentDocs(slug);

  return (
    <div className="shell-wide docs-layout">
      {/* Left Sidebar: Clean Xiaolin-style Tree */}
      <aside className="docs-sidebar" aria-label="文档目录">
        <div style={{ marginBottom: 14, padding: '0 10px' }}>
          <Link href="/knowledge" style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>
            ← 返回图解目录总览
          </Link>
        </div>
        {groups.map((group) => (
          <div key={group.category} className="sidebar-group">
            <div className="sidebar-group-title">{group.category}</div>
            {group.items.map((item) => {
              const active = item.slug === doc.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/knowledge/${item.slug}`}
                  className={`sidebar-link ${active ? 'sidebar-link-active' : ''}`}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.shortTitle}
                  </span>
                  <StudyDot itemId={`doc:${item.slug}`} />
                </Link>
              );
            })}
          </div>
        ))}
      </aside>

      {/* Center Content */}
      <article className="doc-article-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <Tag tone="blue">{doc.category}</Tag>
            <Tag tone={doc.track.includes('RL') ? 'purple' : doc.track.includes('VLA') ? 'amber' : 'green'}>
              {doc.track}
            </Tag>
            <span className="muted" style={{ fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Clock size={13} /> 预计精读 {doc.readingTime}
            </span>
          </div>
          <StudyProgressToggle itemId={`doc:${doc.slug}`} label="学完打卡" doneLabel="本篇已掌握" />
        </div>

        <h1 style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 800, lineHeight: 1.3, margin: '8px 0 14px', color: 'var(--text-strong)' }}>
          {doc.title}
        </h1>

        <p
          className="muted"
          style={{
            fontSize: 14.8,
            lineHeight: 1.75,
            padding: '13px 16px',
            borderRadius: 10,
            background: 'var(--bg-soft)',
            border: '1px solid var(--line)',
            marginBottom: 24,
          }}
        >
          {doc.summary}
        </p>

        <MarkdownRenderer content={doc.content} />

        {/* Bottom Prev / Next */}
        <div style={{ marginTop: 40, paddingTop: 22, borderTop: '1px solid var(--line)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
            <div className="muted" style={{ fontSize: 13.5 }}>
              读完建议配套实践：<Link href="/projects" style={{ color: 'var(--accent)', fontWeight: 600 }}>复现手册</Link> ·{' '}
              <Link href="/interview" style={{ color: 'var(--accent)', fontWeight: 600 }}>面试八股自测</Link>
            </div>
            <StudyProgressToggle itemId={`doc:${doc.slug}`} label="标记本篇已学完" doneLabel="本篇已掌握" />
          </div>

          <div className="grid grid-2">
            {prev ? (
              <Link href={`/knowledge/${prev.slug}`} className="card card-hover" style={{ padding: '14px 18px' }}>
                <div className="muted" style={{ fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <ArrowLeft size={13} /> 上一篇
                </div>
                <div style={{ fontWeight: 600, marginTop: 4, color: 'var(--accent)' }}>{prev.shortTitle}</div>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link href={`/knowledge/${next.slug}`} className="card card-hover" style={{ padding: '14px 18px', textAlign: 'right' }}>
                <div className="muted" style={{ fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  下一篇 <ArrowRight size={13} />
                </div>
                <div style={{ fontWeight: 600, marginTop: 4, color: 'var(--accent)' }}>{next.shortTitle}</div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </article>

      {/* Right Sticky TOC */}
      <aside className="docs-toc" aria-label="本页大纲">
        <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
          <ListTree size={14} style={{ color: 'var(--accent)' }} /> 本页目录
        </div>
        {doc.toc.map((heading) => (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            className={`toc-link ${heading.level === 3 ? 'toc-level-3' : ''}`}
          >
            {heading.text}
          </a>
        ))}
      </aside>
    </div>
  );
}

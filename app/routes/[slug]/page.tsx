import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Wrench } from 'lucide-react';
import { routes } from '../../../lib/data';
import { getAllDocs } from '../../../lib/docs';
import { projectManuals } from '../../../lib/projects-data';
import { Section, Tag } from '../../../components/cards';
import { StudyProgressToggle } from '../../../components/StudyProgressToggle';

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

export default async function RouteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const route = routes.find((r) => r.slug === slug);
  if (!route) return notFound();

  const docs = getAllDocs();

  return (
    <div className="shell" style={{ paddingTop: 26, paddingBottom: 60 }}>
      <Link href="/routes" style={{ color: 'var(--accent)', fontSize: 14, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <ArrowLeft size={15} /> 返回全部学习路线
      </Link>

      <Section eyebrow={`ROADMAP · ${route.badge}`} title={route.title} desc={route.desc} />

      <div className="card-soft" style={{ marginBottom: 22, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="muted" style={{ fontSize: 13 }}>适用画像：</span>
          <strong style={{ color: 'var(--text-strong)' }}>{route.fitFor}</strong>
        </div>
        <div>
          <span className="muted" style={{ fontSize: 13 }}>2026 参考薪资：</span>
          <strong style={{ color: 'var(--green)' }}>{route.salaryRange}</strong>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {route.stages.map((stage, idx) => {
          const linkedDocs = stage.docSlugs
            .map((ds) => docs.find((d) => d.slug === ds))
            .filter((x): x is NonNullable<typeof x> => Boolean(x));
          const linkedProject = stage.projectSlug
            ? projectManuals.find((p) => p.slug === stage.projectSlug)
            : null;

          return (
            <div key={stage.phase} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span className="diagram-badge">{stage.phase}</span>
                  <h2 style={{ margin: 0, fontSize: 19, color: 'var(--text-strong)' }}>{stage.title}</h2>
                  <Tag tone="blue">{stage.duration}</Tag>
                </div>
                <StudyProgressToggle itemId={`route:${route.slug}:stage:${idx}`} label="标记本阶段完成" doneLabel="本阶段已完成" />
              </div>

              <p style={{ margin: '0 0 14px', fontSize: 14.5, color: '#1e3a8a', fontWeight: 500 }}>
                阶段目标：{stage.goal}
              </p>

              <div className="card-soft" style={{ marginBottom: 14, padding: '14px 16px' }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, color: 'var(--text-strong)' }}>可执行打卡清单：</div>
                <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9, fontSize: 14 }}>
                  {stage.checklist.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                {linkedDocs.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/knowledge/${d.slug}`}
                    className="btn-secondary"
                    style={{ padding: '6px 12px', fontSize: 13 }}
                  >
                    <BookOpen size={14} style={{ color: 'var(--accent)' }} /> {d.shortTitle}
                  </Link>
                ))}
                {linkedProject && (
                  <Link
                    href={`/projects/${linkedProject.slug}`}
                    className="btn-primary"
                    style={{ padding: '6px 14px', fontSize: 13 }}
                  >
                    <Wrench size={14} /> 配套复现：{linkedProject.shortTitle}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

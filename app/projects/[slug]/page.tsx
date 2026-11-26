import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Cpu, Clock, ExternalLink, AlertTriangle, Sparkles, MessageSquareText } from 'lucide-react';
import { projectManuals } from '../../../lib/projects-data';
import { Tag } from '../../../components/cards';
import { StudyProgressToggle } from '../../../components/StudyProgressToggle';

export function generateStaticParams() {
  return projectManuals.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectManuals.find((p) => p.slug === slug);
  if (!project) return notFound();

  return (
    <div className="shell" style={{ paddingTop: 26, paddingBottom: 64 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <Link href="/projects" style={{ color: 'var(--accent)', fontSize: 14, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <ArrowLeft size={15} /> 返回全部复现项目
        </Link>
        <StudyProgressToggle itemId={`project:${project.slug}`} label="标记本项目已复现" doneLabel="本项目已复现打卡" />
      </div>

      {/* Header Card */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          <Tag tone={project.track.includes('王牌') ? 'green' : project.track.includes('RL') ? 'purple' : 'amber'}>
            {project.track}
          </Tag>
          <Tag tone="blue">{project.level}</Tag>
        </div>
        <h1 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800, margin: '8px 0 12px', lineHeight: 1.3, color: 'var(--text-strong)' }}>
          {project.title}
        </h1>
        <p className="muted" style={{ fontSize: 15, lineHeight: 1.8, margin: '0 0 14px' }}>
          {project.desc}
        </p>

        <div
          style={{
            padding: '13px 16px',
            borderRadius: 10,
            background: 'var(--accent-soft)',
            border: '1px solid var(--accent-border)',
            marginBottom: 16,
            fontSize: 14,
            lineHeight: 1.72,
            color: '#1e3a8a',
          }}
        >
          <strong>为什么这个项目能帮你拿 Offer：</strong>
          {project.whyItMatters}
        </div>

        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', fontSize: 13.5, color: '#475569', marginBottom: 14 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Cpu size={15} style={{ color: 'var(--accent)' }} /> 算力/硬件：{project.hardware}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Clock size={15} style={{ color: 'var(--accent)' }} /> 建议周期：{project.duration}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {project.repoRefs.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '6px 12px', fontSize: 13 }}
            >
              {repo.name} <ExternalLink size={13} />
            </a>
          ))}
        </div>
      </div>

      {/* Deliverables */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ margin: '0 0 12px', fontSize: 19, color: 'var(--text-strong)' }}>一、最终交付物（放进 GitHub README 与面试 PPT）</h2>
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9, fontSize: 14.5 }}>
          {project.deliverables.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>

      {/* Step-by-step Reproduction Guide */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ margin: '0 0 16px', fontSize: 19, color: 'var(--text-strong)' }}>二、Step-by-Step 复现命令与操作指南</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {project.steps.map((s) => (
            <div key={s.step} className="card-soft">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span className="diagram-badge">{s.step}</span>
                <h3 style={{ margin: 0, fontSize: 16.5, color: 'var(--text-strong)' }}>{s.title}</h3>
              </div>
              <p className="muted" style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
              {s.commands && (
                <div className="code-block-wrap">
                  <div className="code-block-bar">
                    <span className="code-lang">bash / config</span>
                  </div>
                  <pre className="code-pre">
                    <code>{s.commands}</code>
                  </pre>
                </div>
              )}
              <ul style={{ margin: '10px 0 0', paddingLeft: 20, lineHeight: 1.8, fontSize: 13.8 }} className="muted">
                {s.keyPoints.map((kp) => (
                  <li key={kp}>{kp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Hyperparams & Ablations */}
      <div className="grid grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <h2 style={{ margin: '0 0 14px', fontSize: 18, color: 'var(--text-strong)' }}>三、核心超参数参考表</h2>
          <div className="table-scroll" style={{ margin: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
              <thead>
                <tr style={{ background: 'var(--bg-soft)' }}>
                  <th style={{ textAlign: 'left', padding: '10px 12px', borderBottom: '1px solid var(--line)' }}>参数</th>
                  <th style={{ textAlign: 'left', padding: '10px 12px', borderBottom: '1px solid var(--line)' }}>推荐值</th>
                  <th style={{ textAlign: 'left', padding: '10px 12px', borderBottom: '1px solid var(--line)' }}>调参说明</th>
                </tr>
              </thead>
              <tbody>
                {project.hyperparams.map((h) => (
                  <tr key={h.name} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 600, color: 'var(--text-strong)' }}>{h.name}</td>
                    <td style={{ padding: '10px 12px', color: 'var(--accent)', fontFamily: 'monospace', fontWeight: 600 }}>{h.value}</td>
                    <td style={{ padding: '10px 12px' }} className="muted">{h.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2 style={{ margin: '0 0 14px', fontSize: 18, color: 'var(--text-strong)' }}>四、必做消融实验（简历量化数据来源）</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {project.ablations.map((ab) => (
              <div key={ab.exp} className="card-soft" style={{ padding: '12px 14px' }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--green)' }}>{ab.exp}</div>
                <div className="muted" style={{ fontSize: 12.8, marginTop: 4 }}>条件：{ab.setup}</div>
                <div style={{ fontSize: 13.5, marginTop: 4, color: 'var(--text-strong)', fontWeight: 600 }}>预期量化结果：{ab.metric}</div>
                <div className="muted" style={{ fontSize: 12.5, marginTop: 4 }}>面试结论：{ab.takeaway}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pitfalls */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ margin: '0 0 14px', fontSize: 18, color: 'var(--text-strong)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={18} style={{ color: 'var(--amber)' }} /> 五、高频翻车现象与排障手册
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {project.pitfalls.map((pit) => (
            <div
              key={pit.symptom}
              style={{
                padding: '14px 16px',
                borderRadius: 10,
                background: '#fffbeb',
                border: '1px solid #fde68a',
              }}
            >
              <div style={{ fontWeight: 700, color: '#92400e', fontSize: 14.5 }}>现象：{pit.symptom}</div>
              <div className="muted" style={{ fontSize: 13.5, marginTop: 5 }}>根因：{pit.cause}</div>
              <div style={{ fontSize: 13.8, marginTop: 5, color: '#065f46', fontWeight: 500 }}>排查与修复：{pit.fix}</div>
            </div>
          ))}
        </div>
      </div>

      {/* STAR Resume Bullets & Interview QAs */}
      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ margin: '0 0 14px', fontSize: 18, color: 'var(--text-strong)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} style={{ color: 'var(--accent)' }} /> 六、可直接抄进简历的 STAR 写法
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {project.resumeBullets.map((b, idx) => (
              <div
                key={idx}
                style={{
                  padding: '14px 16px',
                  borderRadius: 10,
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent-border)',
                  fontSize: 14,
                  lineHeight: 1.8,
                  color: '#1e293b',
                }}
              >
                • {b}
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 style={{ margin: '0 0 14px', fontSize: 18, color: 'var(--text-strong)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <MessageSquareText size={18} style={{ color: 'var(--purple)' }} /> 七、面试官针对本项目的深挖问答
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {project.interviewQAs.map((qa, idx) => (
              <div key={idx} className="card-soft" style={{ padding: '14px 16px' }}>
                <div style={{ fontWeight: 700, fontSize: 14.5, color: '#5b21b6' }}>Q{idx + 1}：{qa.q}</div>
                <div className="muted" style={{ fontSize: 13.8, lineHeight: 1.75, marginTop: 6 }}>{qa.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

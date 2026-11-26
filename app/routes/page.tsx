import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { routes } from '../../lib/data';
import { Section, Tag } from '../../components/cards';

export default function RoutesPage() {
  return (
    <div className="shell" style={{ paddingBottom: 56 }}>
      <Section
        eyebrow="LEARNING ROUTES · 岗位导向学习路线"
        title="按你的背景与目标岗位，选择最稳妥的进阶路径"
        desc="控制科学与工程 + DRL 硕士首选第一条《12 周双轨保底冲刺路线》，既用 RL 运控稳住面试保底率，又用 VLA + Residual RL 冲刺高薪大脑岗位。"
      />

      <div className="grid grid-2">
        {routes.map((r) => (
          <Link
            key={r.slug}
            href={`/routes/${r.slug}`}
            className="card card-hover"
            style={{ borderTop: `3px solid ${r.color}`, display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
              <Tag tone={r.slug === 'dual-track-control-drl' ? 'green' : 'blue'}>{r.badge}</Tag>
              <span style={{ color: 'var(--green)', fontSize: 13, fontWeight: 600 }}>{r.salaryRange}</span>
            </div>

            <h2 style={{ margin: '4px 0 8px', fontSize: 19, color: 'var(--text-strong)' }}>{r.title}</h2>
            <div style={{ fontSize: 13, color: '#334155', marginBottom: 8 }}>适用人群：{r.fitFor}</div>
            <p className="muted" style={{ fontSize: 14, lineHeight: 1.75, flex: 1, margin: '0 0 14px' }}>
              {r.desc}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--line)' }}>
              <span className="muted" style={{ fontSize: 13 }}>共 {r.stages.length} 个阶段 · 含打卡清单</span>
              <span style={{ color: 'var(--accent)', fontSize: 13.5, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                查看详细阶段计划 <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

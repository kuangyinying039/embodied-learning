import Link from 'next/link';
import { jobs, companyAtlas } from '../../lib/data';
import { Section, Tag } from '../../components/cards';

export default function JobsPage() {
  return (
    <div className="shell" style={{ paddingBottom: 60 }}>
      <Section
        eyebrow="2026 CAREER CENTER · 具身智能求职中心"
        title="2026 具身智能岗位薪资地图与头部企业分层图谱"
        desc="2026 年具身智能招聘呈现“核心算法稀缺（校招 50W 成白菜价、社招 40–70K）、实习转正成主流、头部 HC 收缩卷硬核复现”的格局。下方直接按控制+DRL 硕士匹配度标注。"
      />

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
        <Link className="btn-primary" href="/skills">交互式技能自检矩阵</Link>
        <Link className="btn-secondary" href="/resume">控制+DRL 简历模板</Link>
        <Link className="btn-secondary" href="/interview">刷高频面试八股</Link>
        <Link className="btn-secondary" href="/applications">本地投递看板</Link>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 34 }}>
        {jobs.map((j) => (
          <div className="card" key={j.id} style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, flexWrap: 'wrap' }}>
              <Tag tone={j.track.includes('RL') ? 'purple' : j.track.includes('VLA') ? 'amber' : 'blue'}>{j.track}</Tag>
              <span style={{ color: 'var(--green)', fontSize: 13.5, fontWeight: 700 }}>{j.salary}</span>
            </div>

            <h3 style={{ margin: '10px 0 6px', fontSize: 18.5, color: 'var(--text-strong)' }}>{j.title}</h3>
            <div style={{ fontSize: 13.2, color: '#1e3a8a', fontWeight: 500, marginBottom: 8 }}>
              {j.fitScore} · {j.city} · {j.degree}
            </div>
            <p className="muted" style={{ fontSize: 13.8, lineHeight: 1.72, margin: '0 0 12px', flex: 1 }}>
              {j.keyFocus}
            </p>

            <div style={{ marginBottom: 10 }}>
              {j.skills.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>

            <div className="muted" style={{ fontSize: 12.5, paddingTop: 10, borderTop: '1px solid var(--line)' }}>
              代表招聘方：{j.companies.join(' · ')}
            </div>
          </div>
        ))}
      </div>

      <Section
        eyebrow="COMPANY ATLAS · 2026 重点目标公司"
        title="按企业类型拆解投递策略与避坑建议"
        desc="行业未来 2–3 年将经历首轮出清：投递初创公司务必关注其融资现金流、是否具备自研具身大脑与真实场景数据闭环。"
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {companyAtlas.map((group) => (
          <div className="card" key={group.tier}>
            <h3 style={{ margin: '0 0 6px', fontSize: 17.5, color: 'var(--accent)' }}>{group.tier}</h3>
            <p className="muted" style={{ margin: '0 0 16px', fontSize: 13.8 }}>{group.desc}</p>
            <div className="grid grid-3">
              {group.companies.map((c) => (
                <div key={c.name} className="card-soft" style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: 15, color: 'var(--text-strong)' }}>{c.name}</strong>
                    <span className="muted" style={{ fontSize: 12 }}>{c.cities}</span>
                  </div>
                  <div style={{ fontSize: 13, color: '#334155', marginTop: 6 }}>{c.focus}</div>
                  <div className="muted" style={{ fontSize: 12.3, marginTop: 6, lineHeight: 1.55 }}>建议：{c.tip}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

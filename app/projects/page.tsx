import Link from 'next/link';
import { Cpu, Clock, ArrowRight } from 'lucide-react';
import { projectManuals } from '../../lib/projects-data';
import { Section, Tag } from '../../components/cards';
import { StudyDot } from '../../components/StudyProgressToggle';

export default function ProjectsPage() {
  return (
    <div className="shell" style={{ paddingBottom: 56 }}>
      <Section
        eyebrow="REPRODUCTION MANUALS · 复现项目实验室"
        title="5 套可直接写进简历的硬核具身复现说明书"
        desc="每个项目均包含：硬件算力预算、Step-by-Step 安装与训练命令、核心超参表、必做消融实验、高频翻车排障清单、量化 STAR 简历模板与面试官深挖问答。"
      />

      <div className="card-soft" style={{ marginBottom: 24 }}>
        <strong style={{ color: 'var(--accent)', fontSize: 14.5 }}>给控制 + DRL 硕士的推荐复现顺序：</strong>
        <p className="muted" style={{ margin: '6px 0 0', lineHeight: 1.75, fontSize: 14 }}>
          1) 先花 2–3 周完成 <strong style={{ color: 'var(--text-strong)' }}>项目 1（Isaac Lab 运控 + MuJoCo Sim2Sim）</strong> 稳住 RL 运控基本盘；
          2) 再花 1–2 周完成 <strong style={{ color: 'var(--text-strong)' }}>项目 2（LeRobot ACT vs DP）</strong> 打通模仿学习工具链；
          3) 核心冲刺 <strong style={{ color: 'var(--text-strong)' }}>项目 4（Base DP/VLA + 有界 Residual RL）</strong> 与 <strong style={{ color: 'var(--text-strong)' }}>项目 3（OpenPI/GR00T 微调+多轴评测）</strong> 打造“VLA+RL+控制”稀缺壁垒；
          4) 若预算允许，用 <strong style={{ color: 'var(--text-strong)' }}>项目 5（SO-101 千元级真机）</strong> 补齐真机经历。
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {projectManuals.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="card card-hover">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <Tag tone={p.track.includes('王牌') ? 'green' : p.track.includes('RL') ? 'purple' : p.track.includes('VLA') ? 'amber' : 'blue'}>
                  {p.track}
                </Tag>
                <span className="muted" style={{ fontSize: 13 }}>{p.level}</span>
                <StudyDot itemId={`project:${p.slug}`} />
              </div>
              <span style={{ color: 'var(--accent)', fontSize: 13.5, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                查看完整复现手册 <ArrowRight size={14} />
              </span>
            </div>

            <h2 style={{ margin: '4px 0 8px', fontSize: 19, color: 'var(--text-strong)', lineHeight: 1.4 }}>{p.title}</h2>
            <p className="muted" style={{ fontSize: 14, lineHeight: 1.72, margin: '0 0 12px' }}>{p.desc}</p>

            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: 13, color: '#475569', marginBottom: 10 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Cpu size={14} style={{ color: 'var(--accent)' }} /> {p.hardware}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Clock size={14} style={{ color: 'var(--accent)' }} /> 建议周期：{p.duration}
              </span>
            </div>

            <div>
              {p.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

import Link from 'next/link';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import { getDocGroups } from '../../lib/docs';
import { Section, Tag } from '../../components/cards';
import { StudyDot } from '../../components/StudyProgressToggle';

export default function KnowledgeIndex() {
  const groups = getDocGroups();

  return (
    <div className="shell" style={{ paddingBottom: 56 }}>
      <Section
        eyebrow="ILLUSTRATED DOCS · 具身智能图解文档"
        title="系统化知识图解中心"
        desc="对标小林 coding 的三栏文档阅读体验：涵盖控制+DRL 选岗决策、机器人数学与浮动基动力学、RL 运控与 WBC、Sim2Real 排障、ACT/Diffusion Policy、π0~π0.7 与 GR00T N1.7、Residual RL 及真机部署工程。"
      />

      <div
        className="card-soft"
        style={{
          marginBottom: 26,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 14,
        }}
      >
        <div>
          <strong style={{ fontSize: 15.5, color: 'var(--text-strong)' }}>
            推荐首读：控制科学与工程 + DRL 硕士切入具身智能完全指南
          </strong>
          <div className="muted" style={{ fontSize: 13.5, marginTop: 3 }}>
            先理清 VLA vs RL 运控 vs VLA+RL 的 2026 求职格局与 12 周日程，再按目录逐篇精读。
          </div>
        </div>
        <Link href="/knowledge/00-control-drl-guide" className="btn-primary">
          从第 1 篇开始阅读 <ArrowRight size={15} />
        </Link>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {groups.map((group) => (
          <section key={group.category}>
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 12px', color: 'var(--text-strong)' }}>
              {group.category}
            </h2>
            <div className="xl-section-box">
              {group.items.map((doc) => (
                <Link key={doc.slug} href={`/knowledge/${doc.slug}`} className="xl-list-row" style={{ alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <BookOpen size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      <strong style={{ fontSize: 15.5, color: 'var(--text-strong)' }}>{doc.title}</strong>
                      <StudyDot itemId={`doc:${doc.slug}`} />
                    </div>
                    <p className="muted" style={{ fontSize: 13.5, lineHeight: 1.65, margin: '6px 0 0' }}>
                      {doc.summary}
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                    <Tag tone={doc.track.includes('RL') ? 'purple' : doc.track.includes('VLA') ? 'amber' : 'blue'}>
                      {doc.track}
                    </Tag>
                    <span className="muted" style={{ fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={12} /> {doc.readingTime}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

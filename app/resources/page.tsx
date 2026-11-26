import { ExternalLink } from 'lucide-react';
import { resources } from '../../lib/data';
import { Section, Tag } from '../../components/cards';

export default function ResourcesPage() {
  return (
    <div className="shell" style={{ paddingBottom: 56 }}>
      <Section
        eyebrow="CURATED RESOURCES · 精选开源与学习导航"
        title="具身智能高信噪比官方源码、教材与评测榜单"
        desc="只保留 2026 年一线具身工程师真正每天都在用的核心框架、权重仓库与权威榜单，少走资料搜集弯路。"
      />

      <div className="grid grid-2">
        {resources.map((r) => (
          <a
            key={r.id}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card card-hover"
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div>
                <Tag tone="blue">{r.region}</Tag>
                <Tag tone="purple">{r.lang}</Tag>
              </div>
              <ExternalLink size={15} style={{ color: 'var(--accent)' }} />
            </div>
            <h3 style={{ margin: '4px 0 8px', fontSize: 17 }}>{r.title}</h3>
            <p className="muted" style={{ margin: 0, fontSize: 13.8, lineHeight: 1.7 }}>{r.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

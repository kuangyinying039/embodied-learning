'use client';

import React, { useMemo, useState } from 'react';
import { ExternalLink, Bot, RefreshCw } from 'lucide-react';
import { frontier, type FrontierItem } from '../../lib/data';
import liveData from '../../data/frontier-live.json';
import { Section, Tag } from '../../components/cards';

const types = ['全部', 'VLA 模型', '世界模型', 'RL 与运控', '评测基准', '开源框架', '产业报告'] as const;
const sourceTabs = ['全部来源', '人工精选里程碑', 'Agent 实时追踪'] as const;

type CombinedFrontierItem = FrontierItem & {
  sourceOrigin: 'curated' | 'agent';
  sourceBadge?: string;
};

export default function FrontierPage() {
  const [activeType, setActiveType] = useState<string>('全部');
  const [sourceTab, setSourceTab] = useState<string>('全部来源');

  const combinedItems = useMemo<CombinedFrontierItem[]>(() => {
    const curated: CombinedFrontierItem[] = frontier.map((f) => ({
      ...f,
      sourceOrigin: 'curated',
      sourceBadge: '人工精选',
    }));

    const liveItems: CombinedFrontierItem[] = (liveData.items || []).map((item) => ({
      id: item.id,
      title: item.title,
      org: item.org,
      date: item.date,
      type: item.type as FrontierItem['type'],
      tag: item.tag,
      highlight: item.highlight,
      url: item.url,
      lastVerified: item.lastVerified,
      sourceOrigin: 'agent',
      sourceBadge: `Agent · ${(item as { source?: string }).source || '实时'}`,
    }));

    return [...liveItems, ...curated];
  }, []);

  const items = useMemo(() => {
    return combinedItems.filter((f) => {
      const matchType = activeType === '全部' || f.type === activeType;
      const matchSource =
        sourceTab === '全部来源' ||
        (sourceTab === '人工精选里程碑' && f.sourceOrigin === 'curated') ||
        (sourceTab === 'Agent 实时追踪' && f.sourceOrigin === 'agent');
      return matchType && matchSource;
    });
  }, [combinedItems, activeType, sourceTab]);

  const updatedLabel = liveData.updatedAt
    ? new Date(liveData.updatedAt).toLocaleString('zh-CN', { hour12: false })
    : '待首次同步';

  return (
    <div className="shell" style={{ paddingBottom: 56 }}>
      <Section
        eyebrow="FRONTIER RADAR · 实时前沿雷达"
        title="具身智能前沿模型、论文与开源生态（支持 Agent 自动更新）"
        desc="融合「2026 核心里程碑人工精选」与「内置 Frontier Agent 每日自动搜索 arXiv / GitHub / Hugging Face 实时情报」，不错过 VLA、RL 运控与世界模型任何新风向。"
      />

      {/* Agent Live Status Banner */}
      <div
        className="card-soft"
        style={{
          marginBottom: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 14,
          borderColor: 'var(--accent-border)',
          background: 'var(--accent-soft)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 9,
              background: 'var(--accent)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Bot size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--text-strong)', fontSize: 14.5 }}>
              具身前沿实时搜索 Agent 已就绪 · {liveData.agentMode}
            </div>
            <div className="muted" style={{ fontSize: 13, marginTop: 3 }}>
              最近同步：<strong style={{ color: 'var(--text-strong)' }}>{updatedLabel}</strong> ·
              本次实时收录 <strong style={{ color: 'var(--accent)' }}>{liveData.stats?.total || 0} 条</strong>
              （arXiv {liveData.stats?.arxiv || 0} / GitHub {liveData.stats?.github || 0} / Hugging Face {liveData.stats?.huggingface || 0}）
            </div>
          </div>
        </div>
        <div style={{ fontSize: 12.5, color: '#1e3a8a', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <RefreshCw size={13} /> 每日 08:00 GitHub Actions 自动同步，本地可运行 <code>npm run agent:update</code>
        </div>
      </div>

      {/* Source Tabs + Track Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {sourceTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSourceTab(tab)}
              className="progress-btn"
              style={
                sourceTab === tab
                  ? { background: 'var(--text-strong)', color: '#ffffff', borderColor: 'var(--text-strong)' }
                  : undefined
              }
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveType(t)}
              className="progress-btn"
              style={
                activeType === t
                  ? { background: 'var(--accent)', color: '#ffffff', borderColor: 'var(--accent)' }
                  : undefined
              }
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-2">
        {items.map((f) => (
          <a
            key={f.id}
            href={f.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card card-hover"
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Tag tone={f.type === 'VLA 模型' ? 'amber' : f.type === 'RL 与运控' ? 'purple' : f.type === '世界模型' ? 'rose' : 'blue'}>
                  {f.type}
                </Tag>
                {f.sourceOrigin === 'agent' && <Tag tone="green">{f.sourceBadge}</Tag>}
              </div>
              <span className="muted" style={{ fontSize: 12.5 }}>{f.org} · {f.date}</span>
            </div>

            <h3 style={{ margin: '4px 0 8px', fontSize: 16.5, lineHeight: 1.4, color: 'var(--text-strong)' }}>{f.title}</h3>
            <p className="muted" style={{ fontSize: 13.8, lineHeight: 1.72, flex: 1, margin: '0 0 12px' }}>
              {f.highlight}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, paddingTop: 10, borderTop: '1px solid var(--line)' }}>
              <span style={{ color: '#475569', fontWeight: 500 }}>{f.tag}</span>
              <span style={{ color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                核验于 {f.lastVerified} <ExternalLink size={12} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

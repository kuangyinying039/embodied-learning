'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, Code2, Sparkles } from 'lucide-react';
import { interviewQuestions, type InterviewQuestion } from '../../lib/interview-data';
import { Section, Tag } from '../../components/cards';
import { StudyProgressToggle, getDoneSet } from '../../components/StudyProgressToggle';

const categories = [
  '全部',
  'VLA 与具身大模型',
  'RL 与运动控制',
  '模仿学习与后训练',
  'Sim2Real 与真机部署',
  '手撕代码与 C++',
] as const;

export default function InterviewPage() {
  const [activeCat, setActiveCat] = useState<string>('全部');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ 'vla-1': true, 'rl-1': true });
  const [masteredCount, setMasteredCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      const done = getDoneSet();
      setMasteredCount(interviewQuestions.filter((q) => done.has(`iq:${q.id}`)).length);
    };
    sync();
    window.addEventListener('study-progress-change', sync);
    return () => window.removeEventListener('study-progress-change', sync);
  }, []);

  const filtered = useMemo(() => {
    return interviewQuestions.filter((item) => {
      const matchCat = activeCat === '全部' || item.category === activeCat;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.quick30s.toLowerCase().includes(q) ||
        item.deep3min.toLowerCase().includes(q) ||
        item.tracks.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [activeCat, query]);

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    filtered.forEach((item) => {
      next[item.id] = true;
    });
    setOpenIds(next);
  };

  const collapseAll = () => setOpenIds({});
  const progressPct = Math.round((masteredCount / interviewQuestions.length) * 100);

  return (
    <div className="shell" style={{ paddingBottom: 60 }}>
      <Section
        eyebrow="INTERVIEW QUESTION BANK · 具身八股与手撕"
        title="2026 具身智能高频面试真题库"
        desc="每道题拆分为“考察意图 → 30 秒极速口述 → 2–3 分钟深度原理 → 面试官高频追问”，并附 5 个手撕代码参考实现。"
      />

      <div className="card-soft" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <strong style={{ color: 'var(--text-strong)' }}>刷题掌握进度：{masteredCount} / {interviewQuestions.length} 题（{progressPct}%）</strong>
            <div className="muted" style={{ fontSize: 13, marginTop: 2 }}>
              建议先合上答案自测 30 秒口述，能流畅讲出工程权衡和公式后再点“已掌握打卡”。
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" onClick={expandAll} className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }}>
              全部展开
            </button>
            <button type="button" onClick={collapseAll} className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }}>
              全部折叠
            </button>
          </div>
        </div>
        <div style={{ height: 8, background: '#e2e8f0', borderRadius: 999, marginTop: 12, overflow: 'hidden' }}>
          <div style={{ width: `${progressPct}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* Filters & Search */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className="progress-btn"
              style={
                activeCat === cat
                  ? { background: 'var(--accent)', color: '#ffffff', borderColor: 'var(--accent)' }
                  : undefined
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', minWidth: 260, flex: '0 1 320px' }}>
          <Search size={15} style={{ position: 'absolute', left: 11, top: 11, color: 'var(--muted)' }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="过滤题目：π0.7 / ReCAP / PPO / MPC..."
            className="clean-input"
            style={{ width: '100%', paddingLeft: 34 }}
          />
        </div>
      </div>

      {/* Question Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {filtered.map((item: InterviewQuestion, idx: number) => {
          const isOpen = !!openIds[item.id];
          return (
            <div id={item.id} key={item.id} className="card" style={{ scrollMarginTop: 84 }}>
              <div
                onClick={() => toggleOpen(item.id)}
                style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                    <Tag tone="blue">#{idx + 1} · {item.category}</Tag>
                    <Tag tone={item.difficulty === '大厂深挖' ? 'rose' : item.difficulty === '进阶必考' ? 'amber' : 'green'}>
                      {item.difficulty}
                    </Tag>
                    {item.tracks.map((t) => (
                      <Tag key={t} tone="purple">{t}</Tag>
                    ))}
                  </div>
                  <h3 style={{ margin: 0, fontSize: 17, lineHeight: 1.45, color: 'var(--text-strong)' }}>
                    {item.question}
                  </h3>
                  <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>
                    考察意图：{item.intent}
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="展开或收起答案"
                  style={{
                    background: 'var(--bg-soft)',
                    border: '1px solid var(--line)',
                    color: 'var(--accent)',
                    borderRadius: 8,
                    padding: 6,
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
              </div>

              {isOpen && (
                <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ padding: '13px 16px', borderRadius: 10, background: 'var(--accent-soft)', border: '1px solid var(--accent-border)' }}>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent)', marginBottom: 5, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Sparkles size={14} /> 30 秒极速口述版
                    </div>
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.8, color: 'var(--text-strong)' }}>{item.quick30s}</p>
                  </div>

                  <div className="card-soft" style={{ padding: '13px 16px' }}>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: '#5b21b6', marginBottom: 5 }}>
                      2–3 分钟深度原理与工程展开
                    </div>
                    <p style={{ margin: 0, fontSize: 14, lineHeight: 1.85, color: '#334155' }}>{item.deep3min}</p>
                  </div>

                  {item.code && (
                    <div className="code-block-wrap" style={{ margin: 0 }}>
                      <div className="code-block-bar">
                        <span className="code-lang" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <Code2 size={14} /> python / pytorch 手撕参考实现
                        </span>
                      </div>
                      <pre className="code-pre">
                        <code>{item.code}</code>
                      </pre>
                    </div>
                  )}

                  {item.followUps.length > 0 && (
                    <div style={{ padding: '13px 16px', borderRadius: 10, background: '#ecfdf5', border: '1px solid #a7f3d0' }}>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: '#047857', marginBottom: 6 }}>
                        面试官高频追问 &amp; 反杀话术
                      </div>
                      {item.followUps.map((f, fIdx) => (
                        <div key={fIdx} style={{ marginTop: fIdx > 0 ? 10 : 0 }}>
                          <div style={{ fontWeight: 600, fontSize: 14, color: '#0f172a' }}>追问：{f.q}</div>
                          <div style={{ fontSize: 13.8, lineHeight: 1.75, marginTop: 4, color: '#334155' }}>答：{f.a}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <StudyProgressToggle itemId={`iq:${item.id}`} label="标记本题已掌握" doneLabel="本题已掌握" />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

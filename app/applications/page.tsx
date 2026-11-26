'use client';

import React, { useEffect, useState } from 'react';
import { Trash2, Download } from 'lucide-react';
import { Section, Tag } from '../../components/cards';

type Status = '待投递' | '已投递' | '笔试' | '一面' | '二面/终面' | 'Offer' | '复盘归档';

interface ApplicationItem {
  id: string;
  company: string;
  role: string;
  track: string;
  status: Status;
  note: string;
  updatedAt: string;
}

const STATUS_LIST: Status[] = ['待投递', '已投递', '笔试', '一面', '二面/终面', 'Offer', '复盘归档'];
const STORAGE_KEY = 'embodied-apps-v2';

export default function ApplicationsPage() {
  const [items, setItems] = useState<ApplicationItem[]>([]);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [track, setTrack] = useState('RL 运控');
  const [status, setStatus] = useState<Status>('待投递');
  const [note, setNote] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) setItems(saved);
    } catch {}
  }, []);

  const persist = (next: ApplicationItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const addItem = () => {
    if (!company.trim() || !role.trim()) return;
    const item: ApplicationItem = {
      id: `${Date.now()}`,
      company: company.trim(),
      role: role.trim(),
      track,
      status,
      note: note.trim(),
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    persist([item, ...items]);
    setCompany('');
    setRole('');
    setNote('');
  };

  const updateStatus = (id: string, nextStatus: Status) => {
    persist(
      items.map((it) =>
        it.id === id ? { ...it, status: nextStatus, updatedAt: new Date().toISOString().slice(0, 10) } : it
      )
    );
  };

  const removeItem = (id: string) => {
    persist(items.filter((it) => it.id !== id));
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `embodied-applications-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="shell" style={{ paddingBottom: 60 }}>
      <Section
        eyebrow="APPLICATION TRACKER · 本地投递与面经看板"
        title="投递进度管理与面试复盘"
        desc="数据仅保存在你的浏览器 localStorage 中，支持按状态流转、记录面试追问复盘以及一键导出 JSON 备份。"
      />

      <div className="card-soft" style={{ marginBottom: 22 }}>
        <div className="grid grid-3" style={{ marginBottom: 12 }}>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="公司名称（如：宇树 / 智元 / 星海图）"
            className="clean-input"
          />
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="岗位（如：RL 运控实习 / VLA 算法）"
            className="clean-input"
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <select value={track} onChange={(e) => setTrack(e.target.value)} className="clean-input" style={{ flex: 1 }}>
              <option value="RL 运控">RL 运控</option>
              <option value="VLA 算法">VLA 算法</option>
              <option value="VLA+RL 后训练">VLA+RL 后训练</option>
              <option value="世界模型">世界模型</option>
              <option value="数据/部署">数据/部署</option>
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value as Status)} className="clean-input" style={{ flex: 1 }}>
              {STATUS_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="备注：内推人、面试高频追问、手撕题复盘或技术栈要求..."
            className="clean-input"
            style={{ flex: 1, minWidth: 260 }}
          />
          <button type="button" onClick={addItem} className="btn-primary">
            添加到看板
          </button>
          <button type="button" onClick={exportJson} className="btn-secondary">
            <Download size={15} /> 导出 JSON
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="card muted" style={{ textAlign: 'center', padding: 36 }}>
          暂无投递记录。建议先把目标的 10 家核心具身公司（如宇树、智元、银河通用、星海图、逐际动力、小鹏 IRON 等）录入看板，按周推进！
        </div>
      ) : (
        <div className="xl-section-box">
          {items.map((item) => (
            <div key={item.id} className="xl-list-row" style={{ flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: 16, color: 'var(--text-strong)' }}>{item.company}</strong>
                  <span style={{ color: 'var(--accent)', fontSize: 14, fontWeight: 600 }}>{item.role}</span>
                  <Tag tone="purple">{item.track}</Tag>
                  <span className="muted" style={{ fontSize: 12 }}>更新于 {item.updatedAt}</span>
                </div>
                {item.note && <p className="muted" style={{ margin: '6px 0 0', fontSize: 13.5 }}>{item.note}</p>}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <select
                  value={item.status}
                  onChange={(e) => updateStatus(item.id, e.target.value as Status)}
                  className="clean-input"
                  style={{ padding: '6px 10px', fontSize: 13 }}
                >
                  {STATUS_LIST.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label="删除记录"
                  style={{ background: '#fff1f2', border: '1px solid #fecdd3', color: '#be123c', borderRadius: 8, padding: 7, cursor: 'pointer' }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

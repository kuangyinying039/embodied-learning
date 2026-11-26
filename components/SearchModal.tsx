'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, X, BookOpen, Wrench, MessageSquareText } from 'lucide-react';

export interface SearchEntry {
  type: '图解文章' | '复现项目' | '面试八股';
  title: string;
  desc: string;
  href: string;
  tags: string[];
}

export function SearchButton({ items }: { items: SearchEntry[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 14);
  }, [items, query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="search-trigger"
        aria-label="全站搜索"
      >
        <Search size={14} />
        <span>搜索图解 / 面试题 / 复现...</span>
        <kbd>Ctrl K</kbd>
      </button>

      {open && (
        <div className="search-backdrop" onClick={() => setOpen(false)}>
          <div className="search-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="search-input-row">
              <Search size={17} style={{ color: 'var(--accent)' }} />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="输入关键词：如 π0.7、ReCAP、Isaac Lab、PPO、Sim2Real、Residual RL..."
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="icon-close-btn"
                aria-label="关闭搜索"
              >
                <X size={16} />
              </button>
            </div>
            <div className="search-results">
              {filtered.length === 0 ? (
                <div className="muted" style={{ padding: '28px 16px', textAlign: 'center' }}>
                  未找到匹配内容，换个关键词试试（如 VLA / PPO / MPC / Flow Matching）
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <Link
                    key={`${item.href}-${idx}`}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="search-item"
                  >
                    <div className="search-item-head">
                      <span className="search-type-pill">
                        {item.type === '图解文章' && <BookOpen size={12} />}
                        {item.type === '复现项目' && <Wrench size={12} />}
                        {item.type === '面试八股' && <MessageSquareText size={12} />}
                        {item.type}
                      </span>
                      <strong>{item.title}</strong>
                    </div>
                    <p className="muted" style={{ margin: '4px 0 0', fontSize: 12.5, lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

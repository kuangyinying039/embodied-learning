'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const STORAGE_KEY = 'embodied-study-done-v1';

export function getDoneSet(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

export function toggleDoneId(id: string): boolean {
  const set = getDoneSet();
  let nowDone = false;
  if (set.has(id)) {
    set.delete(id);
    nowDone = false;
  } else {
    set.add(id);
    nowDone = true;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    window.dispatchEvent(new Event('study-progress-change'));
  } catch {}
  return nowDone;
}

export function StudyProgressToggle({
  itemId,
  label = '标记为已掌握',
  doneLabel = '已学完打卡',
}: {
  itemId: string;
  label?: string;
  doneLabel?: string;
}) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const sync = () => setDone(getDoneSet().has(itemId));
    sync();
    window.addEventListener('study-progress-change', sync);
    return () => window.removeEventListener('study-progress-change', sync);
  }, [itemId]);

  return (
    <button
      type="button"
      onClick={() => setDone(toggleDoneId(itemId))}
      className={`progress-btn ${done ? 'progress-btn-done' : ''}`}
    >
      {done ? <CheckCircle2 size={15} /> : <Circle size={15} />}
      <span>{done ? doneLabel : label}</span>
    </button>
  );
}

export function StudyDot({ itemId }: { itemId: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const sync = () => setDone(getDoneSet().has(itemId));
    sync();
    window.addEventListener('study-progress-change', sync);
    return () => window.removeEventListener('study-progress-change', sync);
  }, [itemId]);

  if (!done) return null;
  return <CheckCircle2 size={14} style={{ color: '#4ade80', flexShrink: 0 }} />;
}

import 'katex/dist/katex.min.css';
import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllDocs } from '../lib/docs';
import { projectManuals } from '../lib/projects-data';
import { interviewQuestions } from '../lib/interview-data';
import { SearchButton, type SearchEntry } from '../components/SearchModal';

export const metadata: Metadata = {
  title: '具身智能图解站 · Embodied AI Coding | VLA 与 RL 运控求职全攻略',
  description:
    '对标小林 coding 风格的具身智能图解知识库、复现实验手册与 2026 求职作战台，专为控制+DRL 硕士切入 VLA 与 RL 运动控制打造。',
};

const nav = [
  ['首页', '/'],
  ['图解文档', '/knowledge'],
  ['复现手册', '/projects'],
  ['面试八股', '/interview'],
  ['学习路线', '/routes'],
  ['2026 前沿', '/frontier'],
  ['求职中心', '/jobs'],
  ['资源导航', '/resources'],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const docs = getAllDocs();
  const searchItems: SearchEntry[] = [
    ...docs.map((d) => ({
      type: '图解文章' as const,
      title: d.title,
      desc: d.summary,
      href: `/knowledge/${d.slug}`,
      tags: [d.category, d.track, ...d.tags],
    })),
    ...projectManuals.map((p) => ({
      type: '复现项目' as const,
      title: p.title,
      desc: p.desc,
      href: `/projects/${p.slug}`,
      tags: [p.track, ...p.tags],
    })),
    ...interviewQuestions.map((q) => ({
      type: '面试八股' as const,
      title: q.question,
      desc: q.quick30s,
      href: `/interview#${q.id}`,
      tags: [q.category, q.difficulty, ...q.tracks],
    })),
  ];

  return (
    <html lang="zh-CN">
      <body>
        <header className="site-header">
          <div className="shell-wide header-inner">
            <Link href="/" className="brand-link">
              <span className="brand-dot">具</span>
              <span>具身智能图解站</span>
            </Link>

            <nav className="nav-links">
              {nav.map(([t, h]) => (
                <Link key={h} href={h} className="nav-link">
                  {t}
                </Link>
              ))}
              <SearchButton items={searchItems} />
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer style={{ borderTop: '1px solid var(--line)', marginTop: 64, background: 'var(--bg-soft)' }}>
          <div
            className="shell muted"
            style={{
              padding: '32px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 16,
              fontSize: 13.5,
            }}
          >
            <div>
              <strong style={{ color: 'var(--text-strong)' }}>具身智能图解站 · Embodied AI Coding</strong>
              <div style={{ marginTop: 4 }}>
                图解 VLA (π0~π0.7 / GR00T) · RL 运控 (Isaac Lab / Sim2Sim / WBC) · Residual RL · 2026 求职全攻略
              </div>
            </div>
            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center' }}>
              <Link href="/knowledge/00-control-drl-guide" style={{ color: 'var(--accent)' }}>控制+DRL 选岗指南</Link>
              <Link href="/skills">能力自检</Link>
              <Link href="/resume">简历模板</Link>
              <Link href="/applications">投递看板</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

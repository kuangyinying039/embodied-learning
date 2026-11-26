import Link from 'next/link';
import { ArrowRight, BookOpen, Wrench, MessageSquareText, Compass } from 'lucide-react';
import { getDocGroups } from '../lib/docs';
import { projectManuals } from '../lib/projects-data';
import { interviewQuestions } from '../lib/interview-data';
import { frontier, jobs } from '../lib/data';
import { Section, Tag } from '../components/cards';

export default function Home() {
  const docGroups = getDocGroups();
  const totalDocs = docGroups.reduce((acc, g) => acc + g.items.length, 0);

  return (
    <div style={{ paddingBottom: 40 }}>
      {/* Clean Xiaolin-style Centered Hero */}
      <section style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)', borderBottom: '1px solid var(--line)', padding: '56px 0 48px' }}>
        <div className="shell" style={{ textAlign: 'center', maxWidth: 860 }}>
          <div style={{ marginBottom: 14 }}>
            <Tag tone="blue">2026 求职版 · 控制科学与工程 + DRL 硕士定制</Tag>
          </div>
          <h1 style={{ fontSize: 'clamp(32px, 4.8vw, 48px)', fontWeight: 800, color: 'var(--text-strong)', lineHeight: 1.2, margin: '0 0 16px', letterSpacing: '-0.5px' }}>
            具身智能图解站 · 从图解原理到面试拿 Offer
          </h1>
          <p className="muted" style={{ fontSize: 16.5, lineHeight: 1.8, maxWidth: 680, margin: '0 auto 28px' }}>
            图解 VLA 具身大模型、RL 运动控制、Sim-to-Real 与 Residual RL 后训练，配套可直接敲命令落地的复现手册与 2026 高频面试八股，让具身智能不再晦涩难懂。
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
            <Link href="/knowledge/00-control-drl-guide" className="btn-primary">
              开始阅读：控制+DRL 选岗指南 <ArrowRight size={16} />
            </Link>
            <Link href="/projects" className="btn-secondary">
              <Wrench size={15} /> 5 套复现项目手册
            </Link>
            <Link href="/interview" className="btn-secondary">
              <MessageSquareText size={15} /> {interviewQuestions.length} 道面试八股
            </Link>
          </div>

          <div
            style={{
              display: 'inline-flex',
              gap: 28,
              flexWrap: 'wrap',
              justifyContent: 'center',
              padding: '12px 24px',
              borderRadius: 10,
              background: '#ffffff',
              border: '1px solid var(--line)',
              fontSize: 13.5,
            }}
          >
            <span><strong style={{ color: 'var(--accent)' }}>{totalDocs} 篇</strong> 彩色架构图解长文</span>
            <span><strong style={{ color: 'var(--accent)' }}>{projectManuals.length} 套</strong> 可写简历复现手册</span>
            <span><strong style={{ color: 'var(--accent)' }}>{interviewQuestions.length} 道</strong> 2026 真题 + 手撕代码</span>
            <span><strong style={{ color: 'var(--green)' }}>RL 运控保底 + VLA 冲刺</strong></span>
          </div>
        </div>
      </section>

      <div className="shell">
        {/* 1. Xiaolin-style Must-Read Illustrated Catalog */}
        <Section
          eyebrow="MUST READ · 必看图解系列"
          title="系统化图解目录（按顺序精读）"
          desc="每一篇均配有高清 SVG 架构图、KaTeX 公式推导、最小 PyTorch 代码与高频追问，点击进入三栏文档阅读模式。"
        />

        <div className="grid grid-2">
          {docGroups.map((group) => (
            <div className="xl-section-box" key={group.category}>
              <div
                style={{
                  padding: '12px 18px',
                  background: 'var(--bg-soft)',
                  borderBottom: '1px solid var(--line)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <strong style={{ fontSize: 15, color: 'var(--text-strong)' }}>{group.category}</strong>
                <span className="muted" style={{ fontSize: 12 }}>{group.items.length} 篇</span>
              </div>

              <div>
                {group.items.map((doc) => (
                  <Link key={doc.slug} href={`/knowledge/${doc.slug}`} className="xl-list-row">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--text-strong)' }}>
                        <BookOpen size={14} style={{ verticalAlign: '-2px', marginRight: 6, color: 'var(--accent)' }} />
                        {doc.shortTitle}
                      </div>
                      <div
                        className="muted"
                        style={{
                          fontSize: 12.8,
                          marginTop: 3,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {doc.summary}
                      </div>
                    </div>
                    <Tag tone={doc.track.includes('RL') ? 'purple' : doc.track.includes('VLA') ? 'amber' : 'blue'}>
                      {doc.track}
                    </Tag>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 2. Xiaolin-style Interview Projects List */}
        <Section
          eyebrow="INTERVIEW PROJECTS · 可写进简历的复现项目"
          title="5 套阶梯式复现说明书（含命令、消融表、STAR 简历写法）"
          desc="建议先跑通项目 1（稳住 RL 运控基本盘）与项目 2（LeRobot 模仿学习），再用项目 4（Base + Residual RL）打出控制+DRL 差异化王牌。"
        />

        <div className="xl-section-box">
          {projectManuals.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="xl-list-row" style={{ alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: 15.5, color: 'var(--text-strong)' }}>{p.title}</strong>
                  <Tag tone={p.track.includes('王牌') ? 'green' : p.track.includes('RL') ? 'purple' : 'blue'}>
                    {p.track}
                  </Tag>
                </div>
                <p className="muted" style={{ margin: '5px 0 0', fontSize: 13.5, lineHeight: 1.65 }}>
                  {p.desc}
                </p>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 12.5, color: 'var(--accent)', fontWeight: 600 }}>查看复现步骤 →</div>
                <div className="muted" style={{ fontSize: 12, marginTop: 3 }}>{p.duration}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* 3. Interview + Career Tools Row */}
        <Section
          eyebrow="CAREER & TOOLS · 求职工具与 2026 前沿"
          title="八股刷题、岗位薪资、双版本简历与投递管理"
        />

        <div className="grid grid-4" style={{ marginBottom: 24 }}>
          <Link href="/interview" className="card card-hover">
            <MessageSquareText size={20} style={{ color: 'var(--accent)', marginBottom: 8 }} />
            <h3 style={{ margin: '0 0 6px', fontSize: 16, color: 'var(--text-strong)' }}>面试八股与手撕</h3>
            <p className="muted" style={{ margin: 0, fontSize: 13.2 }}>
              {interviewQuestions.length} 道 2026 高频真题，附 30 秒口述、深挖与 5 个手撕代码。
            </p>
          </Link>
          <Link href="/routes/dual-track-control-drl" className="card card-hover">
            <Compass size={20} style={{ color: 'var(--purple)', marginBottom: 8 }} />
            <h3 style={{ margin: '0 0 6px', fontSize: 16, color: 'var(--text-strong)' }}>12 周双轨日程</h3>
            <p className="muted" style={{ margin: 0, fontSize: 13.2 }}>
              按周拆解图解精读、代码复现与投递节奏，支持阶段打卡。
            </p>
          </Link>
          <Link href="/resume" className="card card-hover">
            <BookOpen size={20} style={{ color: 'var(--green)', marginBottom: 8 }} />
            <h3 style={{ margin: '0 0 6px', fontSize: 16, color: 'var(--text-strong)' }}>双版本简历模板</h3>
            <p className="muted" style={{ margin: 0, fontSize: 13.2 }}>
              V1（RL 运控版）与 V2（VLA+RL 版）STAR 写法与作品集清单。
            </p>
          </Link>
          <Link href="/applications" className="card card-hover">
            <Wrench size={20} style={{ color: 'var(--amber)', marginBottom: 8 }} />
            <h3 style={{ margin: '0 0 6px', fontSize: 16, color: 'var(--text-strong)' }}>本地投递看板</h3>
            <p className="muted" style={{ margin: 0, fontSize: 13.2 }}>
              管理投递进度、记录面经追问并支持 JSON 导出备份。
            </p>
          </Link>
        </div>

        {/* 4. Compact 2026 Frontier & Job Snapshot */}
        <div className="grid grid-2">
          <div className="xl-section-box">
            <div style={{ padding: '12px 18px', background: 'var(--bg-soft)', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 15, color: 'var(--text-strong)' }}>2026 前沿动态精选</strong>
              <Link href="/frontier" style={{ color: 'var(--accent)', fontSize: 13 }}>全部 {frontier.length} 条 →</Link>
            </div>
            {frontier.slice(0, 4).map((f) => (
              <a key={f.id} href={f.url} target="_blank" rel="noopener noreferrer" className="xl-list-row">
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-strong)' }}>{f.title}</div>
                  <div className="muted" style={{ fontSize: 12.5, marginTop: 3 }}>{f.org} · {f.date} · {f.tag}</div>
                </div>
                <Tag tone="blue">{f.type}</Tag>
              </a>
            ))}
          </div>

          <div className="xl-section-box">
            <div style={{ padding: '12px 18px', background: 'var(--bg-soft)', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 15, color: 'var(--text-strong)' }}>核心目标岗位薪资速览</strong>
              <Link href="/jobs" style={{ color: 'var(--accent)', fontSize: 13 }}>完整岗位与公司图谱 →</Link>
            </div>
            {jobs.slice(0, 4).map((j) => (
              <div key={j.id} className="xl-list-row">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-strong)' }}>{j.title}</div>
                  <div className="muted" style={{ fontSize: 12.5, marginTop: 3 }}>{j.fitScore} · {j.city}</div>
                </div>
                <span style={{ color: 'var(--green)', fontSize: 12.5, fontWeight: 600, flexShrink: 0 }}>{j.salary}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

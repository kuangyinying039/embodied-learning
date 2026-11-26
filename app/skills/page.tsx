'use client';

import React, { useEffect, useState } from 'react';
import { Section, Tag } from '../../components/cards';
import { StudyProgressToggle, getDoneSet } from '../../components/StudyProgressToggle';

const skillItems = [
  { id: 'sk-1', track: 'RL 运控', name: '浮动基动力学、四元数与阻抗/导纳控制', proof: '能白板写出浮动基欠驱动方程、四元数误差与 DLS IK' },
  { id: 'sk-2', track: 'RL 运控', name: 'PPO / GAE / SAC / TD3 数学推导与手撕', proof: '独立手写无 Bug 的 GAE + PPO-Clip（含截断与优势归一化）' },
  { id: 'sk-3', track: 'RL 运控', name: 'Isaac Lab 4096 并行训练与 Reward / 课程学习', proof: '在 Isaac Lab 训出 Unitree Go2 / G1 抗推搡行走策略' },
  { id: 'sk-4', track: 'RL 运控', name: 'Sim-to-Real / Sim-to-Sim 跨引擎排障', proof: '完成 Isaac Lab → MuJoCo 零样本迁移 + 20ms 延迟压测' },
  { id: 'sk-5', track: 'RL 运控', name: 'MPC 实时求解（qpOASES / OSQP）与兜底机制', proof: '讲清 SRBD 凸化、Warm Start、Slack 软约束与失败 Fallback' },
  { id: 'sk-6', track: 'VLA 大模型', name: '模仿学习：BC 复合误差、ACT 与 Diffusion Policy', proof: '在 LeRobot 完成 ACT vs DP 消融报告与 OOD 失败归因' },
  { id: 'sk-7', track: 'VLA 大模型', name: 'Flow Matching 与 π0 ~ π0.7 架构演进', proof: '手写 Conditional Flow Matching 训练与 10 步欧拉采样，讲清 ReCAP 与 MEM' },
  { id: 'sk-8', track: 'VLA 大模型', name: 'OpenPI / GR00T N1.x 单卡 LoRA 微调与评测', proof: '完成 LIBERO-Plus / LIBERO-Para 多轴鲁棒性与推理延迟 Profiling' },
  { id: 'sk-9', track: 'VLA + RL 交叉', name: '冻结 Base 策略 + 有界 Residual RL 后训练', proof: '在轴孔装配等接触任务上将 Base 成功率从 ~50% 提升至 90%+' },
  { id: 'sk-10', track: '工程部署', name: 'ROS 2 QoS、C++ 实时控制循环与真机安全看门狗', proof: '实现无锁/双缓冲异步推理、关节软限位、单步限幅与超时急停' },
  { id: 'sk-11', track: '工程部署', name: 'LeRobot Parquet+MP4 数据清洗与大模型显存估算', proof: '会做静止帧裁剪、分位数归一化、3B 模型 bf16+AdamW 显存速算' },
  { id: 'sk-12', track: '真机加分', name: '低成本 SO-101 真机组装、标定、采数与闭环部署', proof: '输出 20 次连续真机测试一镜到底视频与物理排障实录' },
];

export default function SkillsPage() {
  const [doneCount, setDoneCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      const done = getDoneSet();
      setDoneCount(skillItems.filter((s) => done.has(`skill:${s.id}`)).length);
    };
    sync();
    window.addEventListener('study-progress-change', sync);
    return () => window.removeEventListener('study-progress-change', sync);
  }, []);

  const pct = Math.round((doneCount / skillItems.length) * 100);

  return (
    <div className="shell" style={{ paddingBottom: 56 }}>
      <Section
        eyebrow="SKILL SELF-CHECK · 岗位能力自检矩阵"
        title="控制+DRL 硕士具身求职 12 项核心能力打卡"
        desc="不要只看“学过没有”，严格按右侧“验收标准”自查：完成 8/12 项即可自信投递头部具身公司实习与校招。"
      />

      <div className="card-soft" style={{ marginBottom: 20 }}>
        <strong style={{ color: 'var(--text-strong)' }}>当前能力就绪度：{doneCount} / {skillItems.length} 项（{pct}%）</strong>
        <div style={{ height: 8, background: '#e2e8f0', borderRadius: 999, marginTop: 10, overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      <div className="xl-section-box">
        {skillItems.map((sk) => (
          <div key={sk.id} className="xl-list-row" style={{ flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                <Tag tone={sk.track.includes('RL') ? 'purple' : sk.track.includes('VLA') ? 'amber' : 'green'}>{sk.track}</Tag>
                <strong style={{ fontSize: 15, color: 'var(--text-strong)' }}>{sk.name}</strong>
              </div>
              <div className="muted" style={{ fontSize: 13.5 }}>验收标准：{sk.proof}</div>
            </div>
            <StudyProgressToggle itemId={`skill:${sk.id}`} label="未达标" doneLabel="已达标" />
          </div>
        ))}
      </div>
    </div>
  );
}

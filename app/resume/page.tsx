import Link from 'next/link';
import { Section, Tag } from '../../components/cards';

export default function ResumePage() {
  return (
    <div className="shell" style={{ paddingBottom: 60 }}>
      <Section
        eyebrow="RESUME PLAYBOOK · 简历与作品集包装"
        title="控制科学与工程 + DRL 硕士的双版本简历包装模板"
        desc="千万不要一份简历海投所有岗位！按投递方向准备 V1（RL 运控/WBC 版）和 V2（VLA + Residual RL 算法版），顶部显眼位置放上你的 GitHub 与个人图解网站链接。"
      />

      <div className="grid grid-2" style={{ marginBottom: 22 }}>
        <div className="card">
          <Tag tone="purple">版本 V1：投递 RL 运控 / WBC / 人形行走岗</Tag>
          <h3 style={{ margin: '10px 0 8px', color: 'var(--text-strong)' }}>突出：动力学 + PPO/MPC + Isaac Lab → MuJoCo Sim2Sim</h3>
          <ul className="muted" style={{ lineHeight: 1.9, fontSize: 14, paddingLeft: 18 }}>
            <li><strong style={{ color: 'var(--text-strong)' }}>专业技能置顶</strong>：Python/C++、PyTorch、NVIDIA Isaac Lab、MuJoCo、ROS 2、Pinocchio、OSQP/qpOASES、PPO/SAC/MPC/阻抗控制。</li>
            <li><strong style={{ color: 'var(--text-strong)' }}>项目 1（你的硕士主课题）</strong>：强调控制稳定性、收敛速度、抗扰动实验指标或论文成果。</li>
            <li><strong style={{ color: 'var(--text-strong)' }}>项目 2（核心加分）</strong>：Unitree G1/Go2 非对称 PPO 复杂地形行走 + MuJoCo 零样本 Sim2Sim 跨引擎部署与 20ms 延迟/100N 推力压测。</li>
            <li><strong style={{ color: 'var(--text-strong)' }}>项目 3（扩展视野）</strong>：冻结 Base 策略 + 有界 Residual RL 接触力柔顺装配，展示从纯行走迈向全身移动操作的潜力。</li>
          </ul>
        </div>

        <div className="card">
          <Tag tone="amber">版本 V2：投递 VLA / 具身大模型 / 真机 RL 后训练岗</Tag>
          <h3 style={{ margin: '10px 0 8px', color: 'var(--text-strong)' }}>突出：OpenPI/GR00T + LeRobot + Residual RL 差异化壁垒</h3>
          <ul className="muted" style={{ lineHeight: 1.9, fontSize: 14, paddingLeft: 18 }}>
            <li><strong style={{ color: 'var(--text-strong)' }}>专业技能置顶</strong>：PyTorch、OpenPI (π0/π0.5)、NVIDIA GR00T、LeRobot、Flow Matching、Diffusion Policy、ACT、PPO/SAC/Offline RL、ROS 2。</li>
            <li><strong style={{ color: 'var(--text-strong)' }}>项目 1（差异化王牌）</strong>：Base Diffusion/VLA + 有界 Residual RL（SAC+LayerNorm+接触力反馈），在轴孔装配上把成功率由 52% 提至 92%、峰值接触力降 35%。</li>
            <li><strong style={{ color: 'var(--text-strong)' }}>项目 2（大模型工程）</strong>：OpenPI / GR00T 单卡 LoRA 微调 + LIBERO-Plus/Para 多轴鲁棒性评测 + Flow Matching 步数与延迟优化（延迟降 34%）。</li>
            <li><strong style={{ color: 'var(--text-strong)' }}>项目 3（真机闭环）</strong>：LeRobot ACT vs DP 消融报告，或 SO-101 千元级真机采数与 85% 连续闭环部署。</li>
          </ul>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 22 }}>
        <h3 style={{ margin: '0 0 12px', color: 'var(--text-strong)' }}>量化 STAR 写法黄金公式（每条项目 3 行封顶，拒绝流水账）</h3>
        <div
          style={{
            padding: '14px 16px',
            borderRadius: 10,
            background: 'var(--accent-soft)',
            border: '1px solid var(--accent-border)',
            fontSize: 14.5,
            lineHeight: 1.8,
            color: '#1e293b',
          }}
        >
          <strong>【痛点场景】</strong>针对 XX 任务中的【分布偏移 / Sim2Real 延迟震荡 / OOD 掉点】问题，
          <strong>【核心方法】</strong>基于【Isaac Lab / OpenPI / LeRobot】设计了【非对称 PPO / LoRA+指令改写 / 有界 Residual RL】方案，
          <strong>【量化结果 + 深度诊断】</strong>在 3 随机种子统一评测下将【成功率/存活率】由 X% 提升至 Y%（延迟降低 Z%），并定位了主要失败归因。
        </div>
      </div>

      <div className="card">
        <h3 style={{ margin: '0 0 12px', color: 'var(--text-strong)' }}>让面试官主动给你发面试的“个人作品集 4 件套”</h3>
        <div className="grid grid-4">
          {[
            ['1. 个人图解网站', '把本站部署到 Vercel/自定义域名，放在简历顶部，证明系统梳理与表达能力'],
            ['2. 置顶 GitHub 仓库', '每个项目配架构图 + 消融表格 + 一键复现命令 + 30 秒对比 GIF'],
            ['3. 演示视频集锦', '把仿真抗推搡、Residual RL 纠偏、SO-101 真机一镜到底剪成 90 秒短片'],
            ['4. 面试 PPT（3–5页）', '准备一份结构化项目答辩 PPT，在线面试共享屏幕讲解成功率翻倍'],
          ].map(([t, d]) => (
            <div key={t} className="card-soft" style={{ padding: 14 }}>
              <strong style={{ color: 'var(--accent)', fontSize: 14.5 }}>{t}</strong>
              <p className="muted" style={{ fontSize: 13, margin: '6px 0 0', lineHeight: 1.65 }}>{d}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18 }}>
          <Link href="/projects" className="btn-primary">去复现手册复制对应项目的 STAR 话术 →</Link>
        </div>
      </div>
    </div>
  );
}

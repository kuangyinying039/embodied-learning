'use client';

import React from 'react';

function DiagramFrame({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="diagram-frame">
      <div className="diagram-header">
        <span className="diagram-badge">图解</span>
        <div>
          <div className="diagram-title">{title}</div>
          <div className="diagram-subtitle">{subtitle}</div>
        </div>
      </div>
      <div className="diagram-canvas">{children}</div>
    </figure>
  );
}

export function DiagramBlock({ name }: { name: string }) {
  switch (name.trim()) {
    case 'control-drl-bridge':
      return (
        <DiagramFrame
          title="控制科学与工程 + DRL 硕士切入具身智能的能力迁移图"
          subtitle="用本专业壁垒拿下 RL 运控保底，用 VLA + RL 后训练实现高薪差异化冲刺"
        >
          <svg viewBox="0 0 860 350" className="w-full h-auto" role="img" aria-label="控制+DRL能力迁移图">
            <defs>
              <marker id="arr-blue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb" />
              </marker>
              <marker id="arr-purple" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#7c3aed" />
              </marker>
              <marker id="arr-amber" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#d97706" />
              </marker>
            </defs>

            <rect x="20" y="26" width="215" height="296" rx="12" fill="#f8fafc" stroke="#93c5fd" strokeWidth="1.5" />
            <text x="127" y="54" textAnchor="middle" fill="#1d4ed8" fontSize="14" fontWeight="700">你的原生核心壁垒</text>
            <text x="127" y="74" textAnchor="middle" fill="#64748b" fontSize="11">控制科学与工程 + DRL 硕士</text>

            <rect x="34" y="94" width="187" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1" />
            <text x="127" y="116" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">经典/现代控制与动力学</text>
            <text x="127" y="135" textAnchor="middle" fill="#64748b" fontSize="10.5">PID/LQR/MPC · 阻抗 · 稳定性</text>

            <rect x="34" y="162" width="187" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1" />
            <text x="127" y="184" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">深度强化学习（DRL）</text>
            <text x="127" y="203" textAnchor="middle" fill="#64748b" fontSize="10.5">PPO/SAC/TD3 · GAE · Reward</text>

            <rect x="34" y="230" width="187" height="72" rx="8" fill="#fffbeb" stroke="#fcd34d" strokeDasharray="4 3" />
            <text x="127" y="253" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="700">待补齐 3 块拼图（8–12周）</text>
            <text x="127" y="272" textAnchor="middle" fill="#475569" fontSize="10.5">Isaac Lab / MuJoCo / ROS 2</text>
            <text x="127" y="289" textAnchor="middle" fill="#475569" fontSize="10.5">LeRobot / OpenPI / 真机排障</text>

            <path d="M235 122 C 285 122, 290 76, 340 76" fill="none" stroke="#7c3aed" strokeWidth="2" markerEnd="url(#arr-purple)" />
            <path d="M235 190 C 285 190, 290 176, 340 176" fill="none" stroke="#2563eb" strokeWidth="2.4" markerEnd="url(#arr-blue)" />
            <path d="M235 266 C 285 266, 290 274, 340 274" fill="none" stroke="#d97706" strokeWidth="2" markerEnd="url(#arr-amber)" />

            <rect x="345" y="24" width="495" height="94" rx="12" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.5" />
            <text x="365" y="50" fill="#5b21b6" fontSize="14" fontWeight="700">路线 A：RL 运动控制 / 全身控制（WBC）</text>
            <rect x="705" y="34" width="120" height="22" rx="6" fill="#ede9fe" />
            <text x="765" y="49" textAnchor="middle" fill="#6d28d9" fontSize="10.5" fontWeight="700">最稳保底 · 匹配98%</text>
            <text x="365" y="75" fill="#1e293b" fontSize="11.5">核心项目：Isaac Lab Unitree G1/Go2 + MuJoCo Sim2Sim + 抗推搡压测</text>
            <text x="365" y="98" fill="#64748b" fontSize="11">目标厂：宇树 / 逐际 / 松延 / 众擎 / 优必选 / 小鹏 IRON · 校招 40–65W</text>

            <rect x="345" y="130" width="495" height="94" rx="12" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.8" />
            <text x="365" y="156" fill="#1d4ed8" fontSize="14" fontWeight="700">路线 C：VLA + RL 后训练 / 真机 RL（交叉黄金位）</text>
            <rect x="705" y="140" width="120" height="22" rx="6" fill="#dbeafe" />
            <text x="765" y="155" textAnchor="middle" fill="#1d4ed8" fontSize="10.5" fontWeight="700">降维打击 · 极稀缺</text>
            <text x="365" y="181" fill="#1e293b" fontSize="11.5">核心项目：冻结 DP/VLA + 有界 Residual RL（接触力反馈）+ π*0.6 ReCAP 复现</text>
            <text x="365" y="204" fill="#64748b" fontSize="11">目标厂：智元 / 星海图 / 千寻 / 自变量 / 蚂蚁灵波 / 大厂具身 · 校招 55–85W</text>

            <rect x="345" y="236" width="495" height="90" rx="12" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.5" />
            <text x="365" y="262" fill="#b45309" fontSize="14" fontWeight="700">路线 B：VLA 具身大模型与世界模型算法</text>
            <rect x="705" y="246" width="120" height="22" rx="6" fill="#fef3c7" />
            <text x="765" y="261" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="700">高薪天花板 · 需补VLM</text>
            <text x="365" y="287" fill="#1e293b" fontSize="11.5">核心项目：LeRobot (ACT/DP) + OpenPI/GR00T LoRA 微调 + LIBERO-Plus/Para 评测</text>
            <text x="365" y="309" fill="#64748b" fontSize="11">目标厂：银河通用 / 智元 / 字节 / 华为 / 小米 / 宇树 AI 组 · 校招 50–80W+</text>
          </svg>
        </DiagramFrame>
      );

    case 'embodied-4layer':
      return (
        <DiagramFrame
          title="2026 具身智能四层分层系统架构（频率、接口与安全闭环）"
          subtitle="慢规划 VLM + 中频 VLA/WAM + 高频小脑运控 + 硬件伺服安全兜底"
        >
          <svg viewBox="0 0 860 398" className="w-full h-auto" role="img" aria-label="2026具身智能四层分层架构">
            <defs>
              <marker id="arr-down" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto">
                <path d="M1,0 L4,7 L7,0 Z" fill="#2563eb" />
              </marker>
            </defs>

            <rect x="26" y="18" width="624" height="72" rx="10" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.5" />
            <text x="46" y="43" fill="#5b21b6" fontSize="13.5" fontWeight="700">L3 认知与慢规划层（System 2 · 0.5 – 2 Hz）</text>
            <text x="46" y="64" fill="#1e293b" fontSize="11.5">VLM 骨干（Gemma3 / Qwen-VL / UnifoLM-ER）+ 长程记忆（MEM）+ 轻量世界模型</text>
            <text x="46" y="80" fill="#64748b" fontSize="10.5">输出：原子子任务语言指令 Sub-task Prompt / 视觉子目标图像 Subgoal / 失败重试决策</text>

            <rect x="26" y="112" width="624" height="78" rx="10" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.8" />
            <text x="46" y="137" fill="#1d4ed8" fontSize="13.5" fontWeight="700">L2 具身策略与世界动作层（System 1 · 10 – 50 Hz）</text>
            <text x="46" y="158" fill="#1e293b" fontSize="11.5">VLA / WAM（π0~π0.7 / GR00T N1.7 / GO-3 / Fast-WAM / ACT / Diffusion Policy）+ Residual RL</text>
            <text x="46" y="176" fill="#64748b" fontSize="10.5">输出：未来 H 步连续动作块 Action Chunk（末端 6D 位姿增量或关节轨迹），经 RTC 异步衔接</text>

            <rect x="26" y="212" width="624" height="74" rx="10" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.5" />
            <text x="46" y="237" fill="#047857" fontSize="13.5" fontWeight="700">L1 小脑运动控制层（Locomotion &amp; WBC · 50 – 500 Hz）</text>
            <text x="46" y="258" fill="#1e293b" fontSize="11.5">足式/人形 RL-WBC 策略 · MPC + QP-WBC · 阻尼最小二乘 IK · 阻抗/导纳柔顺力控</text>
            <text x="46" y="274" fill="#64748b" fontSize="10.5">职责：屏蔽上层推理抖动、协调全身接触力与质心平衡、柔顺吸收碰撞冲击</text>

            <rect x="26" y="308" width="624" height="70" rx="10" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.5" />
            <text x="46" y="333" fill="#be123c" fontSize="13.5" fontWeight="700">L0 硬件伺服与物理安全熔断层（500 – 2000 Hz）</text>
            <text x="46" y="354" fill="#1e293b" fontSize="11.5">关节 PD 环 τ = Kp(qd-q) + Kd(q̇d-q̇) · 电机 FOC 电流环 · 软硬限位 · Watchdog · 急停 E-Stop</text>
            <text x="46" y="370" fill="#64748b" fontSize="10.5">铁律：绝不依赖神经网络保证安全，任何 NaN/越界/通信超时在 L0 直接截断并阻尼停机</text>

            <line x1="250" y1="90" x2="250" y2="110" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arr-down)" />
            <line x1="250" y1="190" x2="250" y2="210" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arr-down)" />
            <line x1="250" y1="286" x2="250" y2="306" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arr-down)" />

            <rect x="684" y="18" width="152" height="360" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="760" y="46" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="700">多模态闭环反馈</text>
            <text x="760" y="86" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="600">第三视角 / 头部 RGB</text>
            <text x="760" y="104" textAnchor="middle" fill="#64748b" fontSize="10">（语义与全局定位）</text>

            <line x1="704" y1="124" x2="816" y2="124" stroke="#e2e8f0" />
            <text x="760" y="152" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="600">腕部 RGB-D + 触觉</text>
            <text x="760" y="170" textAnchor="middle" fill="#64748b" fontSize="10">（精细对准防遮挡）</text>

            <line x1="704" y1="190" x2="816" y2="190" stroke="#e2e8f0" />
            <text x="760" y="220" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="600">IMU + 关节编码器</text>
            <text x="760" y="238" textAnchor="middle" fill="#64748b" fontSize="10">（200–1000Hz 本体状态）</text>

            <line x1="704" y1="260" x2="816" y2="260" stroke="#e2e8f0" />
            <text x="760" y="290" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="700">数据闭环回流</text>
            <text x="760" y="308" textAnchor="middle" fill="#64748b" fontSize="10">成功/失败/人工纠偏</text>
            <text x="760" y="324" textAnchor="middle" fill="#64748b" fontSize="10">→ ReCAP / Offline RL</text>
            <text x="760" y="340" textAnchor="middle" fill="#64748b" fontSize="10">（Physical RSI 自进化）</text>

            <line x1="684" y1="343" x2="652" y2="343" stroke="#10b981" strokeWidth="1.6" />
            <line x1="684" y1="248" x2="652" y2="248" stroke="#10b981" strokeWidth="1.6" />
            <line x1="684" y1="150" x2="652" y2="150" stroke="#10b981" strokeWidth="1.6" />
            <line x1="684" y1="54" x2="652" y2="54" stroke="#10b981" strokeWidth="1.6" />
          </svg>
        </DiagramFrame>
      );

    case 'rl-sim2real-loop':
      return (
        <DiagramFrame
          title="现代足式/人形 RL 运动控制全链路（非对称特权信息 → Sim2Sim / 真机）"
          subtitle="Actor 只看真机可得本体历史，Critic 利用仿真特权信息输出低方差优势梯度"
        >
          <svg viewBox="0 0 860 306" className="w-full h-auto" role="img" aria-label="RL运控非对称训练与部署闭环">
            <defs>
              <marker id="arr-rl" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb" />
              </marker>
            </defs>

            <rect x="18" y="28" width="210" height="244" rx="12" fill="#f8fafc" stroke="#93c5fd" strokeWidth="1.5" />
            <text x="123" y="54" textAnchor="middle" fill="#1d4ed8" fontSize="13.5" fontWeight="700">Isaac Lab 并行仿真</text>
            <text x="123" y="73" textAnchor="middle" fill="#64748b" fontSize="10.5">4096 GPU 环境 · 200Hz 物理</text>
            <rect x="32" y="90" width="182" height="46" rx="7" fill="#ffffff" stroke="#e2e8f0" />
            <text x="123" y="110" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="600">地形课程 Curriculum</text>
            <text x="123" y="126" textAnchor="middle" fill="#64748b" fontSize="10">平地 → 斜坡 → 台阶 → 崎岖</text>
            <rect x="32" y="146" width="182" height="50" rx="7" fill="#ffffff" stroke="#e2e8f0" />
            <text x="123" y="166" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="600">物理域随机化 + 延迟队列</text>
            <text x="123" y="183" textAnchor="middle" fill="#64748b" fontSize="10">质量/摩擦/KpKd/推搡/0-40ms</text>
            <rect x="32" y="206" width="182" height="50" rx="7" fill="#fffbeb" stroke="#fde68a" />
            <text x="123" y="226" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="700">4 类 Reward 工程</text>
            <text x="123" y="243" textAnchor="middle" fill="#64748b" fontSize="10">高斯追踪+步态+平滑正则+安全</text>

            <rect x="275" y="20" width="295" height="122" rx="12" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.8" />
            <text x="422" y="45" textAnchor="middle" fill="#1d4ed8" fontSize="13" fontWeight="700">Actor 策略网络（部署到真机）</text>
            <text x="422" y="66" textAnchor="middle" fill="#0f172a" fontSize="11">仅输入真机观测历史 o(t-k:t)</text>
            <text x="422" y="84" textAnchor="middle" fill="#64748b" fontSize="10.5">IMU角速度 + 重力投影 + 指令 + q, q̇ + 上帧动作</text>
            <text x="422" y="106" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">输出 50Hz 目标关节残差 a_t → 200Hz PD 环</text>
            <text x="422" y="126" textAnchor="middle" fill="#64748b" fontSize="10">q_des = q_default + scale · clip(a_t)</text>

            <rect x="275" y="162" width="295" height="118" rx="12" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="5 3" />
            <text x="422" y="188" textAnchor="middle" fill="#6d28d9" fontSize="13" fontWeight="700">Critic 价值网络（仅训练使用，部署丢弃）</text>
            <text x="422" y="210" textAnchor="middle" fill="#0f172a" fontSize="11">输入真机观测 + 仿真特权信息 e_t</text>
            <text x="422" y="228" textAnchor="middle" fill="#64748b" fontSize="10.5">真实线速度 + 高程图 + 足端接触力 + 精确摩擦</text>
            <text x="422" y="252" textAnchor="middle" fill="#5b21b6" fontSize="11" fontWeight="700">精确计算 GAE 优势 Â_t → PPO-Clip 稳定更新</text>

            <rect x="620" y="28" width="222" height="244" rx="12" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.6" />
            <text x="731" y="54" textAnchor="middle" fill="#047857" fontSize="13.5" fontWeight="700">跨引擎验证与真机部署</text>
            <rect x="634" y="74" width="194" height="54" rx="8" fill="#ffffff" stroke="#a7f3d0" />
            <text x="731" y="96" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="600">导出纯 Actor ONNX/JIT</text>
            <text x="731" y="114" textAnchor="middle" fill="#64748b" fontSize="10">单次前向 &lt; 0.5ms (CPU 可跑)</text>
            <rect x="634" y="140" width="194" height="54" rx="8" fill="#ffffff" stroke="#a7f3d0" />
            <text x="731" y="162" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="600">MuJoCo 零样本 Sim2Sim</text>
            <text x="731" y="180" textAnchor="middle" fill="#64748b" fontSize="10">核对关节序/四元数/PD/延迟</text>
            <rect x="634" y="206" width="194" height="50" rx="8" fill="#fff1f2" stroke="#fda4af" />
            <text x="731" y="227" textAnchor="middle" fill="#be123c" fontSize="11" fontWeight="700">真机 C++ SDK + 安全兜底</text>
            <text x="731" y="244" textAnchor="middle" fill="#64748b" fontSize="10">力矩裁剪 · 倾角保护 · 急停</text>

            <line x1="228" y1="88" x2="273" y2="88" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arr-rl)" />
            <line x1="228" y1="214" x2="273" y2="214" stroke="#7c3aed" strokeWidth="2" markerEnd="url(#arr-rl)" />
            <line x1="422" y1="162" x2="422" y2="144" stroke="#7c3aed" strokeWidth="1.8" markerEnd="url(#arr-rl)" />
            <line x1="570" y1="84" x2="618" y2="100" stroke="#059669" strokeWidth="2.2" markerEnd="url(#arr-rl)" />
          </svg>
        </DiagramFrame>
      );

    case 'sim2real-gap':
      return (
        <DiagramFrame
          title="Sim-to-Real 鸿沟五大根源与闭环排障对策"
          subtitle="不要只背“加域随机化”，按执行器、延迟、传感器、接触、工程契约五层拆解"
        >
          <svg viewBox="0 0 860 250" className="w-full h-auto" role="img" aria-label="Sim2Real鸿沟五层排障图">
            {[
              { x: 14, color: '#be123c', border: '#fda4af', bg: '#fff1f2', title: '1. 执行器失配', desc1: '摩擦/背隙/反电动势', desc2: '力矩-转速饱和', fix: '系统辨识 + ActuatorNet' },
              { x: 184, color: '#b45309', border: '#fcd34d', bg: '#fffbeb', title: '2. 通信推理延迟', desc1: '15–40ms 纯滞后', desc2: '侵蚀相位裕度震荡', fix: '动作延迟队列 + 滤波' },
              { x: 354, color: '#6d28d9', border: '#c4b5fd', bg: '#f5f3ff', title: '3. 传感器噪声', desc1: 'IMU 零偏与振动', desc2: '速度差分毛刺', fix: '观测加噪 + 历史窗口' },
              { x: 524, color: '#1d4ed8', border: '#93c5fd', bg: '#eff6ff', title: '4. 接触与刚体', desc1: 'URDF 质心惯量偏差', desc2: '摩擦/碰撞恢复差异', fix: '适度域随机化 + 课程' },
              { x: 694, color: '#047857', border: '#6ee7b7', bg: '#ecfdf5', title: '5. 工程契约 Bug', desc1: '关节序 / wxyz 写反', desc2: '双重 PD / scale 错', fix: '先测纯 PD 站立 5 秒!' },
            ].map((item) => (
              <g key={item.title}>
                <rect x={item.x} y="20" width="154" height="210" rx="10" fill={item.bg} stroke={item.border} strokeWidth="1.5" />
                <text x={item.x + 77} y="50" textAnchor="middle" fill={item.color} fontSize="13" fontWeight="700">{item.title}</text>
                <line x1={item.x + 14} y1="64" x2={item.x + 140} y2="64" stroke={item.border} />
                <text x={item.x + 77} y="92" textAnchor="middle" fill="#1e293b" fontSize="11">{item.desc1}</text>
                <text x={item.x + 77} y="114" textAnchor="middle" fill="#475569" fontSize="11">{item.desc2}</text>
                <rect x={item.x + 10} y="152" width="134" height="62" rx="8" fill="#ffffff" stroke={item.border} />
                <text x={item.x + 77} y="174" textAnchor="middle" fill="#64748b" fontSize="10">核心对策</text>
                <text x={item.x + 77} y="196" textAnchor="middle" fill={item.color} fontSize="10.8" fontWeight="700">{item.fix}</text>
              </g>
            ))}
          </svg>
        </DiagramFrame>
      );

    case 'il-bc-act-dp':
      return (
        <DiagramFrame
          title="模仿学习三代演进：纯 BC → ACT → Diffusion Policy"
          subtitle="如何一步步解决复合误差 O(εT²) 与多峰动作分布平均化难题"
        >
          <svg viewBox="0 0 860 264" className="w-full h-auto" role="img" aria-label="模仿学习演进对比图">
            <defs>
              <marker id="arr-il" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb" />
              </marker>
            </defs>

            <rect x="18" y="20" width="248" height="222" rx="12" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.5" />
            <text x="142" y="48" textAnchor="middle" fill="#be123c" fontSize="14" fontWeight="700">1. 单步 Behavior Cloning</text>
            <text x="142" y="72" textAnchor="middle" fill="#475569" fontSize="11.5">min || π(s_t) - a_t ||²</text>
            <text x="34" y="106" fill="#1e293b" fontSize="11.5">✗ 单步误差 ε 累积 → O(εT²) 崩盘</text>
            <text x="34" y="132" fill="#1e293b" fontSize="11.5">✗ 左绕/右绕取均值 → 直接撞障碍</text>
            <text x="34" y="158" fill="#1e293b" fontSize="11.5">✗ 人类遥操作停顿导致发呆死锁</text>
            <rect x="34" y="184" width="216" height="42" rx="8" fill="#ffffff" stroke="#fecdd3" />
            <text x="142" y="209" textAnchor="middle" fill="#be123c" fontSize="11" fontWeight="600">仅适合极短视界、单峰简单任务</text>

            <line x1="266" y1="131" x2="298" y2="131" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#arr-il)" />

            <rect x="304" y="20" width="252" height="222" rx="12" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.6" />
            <text x="430" y="48" textAnchor="middle" fill="#1d4ed8" fontSize="14" fontWeight="700">2. ACT (CVAE + Chunking)</text>
            <text x="430" y="72" textAnchor="middle" fill="#475569" fontSize="11.5">一次预测未来 k=50~100 步</text>
            <text x="320" y="106" fill="#1e293b" fontSize="11.5">✓ 视界缩短为 T/k，强压复合误差</text>
            <text x="320" y="132" fill="#1e293b" fontSize="11.5">✓ 训练用 CVAE 吸收示教风格差异</text>
            <text x="320" y="158" fill="#1e293b" fontSize="11.5">✓ 推理单次前向 &lt;10ms (50Hz+)</text>
            <rect x="320" y="184" width="220" height="42" rx="8" fill="#ffffff" stroke="#bfdbfe" />
            <text x="430" y="209" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="600">坑：多峰任务开时间集成可能平均化</text>

            <line x1="556" y1="131" x2="588" y2="131" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#arr-il)" />

            <rect x="594" y="20" width="248" height="222" rx="12" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.6" />
            <text x="718" y="48" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700">3. Diffusion Policy</text>
            <text x="718" y="72" textAnchor="middle" fill="#475569" fontSize="11.5">条件去噪生成 p(A_t | O_t)</text>
            <text x="610" y="106" fill="#1e293b" fontSize="11.5">✓ 原生表达多峰分布，绝不平均撞墙</text>
            <text x="610" y="132" fill="#1e293b" fontSize="11.5">✓ (T_o, T_p, T_a)=(2,16,8) 黄金配比</text>
            <text x="610" y="158" fill="#1e293b" fontSize="11.5">✓ DDIM 10–16 步加速至 ~25ms</text>
            <rect x="610" y="184" width="216" height="42" rx="8" fill="#ffffff" stroke="#a7f3d0" />
            <text x="718" y="209" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="600">直接演进为 π0 Flow Matching 动作头</text>
          </svg>
        </DiagramFrame>
      );

    case 'vla-pi0-arch':
      return (
        <DiagramFrame
          title="π0 / π0.5 / π0.7 双专家 VLA 架构与前缀 KV Cache 复用机制"
          subtitle="VLM 前缀只算 1 次，10 步 Flow Matching 欧拉去噪仅在轻量 Action Expert 中高速执行"
        >
          <svg viewBox="0 0 860 346" className="w-full h-auto" role="img" aria-label="π0双专家VLA与Flow Matching架构图">
            <defs>
              <marker id="arr-vla" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb" />
              </marker>
            </defs>

            <rect x="24" y="270" width="160" height="58" rx="9" fill="#eff6ff" stroke="#93c5fd" />
            <text x="104" y="294" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700">多视角实时图像</text>
            <text x="104" y="313" textAnchor="middle" fill="#64748b" fontSize="10">头部+腕部 (+π0.7 MEM记忆)</text>

            <rect x="200" y="270" width="180" height="58" rx="9" fill="#f5f3ff" stroke="#c4b5fd" />
            <text x="290" y="294" textAnchor="middle" fill="#6d28d9" fontSize="12" fontWeight="700">语言指令 &amp; 上下文</text>
            <text x="290" y="313" textAnchor="middle" fill="#64748b" fontSize="10">子任务 / 优势标签 / 视觉子目标</text>

            <rect x="440" y="270" width="150" height="58" rx="9" fill="#ecfdf5" stroke="#6ee7b7" />
            <text x="515" y="294" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700">本体状态 q_t</text>
            <text x="515" y="313" textAnchor="middle" fill="#64748b" fontSize="10">关节角/夹爪 (+力触觉)</text>

            <rect x="610" y="270" width="224" height="58" rx="9" fill="#fffbeb" stroke="#fcd34d" />
            <text x="722" y="294" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="700">带噪动作块 A^τ (τ ∈ [0,1])</text>
            <text x="722" y="313" textAnchor="middle" fill="#64748b" fontSize="10">A^τ = τ·A_gt + (1-τ)·ε（直线插值）</text>

            <rect x="24" y="100" width="356" height="132" rx="12" fill="#f8fafc" stroke="#818cf8" strokeWidth="1.6" />
            <text x="202" y="128" textAnchor="middle" fill="#4338ca" fontSize="14" fontWeight="700">VLM Backbone 专家（3B – 4B）</text>
            <text x="202" y="150" textAnchor="middle" fill="#1e293b" fontSize="11.5">PaliGemma 3B / Gemma3 4B（保留互联网常识）</text>
            <rect x="44" y="166" width="316" height="50" rx="8" fill="#ffffff" stroke="#c7d2fe" />
            <text x="202" y="187" textAnchor="middle" fill="#1d4ed8" fontSize="11.5" fontWeight="700">Prefix 前向仅计算 1 次 → 缓存 KV Cache</text>
            <text x="202" y="205" textAnchor="middle" fill="#64748b" fontSize="10.2">视觉/语言前缀双向可见，完全屏蔽未来动作泄露</text>

            <rect x="440" y="100" width="394" height="132" rx="12" fill="#f0fdf4" stroke="#34d399" strokeWidth="1.6" />
            <text x="637" y="128" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700">Action Expert 动作专家（300M – 860M）</text>
            <text x="637" y="150" textAnchor="middle" fill="#1e293b" fontSize="11.5">Flow Matching 速度场预测 v_θ(A^τ, O_t, τ)</text>
            <rect x="460" y="166" width="354" height="50" rx="8" fill="#ffffff" stroke="#a7f3d0" />
            <text x="637" y="187" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="700">动作块内部双向注意力 + 读取左侧 Prefix KV</text>
            <text x="637" y="205" textAnchor="middle" fill="#64748b" fontSize="10.2">仅迭代 10 步显式欧拉积分：A^(τ+Δτ) = A^τ + Δτ · v_θ</text>

            <path d="M380 184 L438 184" stroke="#2563eb" strokeWidth="2.4" markerEnd="url(#arr-vla)" />
            <text x="409" y="174" textAnchor="middle" fill="#1d4ed8" fontSize="10.5" fontWeight="700">KV</text>

            <rect x="470" y="16" width="334" height="56" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
            <text x="637" y="40" textAnchor="middle" fill="#1d4ed8" fontSize="13.5" fontWeight="700">输出高精度连续动作块 A[t : t+H]</text>
            <text x="637" y="59" textAnchor="middle" fill="#475569" fontSize="11">50Hz 双臂 / 灵巧手连续控制（H = 16 ~ 50 步）</text>

            <line x1="104" y1="270" x2="104" y2="234" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arr-vla)" />
            <line x1="290" y1="270" x2="290" y2="234" stroke="#7c3aed" strokeWidth="1.8" markerEnd="url(#arr-vla)" />
            <line x1="515" y1="270" x2="515" y2="234" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arr-vla)" />
            <line x1="722" y1="270" x2="722" y2="234" stroke="#d97706" strokeWidth="1.8" markerEnd="url(#arr-vla)" />
            <line x1="637" y1="100" x2="637" y2="74" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#arr-vla)" />
          </svg>
        </DiagramFrame>
      );

    case 'vla-rl-wm-loop':
      return (
        <DiagramFrame
          title="控制+DRL 硕士差异化王牌：VLA 预训练 + Residual RL / ReCAP + 世界模型闭环"
          subtitle="用有界安全残差与经验强化学习突破纯模仿学习的分布偏移上限"
        >
          <svg viewBox="0 0 860 296" className="w-full h-auto" role="img" aria-label="VLA与Residual RL及世界模型融合图">
            <defs>
              <marker id="arr-mix" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb" />
              </marker>
            </defs>

            <rect x="24" y="24" width="246" height="96" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
            <text x="147" y="50" textAnchor="middle" fill="#1d4ed8" fontSize="13.5" fontWeight="700">冻结 Base VLA / DP（10–20Hz）</text>
            <text x="147" y="72" textAnchor="middle" fill="#1e293b" fontSize="11">视觉 + 语言指令 → 基础轨迹 a_base</text>
            <text x="147" y="94" textAnchor="middle" fill="#64748b" fontSize="10.5">提供开放泛化与 80% 主体动作先验</text>

            <rect x="24" y="152" width="246" height="114" rx="10" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.8" />
            <text x="147" y="178" textAnchor="middle" fill="#6d28d9" fontSize="13.5" fontWeight="700">有界 Residual RL（50–100Hz）</text>
            <text x="147" y="200" textAnchor="middle" fill="#1e293b" fontSize="11">SAC / PPO + LayerNorm + 零初始化</text>
            <text x="147" y="220" textAnchor="middle" fill="#1e293b" fontSize="11">输入：状态 + a_base + 接触力/触觉</text>
            <text x="147" y="242" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="700">输出限幅残差 α·tanh(Δa) ∈ [-2cm, 2cm]</text>

            <circle cx="348" cy="138" r="22" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
            <text x="348" y="144" textAnchor="middle" fill="#047857" fontSize="20" fontWeight="700">+</text>

            <path d="M270 72 L328 124" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arr-mix)" />
            <path d="M270 208 L328 152" stroke="#7c3aed" strokeWidth="2" markerEnd="url(#arr-mix)" />

            <rect x="414" y="86" width="186" height="104" rx="10" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.6" />
            <text x="507" y="114" textAnchor="middle" fill="#047857" fontSize="13.5" fontWeight="700">物理世界 / 高精仿真</text>
            <text x="507" y="136" textAnchor="middle" fill="#1e293b" fontSize="11">a_exec = a_base + α·Δa</text>
            <text x="507" y="156" textAnchor="middle" fill="#64748b" fontSize="10.5">接触装配 / 纠偏 / 安全限幅</text>
            <text x="507" y="174" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="600">回传：成功奖励 + 过力惩罚</text>

            <line x1="370" y1="138" x2="412" y2="138" stroke="#059669" strokeWidth="2.2" markerEnd="url(#arr-mix)" />

            <rect x="640" y="24" width="200" height="114" rx="10" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.5" />
            <text x="740" y="50" textAnchor="middle" fill="#b45309" fontSize="13" fontWeight="700">ReCAP 经验闭环</text>
            <text x="740" y="72" textAnchor="middle" fill="#1e293b" fontSize="10.8">收集：成功 + 失败 + 人工纠偏</text>
            <text x="740" y="92" textAnchor="middle" fill="#64748b" fontSize="10.5">Value Model 打优势标签 I_t</text>
            <text x="740" y="112" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="600">→ 反哺通用 VLA 持续进化</text>

            <rect x="640" y="154" width="200" height="112" rx="10" fill="#f8fafc" stroke="#93c5fd" strokeWidth="1.5" />
            <text x="740" y="180" textAnchor="middle" fill="#1d4ed8" fontSize="13" fontWeight="700">世界模型辅助层</text>
            <text x="740" y="202" textAnchor="middle" fill="#1e293b" fontSize="10.8">① 合成长尾失败反事实数据</text>
            <text x="740" y="222" textAnchor="middle" fill="#1e293b" fontSize="10.8">② 生成视觉子目标（如 π0.7）</text>
            <text x="740" y="242" textAnchor="middle" fill="#64748b" fontSize="10.2">③ 离线策略安全推演筛选</text>

            <line x1="600" y1="116" x2="638" y2="91" stroke="#d97706" strokeWidth="1.8" markerEnd="url(#arr-mix)" />
            <line x1="600" y1="160" x2="638" y2="191" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arr-mix)" />
          </svg>
        </DiagramFrame>
      );

    case 'deploy-rtc-latency':
      return (
        <DiagramFrame
          title="真机异步推理（Real-Time Chunking）消除机械臂顿挫时序图"
          subtitle="底层 50Hz 恒频执行旧 Chunk，后台 GPU 提前推理并丢弃延迟步 d，实现零停顿无缝衔接"
        >
          <svg viewBox="0 0 860 264" className="w-full h-auto" role="img" aria-label="真机异步推理RTC时序图">
            <text x="24" y="32" fill="#be123c" fontSize="13" fontWeight="700">✗ 同步阻塞执行（肉眼可见明显停顿抽帧）</text>
            <rect x="24" y="44" width="220" height="36" rx="6" fill="#eff6ff" stroke="#93c5fd" />
            <text x="134" y="67" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="600">执行 Chunk 1 (K 步)</text>
            <rect x="248" y="44" width="120" height="36" rx="6" fill="#fff1f2" stroke="#fda4af" strokeDasharray="4 2" />
            <text x="308" y="67" textAnchor="middle" fill="#be123c" fontSize="11">停机干等推理 80ms</text>
            <rect x="372" y="44" width="220" height="36" rx="6" fill="#eff6ff" stroke="#93c5fd" />
            <text x="482" y="67" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="600">执行 Chunk 2 (K 步)</text>
            <rect x="596" y="44" width="120" height="36" rx="6" fill="#fff1f2" stroke="#fda4af" strokeDasharray="4 2" />
            <text x="656" y="67" textAnchor="middle" fill="#be123c" fontSize="11">再次停机卡顿!</text>

            <text x="24" y="118" fill="#047857" fontSize="13" fontWeight="700">✓ 异步流水线 + RTC 延迟对齐（工业标准零顿挫）</text>

            <text x="24" y="152" fill="#475569" fontSize="11" fontWeight="600">控制线程 50Hz</text>
            <rect x="120" y="132" width="250" height="34" rx="6" fill="#ecfdf5" stroke="#6ee7b7" />
            <text x="245" y="154" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="600">持续消费 Chunk 1（0 → K 步不间断）</text>
            <rect x="372" y="132" width="90" height="34" rx="6" fill="#eff6ff" stroke="#60a5fa" />
            <text x="417" y="154" textAnchor="middle" fill="#1d4ed8" fontSize="11" fontWeight="600">平滑过渡区</text>
            <rect x="464" y="132" width="270" height="34" rx="6" fill="#ecfdf5" stroke="#6ee7b7" />
            <text x="599" y="154" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="600">无缝衔接 Chunk 2（从第 d 步开始执行）</text>

            <text x="24" y="204" fill="#475569" fontSize="11" fontWeight="600">GPU 推理线程</text>
            <rect x="240" y="184" width="132" height="34" rx="6" fill="#f5f3ff" stroke="#c4b5fd" />
            <text x="306" y="206" textAnchor="middle" fill="#5b21b6" fontSize="11" fontWeight="600">提前异步推 Chunk 2 (d 步)</text>
            <rect x="372" y="184" width="84" height="34" rx="6" fill="#fffbeb" stroke="#fcd34d" />
            <text x="414" y="206" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="600">丢弃过期 d 步</text>

            <line x1="240" y1="166" x2="240" y2="232" stroke="#7c3aed" strokeDasharray="3 3" />
            <text x="240" y="248" textAnchor="middle" fill="#6d28d9" fontSize="10.5" fontWeight="600">t_trigger 提前触发</text>
            <line x1="372" y1="166" x2="372" y2="232" stroke="#2563eb" strokeDasharray="3 3" />
            <text x="372" y="248" textAnchor="middle" fill="#1d4ed8" fontSize="10.5" fontWeight="600">Chunk 2 到达即刻切换</text>
          </svg>
        </DiagramFrame>
      );

    default:
      return null;
  }
}

---
title: 图解 RL 运动控制：PPO/GAE、Reward 工程、课程学习与全身控制 WBC
shortTitle: RL 运动控制与 WBC
category: 二、RL 运控与机器人学核心
categoryOrder: 2
order: 2
track: RL 运控核心
readingTime: 26 分钟
summary: 从策略梯度/GAE/PPO/SAC 数学推导，到 Isaac Lab 非对称特权信息训练、Teacher-Student 蒸馏、实战级 Reward 设计手册，再到 MPC+QP-WBC 实时求解与 Fallback 兜底全解析。
tags:
  - PPO/GAE
  - Reward工程
  - Isaac Lab
  - MPC与WBC
---

## 一、现代 RL 运控（Locomotion & WBC）全景工作流

2026 年的足式与人形机器人运控已经形成高度成熟的工程范式：**GPU 大规模并行仿真（4096+ 环境）+ 非对称 Actor-Critic（特权信息）+ 域随机化 + 课程学习 + 高频底层 PD / WBC 兜底**。

```diagram:rl-sim2real-loop
```

---

## 二、RL 核心理论面试必考推导（必须能白板手写）

### 1. 策略梯度（Policy Gradient）与期望求导

优化目标为期望累积回报 $J(\theta) = \mathbb{E}_{\tau \sim \pi_\theta}[R(\tau)]$。利用 **Log-Derivative Trick**（$\nabla_\theta p_\theta(\tau) = p_\theta(\tau)\nabla_\theta \log p_\theta(\tau)$），环境转移概率 $P(s_{t+1}|s_t, a_t)$ 与 $\theta$ 无关，在求导时自然消去：

$$
\nabla_\theta J(\theta) = \mathbb{E}_{\tau \sim \pi_\theta}\left[\sum_{t=0}^T \nabla_\theta \log \pi_\theta(a_t \mid s_t)\, A^{\pi_\theta}(s_t, a_t)\right]
$$

### 2. 为什么引入 Baseline $b(s_t)$ 不引入偏差（Bias）却能显著降方差？

只需一行证明（面试极加分）：

$$
\mathbb{E}_{a \sim \pi_\theta(\cdot|s)} \left[\nabla_\theta \log \pi_\theta(a|s)\, b(s)\right] = b(s) \sum_a \pi_\theta(a|s) \frac{\nabla_\theta \pi_\theta(a|s)}{\pi_\theta(a|s)} = b(s) \nabla_\theta \sum_a \pi_\theta(a|s) = b(s)\nabla_\theta 1 = 0
$$

- **注意追问**：只要 $b(s)$ 不依赖于动作 $a$，期望严格无偏；如果使用学出来的 Critic $V_\phi(s)$ 代替真实价值，则会引入可控的近似估计偏差，换取方差数量级的下降。

### 3. GAE（Generalized Advantage Estimation）

定义单步 TD 误差 $\delta_t = r_t + \gamma V(s_{t+1}) - V(s_t)$，则 GAE 优势估计为：

$$
\hat{A}_t^{\text{GAE}(\gamma, \lambda)} = \sum_{l=0}^{\infty} (\gamma \lambda)^l \delta_{t+l}
$$

- **直觉理解**：$\lambda=0$ 时退化为 1-step TD（低方差、高偏差）；$\lambda=1$ 时退化为 Monte Carlo（无偏、高方差）；机器人运控中通常取 **$\gamma = 0.99,\ \lambda = 0.95$**。

### 4. PPO-Clip 目标函数与为什么不用 TRPO？

定义新旧策略概率比 $r_t(\theta) = \frac{\pi_\theta(a_t|s_t)}{\pi_{\theta_{\text{old}}}(a_t|s_t)}$：

$$
L^{\text{CLIP}}(\theta) = \mathbb{E}_t \left[ \min\left(r_t(\theta)\hat{A}_t,\ \text{clip}(r_t(\theta), 1-\epsilon, 1+\epsilon)\hat{A}_t\right) \right]
$$

- **为何不用 TRPO**：TRPO 需要计算二阶 Fisher 信息矩阵的共轭梯度与线搜索，实现复杂、与共享主干网络及大规模并行不兼容；PPO 用一阶梯度裁剪实现了相近的 Trust Region 约束，工程上稳如磐石。

### 5. PPO vs SAC vs TD3 机器人选型矩阵

| 算法 | 类型 | 样本效率 | 稳定性 | 机器人最佳适用场景 |
| :--- | :--- | :---: | :---: | :--- |
| **PPO** | On-policy | 低 | ★★★★★ | **Isaac Lab / MJX 大规模并行仿真**（4096 环境每秒数万帧，不在乎样本效率，只在乎稳和快） |
| **SAC** | Off-policy（最大熵） | 高 | ★★★★☆ | **真机微调 / 昂贵仿真 / Residual RL**（可复用 Replay Buffer，最大熵鼓励探索且抗扰动强） |
| **TD3** | Off-policy（确定性） | 高 | ★★★★☆ | 连续控制精度要求高场景（双 Critic 取 min + 延迟更新 Actor + 目标动作平滑防 Q 过估计） |

---

## 三、非对称 Actor-Critic（Asymmetric AC）与特权信息蒸馏

在真机上，机器人**看不到**精确的地面摩擦系数、质心偏移、外部推力大小、甚至精确的机身线速度（IMU 积分会漂移），但在仿真器里这些**特权信息（Privileged Info）**全都知道！

业内两大主流解法：
1. **Asymmetric Actor-Critic（Isaac Lab 标配，单阶段最常用）**：
   - **Actor（部署到真机）**：只输入真实传感器可得观测 $o_t$（IMU 角速度、重力投影向量、指令速度、关节位置/速度、上一帧动作 + 历史窗口）。
   - **Critic（只在仿真训练用）**：输入 $o_t$ + 特权状态 $e_t$（真实机身线速度、地形高程扫描、足端接触力、摩擦系数、质量随机化参数）。
   - **好处**：Critic 估值极准 → Advantage 梯度极干净 → Actor 仅凭历史本体观测也能隐式推断环境物理属性。
2. **Teacher-Student / RMA（Rapid Motor Adaptation，两阶段）**：
   - 阶段 1：训练能看到特权信息 $e_t$ 的 Teacher 策略（编码为环境潜向量 $z_t$）。
   - 阶段 2：用监督学习训练 History Encoder 从最近 $K=10\sim 50$ 步本体历史中预测 $\hat{z}_t$，模仿 Teacher 行为。

---

## 四、实战级运控 Reward Function 设计手册（附防 Reward Hacking 指南）

运控调参 70% 的时间花在 Reward Engineering 上。成熟的四足/人形行走 Reward 由 **4 大类**构成：

| 类别 | 典型 Reward 项 | 数学形式示例 | 作用与调参坑点 |
| :--- | :--- | :--- | :--- |
| **1. 任务追踪（正奖励）** | 线速度 / 角速度追踪 | $\exp\left(-\frac{\|v_{xy}^{\text{cmd}} - v_{xy}\|^2}{\sigma}\right)$ | 一定要用**高斯核 $\exp(-e^2/\sigma)$** 而不是负二次项，避免早期误差大时机器人直接“自杀躺平” |
| **2. 姿态与步态美学** | 躯干水平、基座高度、腾空时间（Feet Air Time）、对称性 | $-\|g_{\text{proj},xy}\|^2$, $\sum (t_{\text{air}} - 0.5)$ | 防止人形“拖脚蹭地”或“小碎步抖动”；腾空奖励需在 $\|v^{\text{cmd}}\| > 0.1$ 时激活 |
| **3. 平滑与能量正则（负惩罚）** | 动作变化率（Action Rate）、关节加速度、电机力矩/功率 | $-w_1\|a_t - a_{t-1}\|^2 - w_2\|\ddot{q}\|^2 - w_3\|\tau\|^2$ | **Sim2Real 救命项！**没有 Action Rate 惩罚，策略会输出高频震荡动作，上真机立刻烧减速器 |
| **4. 安全与物理约束（负惩罚）** | 关节软限位、足端滑移、非足端碰撞、终止惩罚 | $-\|\text{clip}(q - q_{\lim})\|$, $-\mathbb{I}_{\text{fall}}\cdot C$ | 软限位应比物理硬限位向内收缩 5%–10% 作为缓冲带 |

### 如何防止 Reward Hacking（面试必问！）？
1. **“自杀规避负惩罚”**：总奖励若为负，智能体可能学会故意摔倒提前结束 Episode。**对策**：将总奖励截断为非负 `r = max(r_total, 0.0)`，或把核心追踪项做成正的高斯核并加上显式摔倒大额负惩罚。
2. **“原地蹦迪骗腾空奖励”**：命令速度为 0 时仍原地跺脚。**对策**：给零速指令加静止姿态约束，并把 Feet Air Time 乘上指示函数 $\mathbb{I}(\|v^{\text{cmd}}\| > 0.1)$。
3. **课程学习（Curriculum Learning）**：先在平地、低速、弱正则下学会站立和走动，当追踪成功率 >80% 后逐步提升地形高度、速度范围、外力推搡强度与平滑惩罚权重。

---

## 五、经典运控 MPC + QP-WBC 与分层架构（控制硕士王牌加分项）

### 1. MPC 原理与 LQR / PID 的核心区别
- **PID**：基于当前误差的固定结构反馈，不预测未来，无法显式处理多变量耦合与物理约束。
- **LQR**：针对线性系统 + 二次型代价求解最优反馈增益，通常假设**无约束**。
- **MPC（模型预测控制）**：每个控制周期基于当前状态 $x_t$ 求解有限时域 $H$ 的带约束优化问题（动力学约束 + 力矩上限 + 摩擦锥约束），仅执行第一步控制 $u_t^*$，下一周期滚动重解。

### 2. MPC 实时求解加速与求解失败兜底（社招/校招原题）
- **如何保证 50–200Hz 实时求解速度？**
  1. **问题凸化/线性化**：将非线性全身动力学简化为单刚体动力学（SRBD）或质心动力学，通过 SQP / iLQR 局部线性化转为标准二次规划（QP）。
  2. **求解器选型**：小型稠密 QP 选 **`qpOASES`**（Active-Set 法，Warm Start 极快）；中大型稀疏 QP 选 **`OSQP`**（ADMM）或 **`HPIPM`**（专门针对最优控制带状稀疏结构的内点法）。
  3. **工程加速**：Warm Start（用上一拍解左移一格初始化）、稀疏矩阵分解复用、严格限制最大迭代次数与计算超时预算。
- **求解失败或超时怎么办（Fallback 机制）？**
  1. **软约束（Slack Variables）**：对非致命状态约束（如高度偏差）引入松弛变量，保证 QP 始终可行（Feasible）。
  2. **解延拓 / 备份控制器**：若本周期超时，先执行上一周期预测序列的第二步 $u_{t-1, 1}^*$；连续失败则平滑切入安全阻尼模式（低 $K_p$、高 $K_d$）或站立 PID/LQR 兜底。

---

## 六、最小可运行 PyTorch 核心代码：PPO-Clip + GAE

```python
import torch

def compute_gae(rewards, values, dones, next_value, gamma=0.99, lam=0.95):
    """rewards, values, dones: [T, N] (T步, N个并行环境)"""
    T, N = rewards.shape
    advantages = torch.zeros_like(rewards)
    last_gae = torch.zeros(N, device=rewards.device)
    for t in reversed(range(T)):
        non_terminal = 1.0 - dones[t].float()
        next_val = next_value if t == T - 1 else values[t + 1]
        delta = rewards[t] + gamma * next_val * non_terminal - values[t]
        last_gae = delta + gamma * lam * non_terminal * last_gae
        advantages[t] = last_gae
    returns = advantages + values
    return advantages, returns

def ppo_loss(actor, critic, obs, priv_obs, actions, old_logp, advantages, returns, clip_eps=0.2):
    """非对称 Actor-Critic 的 PPO 损失计算"""
    dist = actor(obs)
    new_logp = dist.log_prob(actions).sum(dim=-1)
    entropy = dist.entropy().sum(dim=-1).mean()

    # 优势归一化是 PPO 稳定的关键工程技巧
    adv = (advantages - advantages.mean()) / (advantages.std() + 1e-8)
    ratio = torch.exp(new_logp - old_logp)
    surr1 = ratio * adv
    surr2 = torch.clamp(ratio, 1.0 - clip_eps, 1.0 + clip_eps) * adv
    policy_loss = -torch.min(surr1, surr2).mean()

    value_pred = critic(priv_obs).squeeze(-1)
    value_loss = 0.5 * ((value_pred - returns) ** 2).mean()
    return policy_loss + 0.5 * value_loss - 0.01 * entropy
```

---
title: 图解模仿学习：从 BC 复合误差到 ACT 与 Diffusion Policy
shortTitle: 模仿学习：BC / ACT / DP
category: 三、模仿学习、VLA 与世界模型
categoryOrder: 3
order: 1
track: VLA 核心
readingTime: 22 分钟
summary: 彻底讲透机器人操作最经典的模仿学习演进线：为什么纯 Behavior Cloning 会因复合误差崩盘？ACT 如何用 CVAE+Action Chunking 破局？Diffusion Policy 又如何解决多峰动作分布难题？
tags:
  - Behavior Cloning
  - ACT
  - Diffusion Policy
  - Action Chunking
---

## 一、为什么具身操作（Manipulation）起步几乎都以模仿学习（IL）为主？

面试官极爱问：“你是做强化学习的，为什么现在桌面操作和灵巧手任务大多先用模仿学习而不是直接从零 RL？”

**标准高分答法（3 个物理现实）**：
1. **探索与复位成本极高**：真机机械臂随机探索容易撞坏夹爪/桌面，且每次抓歪后需要人类手工复位环境，难以收集数百万条交互样本。
2. **稀疏奖励与接触动力学难建模**：叠衣服、拉拉链、拧瓶盖等柔性/接触密集任务的仿真物理保真度远不如刚体行走，很难写出不触发 Reward Hacking 的 Dense Reward。
3. **示教效率与基础模型复用**：遥操作采 50–100 条人类专家轨迹即可快速得到可用策略，且天然兼容监督学习范式与 VLM 预训练权重。**但 IL 的上限受限于示教覆盖与分布偏移，因此 2026 年的终极解法是“IL/VLA 预训练 + RL 后训练”！**

```diagram:il-bc-act-dp
```

---

## 二、Behavior Cloning（BC）的致命伤：协变量偏移与复合误差

标准 BC 把机器人控制简化为有监督学习：$\min_\theta \mathbb{E}_{(s,a)\sim \mathcal{D}}[\|\pi_\theta(s) - a\|^2]$。

它在真机闭环执行中存在两个根本缺陷：
1. **复合误差（Compounding Error / Covariate Shift）**：
   - 假设单步预测产生微小误差 $\epsilon$，导致机器人进入一个偏离专家轨迹的新状态 $s'_{t+1}$；由于训练集中没有见过“从偏离状态怎么救回来”，下一步误差进一步放大。
   - 理论可证：在长度为 $T$ 的任务中，纯单步 BC 的累积误差呈 **$O(\epsilon T^2)$** 平方级爆炸！
2. **多峰动作分布平均化（Multimodal Averaging）**：
   - 面对桌面上的障碍物，人类示教数据里一半从左边绕过、一半从右边绕过。如果用单峰高斯/MSE 回归，网络会输出两者的均值——**径直撞向障碍物正中间**！

---

## 三、ACT（Action Chunking with Transformers）：用动作块与 CVAE 破局

Tony Zhao 等人随 ALOHA 提出的 **ACT** 是轻量桌面双臂操作的绝对常青基线（2026 年在工业界单任务落地中依然高频使用）。它用 **3 个核心设计** 直击 BC 痛点：

1. **Action Chunking（动作分块预测）**：
   - 不再预测单步动作 $a_t$，而是一次性预测未来 $k$ 步的动作序列 $\mathbf{a}_{t:t+k}$（如 $k=50\sim 100$，对应 1–2 秒）。
   - **本质收益**：① 将有效决策视界从 $T$ 缩短为 $T/k$，大幅压制复合误差；② 天然消除了人类遥操作中的“中途停顿/非马尔可夫迟疑”问题。
2. **CVAE（条件变分自编码器）处理多峰风格**：
   - **训练时**：Encoder 接收完整真实动作块 $\mathbf{a}_{t:t+k}$ 和本体状态，编码出潜变量 $z \sim \mathcal{N}(\mu, \sigma^2)$；Decoder 基于图像特征 + 本体状态 + $z$ 重建动作块。总损失为重建误差 + KL 散度：
     $$\mathcal{L}_{\text{ACT}} = \mathcal{L}_{\text{L1}}(\hat{\mathbf{a}}_{t:t+k},\ \mathbf{a}_{t:t+k}) + \beta\, D_{\text{KL}}\big(q_\phi(z|\mathbf{a}, q) \,\|\, \mathcal{N}(0, I)\big)$$
   - **推理时**：丢弃 Encoder，直接设 **$z = \mathbf{0}$**（先验均值），保证确定性平滑输出！
3. **Temporal Ensembling（时间集成平滑）**：
   - 如果每次只执行第 1 步并重新预测，在时刻 $t$ 会有来自多个历史时刻的重叠动作预测；采用指数衰减加权平均消除 Chunk 边界跳变：
     $$a_t^{\text{exec}} = \frac{\sum_{i} w_i \hat{a}_{t}^{(t-i)}}{\sum_{i} w_i}, \qquad w_i = \exp(-m \cdot i)$$
   - **面试追问坑点**：Temporal Ensembling 并非永远越好！如果任务本身存在多峰分支（向左/向右都对），对相邻两帧不同分支的预测做指数加权平均反而会把动作“拉回中间”导致任务失败！此时应采用 **Open-loop 执行前 $K$ 步再重规划** 或异步 RTC 衔接。

---

## 四、Diffusion Policy（扩散策略）：生成式动作建模的奠基之作

Chi 等人提出的 **Diffusion Policy** 直接将条件去噪扩散模型用于建模动作分布 $p(\mathbf{A}_t \mid \mathbf{O}_t)$，从根本上解决了多峰分布表达与高维动作空间泛化问题。

### 1. 核心原理：在动作空间做去噪
- **训练前向加噪**：从真实动作块 $\mathbf{A}^0$ 出发，随机采样扩散步 $k \in \{1,\dots,K\}$ 与高斯噪声 $\epsilon \sim \mathcal{N}(0, I)$，构造带噪动作 $\mathbf{A}^k = \sqrt{\bar{\alpha}_k}\mathbf{A}^0 + \sqrt{1-\bar{\alpha}_k}\epsilon$，训练噪声预测网络 $\epsilon_\theta(\mathbf{O}_t, \mathbf{A}^k, k)$：
  $$\mathcal{L}_{\text{DP}} = \mathbb{E}_{k, \epsilon}\left[\left\|\epsilon - \epsilon_\theta\big(\mathbf{O}_t,\ \sqrt{\bar{\alpha}_k}\mathbf{A}^0 + \sqrt{1-\bar{\alpha}_k}\epsilon,\ k\big)\right\|^2\right]$$
- **推理反向去噪**：从纯高斯噪声 $\mathbf{A}^K \sim \mathcal{N}(0, I)$ 开始，迭代 $K$ 步（配合 **DDIM** 可压缩到 10–16 步）还原出干净动作块 $\mathbf{A}^0$。

### 2. 三个必考超参数 $(T_o, T_p, T_a)$ 的工程权衡
- **$T_o$（Observation Horizon，观测历史长度，常见 2）**：提供速度与加速度隐式信息；过大容易过拟合历史视觉背景（Causal Confusion）。
- **$T_p$（Prediction Horizon，预测动作块长度，常见 16）**：视野越长越能把握全局动作连贯性，但计算量和远期噪声增大。
- **$T_a$（Action Execution Horizon，实际执行步数，常见 8）**：
  - $T_a$ **太小（如 1–2）**：闭环反应快，但计算开销大，且多峰任务易在两个模态间左右摇摆。
  - $T_a$ **太大（如等于 $T_p$）**：动作平滑，但变成开环盲走，遇到物体滑动或抓取偏移无法及时纠偏！

### 3. U-Net 骨干 vs Transformer 骨干怎么选？
- **1D Temporal CNN (U-Net + FiLM 调制)**：对高频平滑轨迹归纳偏置极好，**默认首选、极易调参收敛**；但在动作高频突变任务上略偏平滑。
- **Time-series Diffusion Transformer**：处理高维快速变化动作上限更高，但对学习率、Weight Decay 和数据规模更敏感。

---

## 五、ACT vs Diffusion Policy 面试对比速查表

| 维度 | ACT | Diffusion Policy |
| :--- | :--- | :--- |
| **生成范式** | CVAE + Transformer（单步前向） | DDPM / DDIM 迭代去噪（10–100 步） |
| **推理速度** | **极快（<10ms，轻松 50Hz+）** | 较慢（DDIM 10–16 步约 20–50ms） |
| **多峰分布表达** | 较弱（推理期 $z=0$ 偏单一模态） | **极强（原生多峰采样不平均化）** |
| **对位姿/空间泛化** | 偏依赖关节空间与固定视角 | 对末端位姿空间与视觉扰动表现更稳健 |
| **代表落地场景** | 固定工位高速双臂精细操作 | 强多峰交互、复杂非结构化抓取操作 |

---

## 六、最小可运行 PyTorch 核心代码：Conditional DDIM 动作去噪核心

```python
import torch
import torch.nn as nn

class SimpleDiffusionActionHead(nn.Module):
    def __init__(self, obs_dim=256, act_dim=7, horizon=16, hidden=256):
        super().__init__()
        self.horizon = horizon
        self.act_dim = act_dim
        self.net = nn.Sequential(
            nn.Linear(obs_dim + act_dim * horizon + 1, hidden),
            nn.SiLU(),
            nn.Linear(hidden, hidden),
            nn.SiLU(),
            nn.Linear(hidden, act_dim * horizon),
        )

    def forward(self, obs_emb, noisy_action, t_norm):
        # obs_emb: [B, obs_dim], noisy_action: [B, H, D], t_norm: [B, 1]
        B = obs_emb.shape[0]
        x = torch.cat([obs_emb, noisy_action.reshape(B, -1), t_norm], dim=-1)
        return self.net(x).reshape(B, self.horizon, self.act_dim)

@torch.no_grad()
def sample_action_chunk(model, obs_emb, alphas_cumprod, num_steps=10):
    B = obs_emb.shape[0]
    action = torch.randn(B, model.horizon, model.act_dim, device=obs_emb.device)
    timesteps = torch.linspace(len(alphas_cumprod) - 1, 0, num_steps, dtype=torch.long)
    for i in range(len(timesteps) - 1):
        t, t_prev = timesteps[i], timesteps[i + 1]
        t_norm = torch.full((B, 1), float(t) / len(alphas_cumprod), device=obs_emb.device)
        eps_pred = model(obs_emb, action, t_norm)
        a_t, a_prev = alphas_cumprod[t], alphas_cumprod[t_prev]
        x0_pred = (action - torch.sqrt(1 - a_t) * eps_pred) / torch.sqrt(a_t)
        action = torch.sqrt(a_prev) * x0_pred + torch.sqrt(1 - a_prev) * eps_pred
    return action
```

---
title: 图解 VLA 大模型全演进：OpenVLA、π0 → π0.5 → π*0.6(ReCAP) → π0.7 与 GR00T N1.7
shortTitle: VLA 演进：π0 到 π0.7 / GR00T
category: 三、模仿学习、VLA 与世界模型
categoryOrder: 3
order: 2
track: VLA 核心
readingTime: 28 分钟
summary: 2026 VLA 算法岗最核心的面试圣经：逐代拆解 OpenVLA、π0 双专家 Flow Matching、FAST 动作压缩、π0.5 开放世界泛化、π*0.6 ReCAP 强化学习自进化、π0.7 记忆与世界模型子目标，以及 GR00T N1.7 与 UnifoLM-WLA。
tags:
  - VLA
  - π0 / π0.5 / π*0.6 / π0.7
  - Flow Matching
  - GR00T N1.7
---

## 一、VLM 和 VLA 到底有什么本质区别？（面试热身题）

- **VLM（Vision-Language Model）**：输入图文，在互联网语义空间做自回归文本生成（回答“桌上有什么”或输出高层步骤文本），**不直接建模连续物理动作、本体本体感受状态（Proprioception）和实时高频闭环**。
- **VLA（Vision-Language-Action Model）**：以预训练 VLM 为语义与视觉常识底座，将**多视角实时图像 + 自然语言指令 + 机器人本体状态 $q_t$** 映射到**可直接在真机执行的动作表示 $\mathbf{A}_{t:t+H}$**，兼顾开放语义泛化与连续灵巧控制。

---

## 二、动作表示的三次范式跃迁（VLA 面试必考对比）

| 演进代际 | 代表模型 | 动作编码方式 | 核心优势 | 致命短板 |
| :--- | :--- | :--- | :--- | :--- |
| **第 1 代：均匀离散 Bin Token** | RT-2、OpenVLA | 每维动作离散为 256 个均匀区间，替换 LLM 词表末 256 个 Token | 复用标准 Cross-Entropy 与 LLM 代码栈，零架构改动 | 量化精度损失；高频连续动作自回归生成极慢（单步逐维吐 Token，难以 >5–10Hz） |
| **第 2 代：频域压缩 Token** | **π0-FAST** | 对动作块做 **DCT（离散余弦变换）+ BPE 压缩**，把高频冗余轨迹压成少量离散 Token | 保留离散自回归的强指令遵循与快收敛，速度比直接离散快数倍 | 仍需自回归解码，超高频精细微调时压缩误差可能放大 |
| **第 3 代：连续 Flow Matching / Diffusion 动作专家** | **π0 / π0.5 / π*0.6 / π0.7、GR00T N1.x、UnifoLM-WLA** | 独立 Action Expert，通过 **Conditional Flow Matching（流匹配 ODE）** 一次生成整个连续动作块 | **极高精度连续控制 + 50Hz Action Chunking + 仅 10 步欧拉积分即可采样** | 需要专门设计 VLM 与 Action Expert 的 Attention 路由与训练配比 |

---

## 三、深度图解 π0 架构与 Flow Matching 数学核心

Physical Intelligence 提出的 **π0** 奠定了 2025–2026 年主流 VLA 的“**双专家 Mixture-of-Experts（MoE）**”黄金架构：

```diagram:vla-pi0-arch
```

### 1. 为什么采用“VLM Backbone + Action Expert”双专家？
- **VLM Backbone（如 PaliGemma 3B / Gemma3 4B）**：专门处理图像 Token 和文本 Token，保留互联网海量视觉语言常识，避免直接微调机器人数据时发生灾难性遗忘。
- **Action Expert（如 300M–860M 参数）**：专门处理机器人本体状态 $q_t$ 与带噪动作块 $\mathbf{A}_t^\tau$。
- **关键机制 —— 共享自注意力 + 分块 Causal Mask**：
  - 图像与文本 Token 构成前缀（Prefix），只需前向计算一次并缓存 **KV Cache**；
  - 动作块内部采用双向注意力（Bidirectional Attention）建模动作间协同，并通过 Cross/Joint Attention 读取前缀的 KV Cache——**因此在 10 步 Flow Matching 迭代去噪中，昂贵的 VLM 前缀只跑 1 次，极大降低推理延迟！**

### 2. Conditional Flow Matching 损失函数（面试手写公式！）

相比传统 DDPM 走弯曲的随机扩散路径（常需 50–100 步），**Rectified Flow / Conditional Flow Matching** 直接构造从纯高斯噪声 $\epsilon \sim \mathcal{N}(0, I)$ 到真实动作块 $\mathbf{A}_t$ 的**直线插值路径**：

$$
\mathbf{A}_t^\tau = \tau \mathbf{A}_t + (1 - \tau)\epsilon, \qquad \tau \in [0, 1]
$$

这条直线路径的真实速度场（Velocity）是一个常数矢量 $u_t = \mathbf{A}_t - \epsilon$！因此训练目标极其简洁：让 Action Expert 网络 $v_\theta(\mathbf{A}_t^\tau, \mathbf{O}_t, \tau)$ 直接预测该速度场：

$$
\mathcal{L}_{\text{FM}}(\theta) = \mathbb{E}_{\tau \sim p(\tau),\ \epsilon \sim \mathcal{N}(0, I)} \left[ \left\| v_\theta(\mathbf{A}_t^\tau, \mathbf{O}_t, \tau) - (\mathbf{A}_t - \epsilon) \right\|^2 \right]
$$

- **细节加分项**：π0 在采样时间步 $\tau$ 时并非均匀采样，而是使用偏向低 $\tau$（高噪声区）的 **Beta 分布**，让网络重点学好粗粒度轨迹方向与精细末端微调的平衡。
- **推理过程**：从 $\mathbf{A}^0 \sim \mathcal{N}(0, I)$ 出发，沿 ODE 做 $N=10$ 步显式欧拉积分即可生成动作块：
  $$\mathbf{A}^{\tau + \Delta\tau} = \mathbf{A}^\tau + \Delta\tau \cdot v_\theta(\mathbf{A}^\tau, \mathbf{O}_t, \tau), \qquad \Delta\tau = \frac{1}{N}$$

---

## 四、2025–2026 VLA 旗舰演进全景（π0.5 → π*0.6 → π0.7 → GR00T N1.7 → 国产 SOTA）

面试官在 2026 年绝不会只问你 π0，**一定要能一口气讲清 π0.5、π*0.6、π0.7 和 GR00T N1.7 各自解决了什么痛点！**

### 1. π0.5（2025.04）：开放世界跨环境泛化
- **解决痛点**：π0 在见过的新任务上很强，但搬到一个**完全陌生的新家庭厨房/卧室**仍容易失效。
- **核心解法 —— 异构多源联合训练（Co-training）**：将移动机器人数据、多环境静态桌面数据、人类口头分步子任务指令、以及纯互联网视觉问答/目标检测数据混训；推理时先由模型自己预测高层语义子任务（如“捡起海绵”），再条件生成底层连续动作块。

### 2. π*0.6 与 ReCAP（2025.11）：VLA 迈入“真机经验强化学习”时代（DRL 硕士必精读！）
- **解决痛点**：纯模仿学习（SFT）在真实长程任务（如做意式浓缩咖啡、折叠多样衣物、工厂折纸箱）中遇到偏离或失误时恢复能力差，吞吐慢。
- **核心解法 —— ReCAP（RL with Experience and Corrections via Advantage-Conditioned Policies）**：
  1. 先用离线数据做 **Offline RL 预训练**（同时学习分布值函数 Value Function，估计每个状态到任务完成的期望剩余步数/优势）；
  2. 将策略部署到真机上自主采集 **On-policy 经验轨迹**（包含成功与失败），并在关键卡死点允许人类遥操作进行 **专家介入纠偏（Human Interventions）**；
  3. 计算每条轨迹步的优势标签 $I_t = \mathbb{I}(A_t > \text{threshold})$（好动作标为 Positive，次优/失败标为 Negative），把优势标签作为 **条件 Token（Advantage Conditioning）** 注入 VLA 统一训练！
  4. **推理时直接置条件为“高优势（Optimal）”**，引导模型只生成高成功率、高吞吐动作——最终在真实场景中**任务吞吐量翻倍、失败率减半**，多项任务稳定达到 90%+ 成功率！

### 3. π0.7（2026.04）：可引导、具记忆、涌现组合泛化的 5B 通用基座
- **架构升级（总计约 5B 参数）**：
  - **4B VLM 骨干**（初始化自 Gemma3 4B）
  - **MEM 视频历史编码器**：对任意长度的历史视频帧做时空压缩，输出固定数量 Token，让机器人真正拥有长程工作记忆！
  - **860M Flow Matching Action Expert**
- **核心创新 —— 多模态上下文引导（Diverse Context Conditioning）**：
  - Prompt 不再只是干巴巴的一句任务文本，而是融合：**细粒度语言指导 + 轨迹质量/速度/失误元数据（把 ReCAP 专精模型经验蒸馏进单一通用大模型）+ 轻量世界模型（基于 BAGEL）生成的视觉子目标图像（Subgoal Image）**。
  - **涌现能力**：单个通用模型无需针对微调即可媲美专精 RL 模型，并首次展示**零样本跨本体组合泛化**（让从未采集过叠衣数据的全新机器人零样本完成叠衣）。

### 4. 2026 必知开源与国产标杆模型
- **NVIDIA `GR00T N1.6 / N1.7`**：开源权重最活跃的工业界基线之一，双系统设计（视觉语言推理 + 跨本体扩散/流匹配动作头），在 `IndustrialVLA-Bench` 中对相机视角和机器人本体变化的鲁棒性极强。
- **宇树 `UnifoLM-WLA-1.0`（2026.09 开源）**：6B 参数，2500 小时高质量真机数据，单模型统筹 64 项全身移动操作与桌面操作，引入 **MMDiT 动作专家** 与交互世界建模，支持二指夹爪与多种五指灵巧手。
- **智元 `GO-3 Preview` & `ACoT-VLA`**：原生 WRAM 世界动作融合架构，在上海便利店与手机包装产线验证了 **Physical RSI（部署后 5 天内成功率从 28.6% 自进化至 85.7%）**。
- **星海图 `G0.5` + `Fast-WAM`**：单自回归序列统一推理与动作，配合世界模型单步推理压至 ~190ms。

---

## 五、最小可运行 PyTorch 核心代码：Conditional Flow Matching 训练与欧拉采样

```python
import torch
import torch.nn.functional as F

def flow_matching_loss(action_expert, prefix_kv, state, actions_gt):
    """
    π0 风格 Conditional Flow Matching 训练损失
    actions_gt: [B, H, D] 真实动作块
    """
    B = actions_gt.shape[0]
    device = actions_gt.device

    # 1. 采样噪声与时间步 tau (实际 π0 使用偏向高噪声区的 Beta 分布)
    noise = torch.randn_like(actions_gt)
    tau = torch.rand(B, 1, 1, device=device)  # [0, 1]

    # 2. 构造噪声到真实动作的直线插值路径
    noisy_actions = tau * actions_gt + (1.0 - tau) * noise
    target_velocity = actions_gt - noise

    # 3. 预测速度场并计算 MSE 损失
    pred_velocity = action_expert(noisy_actions, state, tau.squeeze(-1), prefix_kv)
    return F.mse_loss(pred_velocity, target_velocity)

@torch.no_grad()
def flow_matching_infer(action_expert, prefix_kv, state, chunk_shape, steps=10):
    """10 步显式欧拉积分快速采样动作块（prefix_kv 仅计算 1 次！）"""
    device = state.device
    x = torch.randn(chunk_shape, device=device)
    dt = 1.0 / steps
    for i in range(steps):
        tau = torch.full((chunk_shape[0], 1), i * dt, device=device)
        v = action_expert(x, state, tau, prefix_kv)
        x = x + dt * v
    return x
```

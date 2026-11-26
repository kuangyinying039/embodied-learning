export interface ProjectStep {
  step: string;
  title: string;
  desc: string;
  commands?: string;
  keyPoints: string[];
}

export interface ProjectAblation {
  exp: string;
  setup: string;
  metric: string;
  takeaway: string;
}

export interface ProjectPitfall {
  symptom: string;
  cause: string;
  fix: string;
}

export interface ProjectInterviewQA {
  q: string;
  a: string;
}

export interface ProjectManual {
  slug: string;
  title: string;
  shortTitle: string;
  track: 'RL 运控核心' | '模仿学习基石' | 'VLA 算法杀手锏' | '控制+DRL 交叉王牌' | '低成本真机闭环';
  level: string;
  duration: string;
  hardware: string;
  desc: string;
  whyItMatters: string;
  tags: string[];
  repoRefs: { name: string; url: string }[];
  deliverables: string[];
  steps: ProjectStep[];
  hyperparams: { name: string; value: string; note: string }[];
  ablations: ProjectAblation[];
  pitfalls: ProjectPitfall[];
  resumeBullets: string[];
  interviewQAs: ProjectInterviewQA[];
}

export const projectManuals: ProjectManual[] = [
  {
    slug: 'isaac-locomotion-sim2sim',
    title: '项目 1：Isaac Lab 四足/人形 RL 运动控制 + MuJoCo 零样本 Sim2Sim 迁移',
    shortTitle: 'Isaac Lab 运控 + Sim2Sim',
    track: 'RL 运控核心',
    level: '必做保底（2–3 周）',
    duration: '2–3 周',
    hardware: '单卡 RTX 3090 / 4090 (12–24GB VRAM) + Ubuntu 22.04',
    desc: '在 NVIDIA Isaac Lab 中基于 Asymmetric PPO 训练 Unitree Go2 / G1 复杂地形抗扰动行走策略，并完整打通导出 ONNX → MuJoCo 零样本 Sim2Sim 跨引擎部署与延迟压测。',
    whyItMatters: '这是控制+DRL 硕士最能快速建立降维打击优势的项目：既展示你的 Reward/课程学习/PPO 功底，又通过跨越 PhysX → MuJoCo 物理引擎鸿沟，直接证明你具备真机部署排障能力。',
    tags: ['Isaac Lab', 'MuJoCo', 'Unitree G1/Go2', 'Asymmetric PPO', 'Sim2Sim', 'ONNX'],
    repoRefs: [
      { name: 'NVIDIA Isaac Lab', url: 'https://github.com/isaac-sim/IsaacLab' },
      { name: 'Unitree RL Gym (含 MuJoCo Sim2Sim)', url: 'https://github.com/unitreerobotics/unitree_rl_gym' },
      { name: 'RSL-RL (ETH Zurich PPO 基准库)', url: 'https://github.com/leggedrobotics/rsl_rl' },
    ],
    deliverables: [
      '完整可复现训练配置 + ONNX/JIT 导出脚本 + MuJoCo Sim2Sim 独立部署脚本',
      '4 组消融实验表格（域随机化、20ms 通信延迟、100N 侧向推力、Sim2Sim 成功率与追踪误差）',
      '30 秒四宫格对比演示视频（基线踏步抖动 vs 优化后平滑抗推搡 + MuJoCo 跨引擎行走）',
      '1 份《Isaac Lab → MuJoCo Sim2Sim 排障手册》（覆盖关节序、四元数、PD 参数核对）',
    ],
    steps: [
      {
        step: 'Step 1',
        title: '环境安装与基线快速跑通（1–2 天）',
        desc: '安装 Isaac Sim + Isaac Lab（或配合 unitree_rl_gym），先不改任何超参，用默认配置在 4096 并行环境下跑通 Unitree Go2 平地行走，再进阶到 Unitree G1 双足人形。',
        commands: `# 1. 创建独立 Conda 环境（推荐 Python 3.10 / 3.11）
conda create -n isaaclab python=3.10 -y && conda activate isaaclab
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu121

# 2. 安装 Isaac Sim 4.x 与 Isaac Lab（以官方 pip / git 流程为准）
git clone https://github.com/isaac-sim/IsaacLab.git && cd IsaacLab
./isaaclab.sh --install

# 3. 跑通 Go2 / G1 粗糙地形速度追踪基线（4096 并行环境，约 20–40 分钟收敛）
./isaaclab.sh -p scripts/reinforcement_learning/rsl_rl/train.py \\
  --task Isaac-Velocity-Rough-Unitree-Go2-v0 --num_envs 4096 --headless

# 4. 进阶人形任务：Unitree G1
./isaaclab.sh -p scripts/reinforcement_learning/rsl_rl/train.py \\
  --task Isaac-Velocity-Rough-G1-v0 --num_envs 4096 --headless`,
        keyPoints: [
          '首次训练先开 --headless 提速，确认 TensorBoard 中 Mean Reward 和 lin_vel_xy 追踪项稳步上升',
          '记录显卡占用与每秒步数（FPS），把训练日志自动归档，方便后期画消融曲线',
        ],
      },
      {
        step: 'Step 2',
        title: '改造为非对称 Actor-Critic + 观测历史窗口（3 天）',
        desc: '严格区分真机可得观测（Actor）与仿真特权信息（Critic），彻底去除 Actor 对真实线速度的依赖（真机 IMU 无法直接测准线速度）。',
        commands: `# Actor 观测 (约 45–48 维 × 5 帧历史，全为真机传感器可得):
# [ang_vel(3)*0.25, projected_gravity(3), cmd_vel(3), (q - q_def)*1.0, dq*0.05, last_action]

# Critic 特权观测 (仅仿真训练使用):
# [actor_obs, true_lin_vel(3)*2.0, height_scan(187), contact_forces, friction, added_mass]`,
        keyPoints: [
          'Actor 严禁输入 base_lin_vel 和地形 height_scan，改为叠加 5–10 帧本体历史观测让网络隐式估计速度与坡度',
          '对比“对称观测（有线速度作弊）”与“非对称真机可得观测”在速度追踪 RMSE 上的差距',
        ],
      },
      {
        step: 'Step 3',
        title: 'Reward 工程、课程学习与域随机化消融（4–5 天）',
        desc: '系统设计并调优平滑正则项、腾空步态项、地形课程与物理域随机化，确保步态自然不抖腿，且具备真实抗扰动能力。',
        commands: `# 在 env_cfg 中打开关键域随机化与延迟队列：
# - 摩擦系数: Uniform(0.2, 1.25)
# - 机身附加质量: Uniform(-1.5, +3.0) kg
# - PD Kp/Kd 缩放: Uniform(0.8, 1.2)
# - 外力推搡: 每 10s 施加 [-1.0, 1.0] m/s 水平速度扰动
# - Action Delay: 随机延迟 0~2 个控制周期 (0~40ms)`,
        keyPoints: [
          '重点观察去掉 action_rate 和 dof_acc 惩罚时，关节力矩频谱会出现剧烈高频毛刺',
          '使用地形课程学习：当单回合走过地形长度 >80% 升级难度，<50% 降级，避免初期全员摔死学不到东西',
        ],
      },
      {
        step: 'Step 4',
        title: '导出策略并打通 MuJoCo 零样本 Sim2Sim 部署（4–5 天）',
        desc: '把训练好的 Actor 导出为 JIT/ONNX，在独立的 MuJoCo Python/C++ 脚本中以 200Hz 物理步长 + 50Hz 策略推理运行，逐项排除跨引擎 Bug。',
        commands: `# 1. 导出纯 Actor 推理模型
./isaaclab.sh -p scripts/reinforcement_learning/rsl_rl/play.py \\
  --task Isaac-Velocity-Rough-G1-v0 --num_envs 1 --load_run <run_dir>

# 2. 在独立 MuJoCo 环境中安装并运行部署脚本
pip install mujoco onnxruntime numpy
python deploy_mujoco_sim2sim.py \\
  --xml assets/g1/scene.xml \\
  --policy logs/exported/policy.onnx \\
  --delay_ms 20 --push_force 100`,
        keyPoints: [
          '先让 a_t = 0 测试纯 PD 站立 5 秒，确认 XML 质量、关节序、重力与 Kp/Kd 无误后再接入神经网络',
          '在 MuJoCo 中实时记录期望速度 vs 实际速度曲线、关节力矩峰值与受推搡后的恢复时间',
        ],
      },
    ],
    hyperparams: [
      { name: '物理步长 dt / 控制频率', value: '0.005s (200Hz) / decimation=4 (50Hz)', note: 'MuJoCo 部署时必须保持完全一致' },
      { name: 'PPO 折扣因子 γ / GAE λ', value: 'γ = 0.99, λ = 0.95', note: '兼顾长时步态稳定与低方差优势估计' },
      { name: 'PPO Clip ε / 初始学习率', value: 'ε = 0.2, lr = 1e-3 (Adaptive KL)', note: 'RSL-RL 自适应 KL=0.01 调度极稳' },
      { name: 'Action Scale', value: '0.25 (关节角弧度残差)', note: 'q_des = q_default + 0.25 * clip(a_t)' },
      { name: 'Tracking / Action Rate 权重', value: 'track_lin_vel=1.5, action_rate=-0.01', note: '先保追踪收敛，再微调平滑项避免拖脚' },
    ],
    ablations: [
      { exp: 'A1：无域随机化 vs 完整 DR', setup: '在 MuJoCo 摩擦 μ=0.3 + 额外负载 2kg 评测', metric: '存活率 35% → 96%，速度追踪 RMSE 降低 48%', takeaway: '证明 DR 显著压制接触与动力学失配' },
      { exp: 'A2：无延迟训练 vs 延迟队列训练', setup: '部署端注入 20ms（1 步）动作延迟', metric: '摔倒率由 60% 降至 5%，关节高频力矩 RMS 下降 38%', takeaway: '从控制相位裕度角度解释延迟对闭环稳定性的影响' },
      { exp: 'A3：有无 Action Rate + 扭矩惩罚', setup: '对比电机输出力矩 FFT 频谱与能耗', metric: '高频震荡幅值下降 62%，单米行走机械能耗下降 21%', takeaway: '直接体现控制工程的真机保护意识' },
      { exp: 'A4：外力抗扰动恢复压测', setup: '行走中施加 80–120N 侧向瞬时推力', metric: '1.2 秒内恢复目标速度，最大倾角 <14°', takeaway: '录成动图放 GitHub README 最吸睛' },
    ],
    pitfalls: [
      { symptom: 'Sim2Sim 一运行机器人瞬间劈叉/飞天', cause: 'Isaac Lab 与 MuJoCo 关节排列顺序不一致，或四元数 wxyz/xyzw 顺序写反', fix: '打印两边 joint_names 建立显式映射表；静态打印 projected_gravity 核对是否为 [0,0,-1]' },
      { symptom: '机器人在仿真里学会原地蹦迪或直接躺平', cause: '总奖励为负导致早停规避惩罚，或腾空奖励未绑定非零速度指令', fix: '对总奖励加 only_positive_rewards 截断，并将 feet_air_time 乘上 (||v_cmd|| > 0.1)' },
      { symptom: 'Isaac 中走得稳，MuJoCo 中持续抖腿', cause: 'MuJoCo XML 误配了 position actuator 导致双重 PD，或力矩限幅未与电机规格一致', fix: '全部改为 motor actuator 并手写单层 PD + clip(tau, -tau_max, tau_max)' },
    ],
    resumeBullets: [
      '基于 NVIDIA Isaac Lab 构建 Unitree G1/Go2 非对称 Actor-Critic（PPO+GAE）复杂地形运动控制策略，去除了 Actor 对特权线速度的依赖，通过 5 帧本体观测历史与地形课程学习，在 4096 并行环境下实现多地形鲁棒行走（线速度追踪误差 <0.08 m/s）。',
      '针对 Sim-to-Real 鸿沟，引入质量/摩擦/PD 增益域随机化与 0–40ms 动作延迟队列，并完成 PhysX → MuJoCo 零样本 Sim2Sim 跨引擎部署与 C++/ONNX 实时推理闭环，在摩擦系数 0.3、20ms 延迟与 100N 侧向推力压测下存活率由 35% 提升至 96%，关节高频力矩震荡降低 62%。',
    ],
    interviewQAs: [
      { q: '为什么你的 Actor 不输入机身线速度，Critic 却输入？', a: '真机只有 IMU（测角速度与加速度）和关节编码器，加速度积分测线速度会快速漂移，无法直接可靠获取；Critic 仅在仿真训练时提供梯度，给它真实线速度和地形高程能让 Advantage 估计更低方差，引导 Actor 通过历史本体窗口隐式推断速度。' },
      { q: 'Isaac Lab 迁到 MuJoCo 时你遇到了哪些具体坑？怎么定位的？', a: '按控制闭环逐级隔离定位：先脱开神经网络发全零动作测纯 PD 站立，排查出 MuJoCo XML 默认使用 position actuator 与外层 PD 叠加的问题；再核对 joint_names 索引顺序和四元数 wxyz/xyzw 差异；最后通过对比每维观测的直方图分布对齐 obs_scales。' },
      { q: 'RL 策略直接输出关节目标角配 PD，和直接输出力矩有什么区别？', a: '输出位置残差配合 200–500Hz 底层 PD 相当于在每个关节引入了天然的弹簧-阻尼局部反馈稳定器，大幅降低 RL 探索难度并抑制发散；纯力矩空间探索效率极低且在真机更容易触发过流冲击。' },
    ],
  },
  {
    slug: 'lerobot-act-dp-bench',
    title: '项目 2：LeRobot 模仿学习深度评测（ACT vs Diffusion Policy 消融与 OOD 诊断）',
    shortTitle: 'LeRobot: ACT vs DP 评测',
    track: '模仿学习基石',
    level: 'VLA 必做入门（1–2 周）',
    duration: '1–2 周',
    hardware: '单卡 16–24GB GPU (RTX 3090 / 4090 / A10)',
    desc: '基于 Hugging Face LeRobot 统一代码栈，在 PushT / AlohaSim / LIBERO 上系统复现并横向对比 ACT 与 Diffusion Policy，深入消融 Chunk Size (H, K)、Temporal Ensembling、数据量缩放曲线与 OOD 扰动失败归因。',
    whyItMatters: '2026 年 VLA 岗位 JD 几乎 100% 提及 LeRobot。很多人只会跑通官方脚本，但如果你能拿出完整的 (H, K) 消融曲线、多峰模态平均化反例视频和 Failure Mode 分类统计，面试官立刻知道你真正吃透了模仿学习。',
    tags: ['LeRobot', 'ACT', 'Diffusion Policy', 'Action Chunking', 'OOD 评测'],
    repoRefs: [
      { name: 'Hugging Face LeRobot', url: 'https://github.com/huggingface/lerobot' },
      { name: 'Diffusion Policy 官方仓库', url: 'https://github.com/real-stanford/diffusion_policy' },
    ],
    deliverables: [
      'LeRobot 标准化训练与多随机种子评测脚本（3 seeds × 50 episodes 严格统计）',
      'ACT vs Diffusion Policy 对比报告（成功率、推理延迟 ms、显存占用、数据量缩放曲线）',
      '自定义 OOD 扰动测试集（光照变化、相机微偏移、初始位姿外推）及 Failure Mode 饼图',
    ],
    steps: [
      {
        step: 'Step 1',
        title: '安装 LeRobot 并熟悉 Parquet+MP4 数据结构（1 天）',
        desc: '克隆 LeRobot，拉取标准仿真数据集并编写脚本检查帧率、动作维度、统计分布与视频时间戳对齐情况。',
        commands: `conda create -n lerobot python=3.10 -y && conda activate lerobot
git clone https://github.com/huggingface/lerobot.git && cd lerobot
pip install -e ".[pusht,aloha]"

# 可视化数据集轨迹与图像帧，理解 state/action 归一化字段
python -m lerobot.scripts.visualize_dataset \\
  --repo-id lerobot/pusht --episode-index 0`,
        keyPoints: [
          '重点读懂 LeRobotDataset 中 delta_timestamps 是如何自动组装观测历史 T_o 与动作块 T_p 的',
          '检查 stats.json 中的 mean/std 与 min/max 归一化对训练收敛的影响',
        ],
      },
      {
        step: 'Step 2',
        title: '训练 Diffusion Policy 与 ACT 强基线（3 天）',
        desc: '在相同任务（如 PushT 和 Aloha Transfer Cube）上分别训练 Diffusion Policy（DDIM 10–16 步）与 ACT，记录完整训练曲线与单步推理延迟。',
        commands: `# 1. 训练 Diffusion Policy (U-Net 骨干 + DDIM 快速采样)
python -m lerobot.scripts.train \\
  --policy.type=diffusion \\
  --dataset.repo_id=lerobot/pusht \\
  --env.type=pusht \\
  --steps=100000 --batch_size=64

# 2. 训练 ACT (CVAE + Transformer + Action Chunking)
python -m lerobot.scripts.train \\
  --policy.type=act \\
  --dataset.repo_id=lerobot/aloha_sim_transfer_cube_human \\
  --env.type=aloha --env.task=AlohaTransferCube-v0 \\
  --steps=100000 --batch_size=8`,
        keyPoints: [
          '务必用 torch.cuda.synchronize() 测出两者的单步推理延迟（ms）与最大可行闭环频率（Hz）',
          '评测时固定 3 个随机种子、每次跑满 50 个回合，拒绝单次偶然高分',
        ],
      },
      {
        step: 'Step 3',
        title: '核心超参消融与多峰平均化现象验证（3–4 天）',
        desc: '围绕面试最高频追问设计 4 组单变量消融实验，并录下失败案例。',
        commands: `# 消融实验矩阵：
# 1) Action Horizon K 对比: K = 1, 4, 8, 16 (固定 Prediction Horizon H = 16)
# 2) ACT Temporal Ensembling 开关对比 (尤其在多峰 PushT 绕行任务上观察是否“平均撞墙”)
# 3) 数据缩放曲线: 分别用 10% / 25% / 50% / 100% episodes 训练
# 4) OOD 扰动: 给输入图像加 ColorJitter/GaussianBlur 或扰动物体初始位姿`,
        keyPoints: [
          '在多峰绕行场景验证“开启 Temporal Ensembling 反而降低成功率”这一经典反直觉现象',
          '把所有失败轨迹人工回看分类为：定位偏移 / 接触滑脱 / 死锁循环 / 超时四类',
        ],
      },
    ],
    hyperparams: [
      { name: 'Diffusion (T_o, T_p, T_a)', value: '(2, 16, 8)', note: '经典黄金配比；T_a 越小闭环越灵敏但更耗时' },
      { name: 'DDIM 推理步数', value: '10–16 步（训练 100 步）', note: '比 DDPM 100 步提速 6× 且成功率几乎无损' },
      { name: 'ACT Chunk Size k / KL 权重 β', value: 'k = 50–100, β = 10', note: 'β 过小会导致潜空间退化，过大则欠拟合动作细节' },
      { name: '视觉增强（关键）', value: 'RandomCrop + ColorJitter', note: '显著提升相机微抖与光照扰动下的泛化' },
    ],
    ablations: [
      { exp: 'A1：执行步数 T_a 权衡 (1 vs 4 vs 8 vs 16)', setup: 'PushT & AlohaTransferCube', metric: 'T_a=8 达到成功率与闭环纠偏最优平衡；T_a=16 开环漂移严重', takeaway: '直观量化 Action Chunking 的开环/闭环折中' },
      { exp: 'A2：ACT vs DP 推理延迟与多峰表现', setup: 'RTX 4090 单帧推理测速', metric: 'ACT ~6ms (>100Hz) vs DP-DDIM10 ~24ms (~40Hz)，但多峰任务 DP 胜出 12%+', takeaway: '回答“实际项目选 ACT 还是 DP”的实证依据' },
      { exp: 'A3：视觉 ColorJitter 抗扰动消融', setup: '测试集随机改变桌面亮度 ±30%', metric: '无增强成功率暴跌 40%+；加入增强后恢复至原水平 90%+', takeaway: '证明纯视觉模仿对光照分布偏移极度敏感' },
    ],
    pitfalls: [
      { symptom: '训练 Loss 降得很低，但仿真评测成功率接近 0%', cause: '训练与推理使用的归一化统计量（mean/std 或 min/max）不一致，或图像通道 RGB/BGR、归一化 [0,1]/[0,255] 不匹配', fix: '打印推理输入张量的 min/max/mean 并与 DataLoader 逐项比对' },
      { symptom: '机械臂在物体旁边反复小幅颤抖卡死', cause: '示教数据包含大量人类发呆静止帧，或动作块太短引发非马尔可夫迟疑', fix: '清洗静止帧（滤除 ||Δq|| < ε 的连续帧），适当增大 Action Chunk 长度' },
    ],
    resumeBullets: [
      '基于 Hugging Face LeRobot 统一代码栈系统复现并对比 ACT 与 Diffusion Policy（DDIM），围绕动作块执行长度 (T_p, T_a)、Temporal Ensembling 与数据规模设计多组单变量消融实验，量化验证了多峰任务中时间集成平均化导致性能下降的边界条件。',
      '构建包含光照变化、相机微抖与初始位姿外推的 OOD 鲁棒性测试集，通过多视角图像数据增强与静止帧清洗，将扰动场景下的任务成功率提升 32%，并输出完整的失败模式归因报告与单步延迟 Profiling 基准。',
    ],
    interviewQAs: [
      { q: '为什么 ACT 开启 Temporal Ensembling 在某些任务上反而变差？', a: 'Temporal Ensembling 对多个历史时刻预测的动作做指数加权平均；在存在两条对称可行路径（如从左或从右绕过障碍）的多峰任务中，相邻帧可能采样到不同分支，加权平均会输出不可行的中间撞墙动作。' },
      { q: 'Diffusion Policy 的 T_o 观测历史为什么通常只取 2 帧，不取 16 帧？', a: '2 帧已足够提供一阶速度隐式信息；过长的视觉历史会导致极高的计算量，且容易诱发 Causal Confusion（模型走捷径过度拟合历史动作轨迹而忽略当前视觉变化）。' },
    ],
  },
  {
    slug: 'openpi-vla-finetune',
    title: '项目 3：OpenPI (π0 / π0.5) 或 GR00T N1.x 单卡 LoRA 微调 + LIBERO-Plus/Para 鲁棒性评测',
    shortTitle: 'OpenPI / GR00T 微调与评测',
    track: 'VLA 算法杀手锏',
    level: 'VLA 岗位核心（2–3 周）',
    duration: '2–3 周',
    hardware: '单卡 RTX 4090 / A100 (24GB–80GB，24G 走 LoRA+bf16)',
    desc: '针对 2026 年 Clean LIBERO 已饱和的痛点，在单卡 24G/多卡环境下完成 OpenPI（π0/π0.5）或 NVIDIA GR00T N1.x 的 LoRA 微调，并在 LIBERO-Plus（视觉/位姿扰动）与 LIBERO-Para（指令改写）上做多轴鲁棒性与推理延迟优化评测。',
    whyItMatters: '2026 年 VLA 算法岗 JD 明确要求“熟悉 OpenPI / GR00T 微调与部署全流程”。本项目直接把最新 2026 基准（IndustrialVLA-Bench 思路）落地到你的简历，一眼区别于只刷 Clean LIBERO 的普通候选人。',
    tags: ['OpenPI', 'π0 / π0.5', 'GR00T N1.x', 'Flow Matching', 'LoRA', 'LIBERO-Plus'],
    repoRefs: [
      { name: 'Physical Intelligence OpenPI', url: 'https://github.com/Physical-Intelligence/openpi' },
      { name: 'NVIDIA Isaac-GR00T', url: 'https://github.com/NVIDIA/Isaac-GR00T' },
      { name: 'IndustrialVLA-Bench (多轴评测参考)', url: 'https://github.com/xiaoqi-7/IndustrialVLA-Bench' },
    ],
    deliverables: [
      '单卡 24G 可复现的 LoRA 微调配置（含显存监控截图与 Loss 曲线）',
      '三轴统一评测表：Clean LIBERO + LIBERO-Plus（非语言扰动）+ LIBERO-Para（指令改写）',
      '端到端推理延迟拆解（图像预处理 / VLM Prefix / 10步 Flow Matching / 后处理）与编译加速对比',
    ],
    steps: [
      {
        step: 'Step 1',
        title: '拉取 OpenPI / GR00T 权重并跑通零样本 / 官方基线评测（3 天）',
        desc: '部署 OpenPI（支持 JAX 与 PyTorch 生态）或 Isaac-GR00T，先跑通官方预训练权重在标准 LIBERO-Spatial / Object / Goal / Long 上的推理闭环。',
        commands: `# 1. 克隆 OpenPI 并配置 uv / Python 环境
git clone --recurse-submodules https://github.com/Physical-Intelligence/openpi.git
cd openpi
GIT_LFS_SKIP_SMUDGE=1 uv sync

# 2. 启动策略推理服务（分离策略 GPU 进程与仿真环境进程，标准真机部署模式！）
uv run scripts/serve_policy.py policy:checkpoint \\
  --policy.config=pi05_libero --policy.dir=gs://openpi-assets/checkpoints/pi05_libero

# 3. 另一终端运行 LIBERO 评测客户端
python examples/libero/main.py --args.task-suite-name libero_spatial`,
        keyPoints: [
          '重点学习 OpenPI 的 Client-Server 异步通信架构（WebSocket），这就是真实机器人端云/机载部署的标准范式',
          '记录 Clean 四套任务的基线成功率与单次 Chunk 推理耗时',
        ],
      },
      {
        step: 'Step 2',
        title: '单卡 24G LoRA + 分位数归一化微调实践（4–5 天）',
        desc: '针对特定数据集计算 Quantile Normalization 统计量，配置冻结 VLM 主干 + LoRA（r=16）+ Action Expert 微调，并验证数据增强与指令同义改写扩增。',
        commands: `# 1. 计算自定义数据集的分位数归一化统计量 (norm_stats.json)
uv run scripts/compute_norm_stats.py --config-name pi0_libero_low_mem_finetune

# 2. 开启低显存 LoRA 微调（适配单卡 24GB 4090）
XLA_PYTHON_CLIENT_MEM_FRACTION=0.9 uv run scripts/train.py pi0_libero_low_mem_finetune \\
  --exp-name=libero_lora_aug_v1 --overwrite`,
        keyPoints: [
          '如果手头是 PyTorch 路线，也可以同等流程跑 NVIDIA Isaac-GR00T 的 LoRA 微调脚本',
          '构造指令改写增强（用 LLM 对原始 Prompt 生成 10 种等价自然语言表达混入训练），专门攻坚 LIBERO-Para 掉点问题',
        ],
      },
      {
        step: 'Step 3',
        title: '多轴鲁棒性评测与推理延迟 Profiling（4 天）',
        desc: '复刻 IndustrialVLA-Bench 思路，评测 Clean / 扰动 / 改写三轴分数，并用 torch.compile / 减少 Flow Matching 步数（10 → 5 步）测出速度-精度帕累托前沿。',
        commands: `# 推理 Profiling 重点拆解 4 段耗时：
# 1. Image Resize & Normalize (CPU→GPU)
# 2. VLM Prefix Forward + KV Cache 生成 (只算 1 次)
# 3. Flow Matching Action Expert Euler Steps (对比 N = 2, 5, 10 步)
# 4. Action Denormalization & Chunk Execution`,
        keyPoints: [
          '展示 Flow Matching 5 步 vs 10 步的延迟收益与精度损失曲线，这是面试官最爱的工程量化数据',
          '对比“未加指令改写微调”与“加入同义改写 + 视觉增强微调”在 OOD 上的显著回升',
        ],
      },
    ],
    hyperparams: [
      { name: 'LoRA Rank r / Alpha', value: 'r = 16, alpha = 32 (作用于 q/k/v/o_proj)', note: '兼顾显存压缩与微调表达力' },
      { name: '混合精度与优化器', value: 'bf16 + AdamW (lr=2.5e-5, cosine decay)', note: '严禁在 VLM 骨干上使用过大学习率防止灾难性遗忘' },
      { name: '动作归一化方式', value: '1%–99% Quantile Normalization', note: '比 Mean-Std 更抗遥操作异常离群点' },
      { name: 'Flow Matching 去噪步数', value: '默认 10 步（可消融 5 步加速）', note: '配合前缀 KV Cache 复用，单步耗时极低' },
    ],
    ablations: [
      { exp: 'A1：Clean vs 扰动 vs 指令改写三轴诊断', setup: '3 随机种子固定 Checkpoint 评测', metric: 'Clean 96% → 视觉/位姿扰动跌至 ~74%，指令改写跌至 ~68%', takeaway: '直击 2026 评测痛点，证明 Clean 刷榜不可信' },
      { exp: 'A2：指令同义改写 + 视觉扰动增强微调', setup: 'LoRA 微调阶段注入 10× 改写指令与亮度/视角微扰', metric: '指令改写成功率回升 +14.5%，视觉扰动回升 +9.2%，Clean 无掉点', takeaway: '低成本数据工程显著修复泛化短板' },
      { exp: 'A3：Flow Matching 步数 (10 vs 5 vs 2) + 编译优化', setup: 'RTX 4090 端到端单次 Chunk 推理测速', metric: '5 步 + compile 延迟下降 ~34%，Clean 成功率仅降 <1%', takeaway: '提供真机高频部署的速度-精度权衡依据' },
    ],
    pitfalls: [
      { symptom: '单卡 24G 启动立刻 OOM', cause: '未冻结 VLM 全参或忘记开 Gradient Checkpointing / LoRA，或 JAX 默认预占 90% 显存冲突', fix: '使用 low_mem_finetune LoRA 配置、减小 batch_size 并用梯度累积维持等效大 Batch' },
      { symptom: '微调几百步后模型完全不听语言指令了', cause: '任务 Prompt 单一且学习率偏大，模型走捷径只看图像不看文本（Language Collapse）', fix: '降低 VLM LoRA 学习率，混入多任务与同义改写指令维持语言条件注意力' },
    ],
    resumeBullets: [
      '基于 OpenPI（π0/π0.5）/ NVIDIA GR00T 框架，在单卡 24GB 显存下完成 bf16 + LoRA + Quantile 归一化微调全链路搭建，并采用 Client-Server 异步推理架构复现标准真机部署通信范式。',
      '针对传统 LIBERO 清洁基准饱和问题，构建 Clean / 视觉位姿扰动（LIBERO-Plus）/ 指令改写（LIBERO-Para）三轴评测与推理延迟 Profiling 体系；通过同义指令扩增与视觉增强微调将改写鲁棒性提升 14.5%，并结合 Flow Matching 步数消融与编译优化将单次动作块推理延迟降低 34%。',
    ],
    interviewQAs: [
      { q: '为什么 π0 / π0.5 在推理 10 步去噪时速度能这么快？', a: '因为架构采用分块 Causal Attention Mask：昂贵的 VLM 视觉与语言 Prefix 只需前向计算 1 次并缓存 KV Cache，后续 10 步欧拉积分仅在轻量的 Action Expert（300M–860M）上运行并复用 Prefix KV。' },
      { q: '微调 VLA 时为什么推荐使用 1%–99% 分位数归一化而不是 Mean-Std？', a: '真实遥操作轨迹常包含极少数抖动毛刺或异常离群点，会严重拉偏 Min-Max 和方差，压缩正常动作区间的有效分辨率；1%–99% 分位数归一化配合裁剪能把绝大部分正常动作均匀映射到 [-1, 1]。' },
    ],
  },
  {
    slug: 'vla-residual-rl',
    title: '项目 4：冻结 Base 模仿/VLA 策略 + 有界 Residual RL 后训练（控制+DRL 专属王牌！）',
    shortTitle: 'VLA / DP + Residual RL 后训练',
    track: '控制+DRL 交叉王牌',
    level: '差异化核武器（2–3 周）',
    duration: '2–3 周',
    hardware: '单卡 RTX 3090 / 4090 (16–24GB VRAM)',
    desc: '针对纯模仿学习在接触密集型任务（如轴孔装配 Peg-in-Hole、精细插入、物体位姿外推）遇到分布偏移无法自恢复的痛点，冻结预训练 Diffusion Policy / VLA 作为 Base Policy，叠加有界 Residual RL（SAC / PPO）残差策略实现安全高效后训练！',
    whyItMatters: '这是为你“控制+DRL 硕士”量身打造的核武器级项目！2026 年行业最热主线就是 π*0.6 (ReCAP) 与真机 RL 后训练，而这个项目单卡可跑、数学严谨、实验曲线极其漂亮，无论投 VLA 岗还是 RL 岗都能直接碾压同龄人。',
    tags: ['Residual RL', 'VLA 后训练', 'SAC / PPO', '接触密集操作', 'ManiSkill / Robomimic'],
    repoRefs: [
      { name: 'ManiSkill3 (GPU 并行操作仿真)', url: 'https://github.com/haosulab/ManiSkill' },
      { name: 'HIL-SERL (UC Berkeley 真机/仿真高效 RL)', url: 'https://github.com/rail-berkeley/hil-serl' },
      { name: 'π*0.6 ReCAP 论文参考', url: 'https://arxiv.org/abs/2511.14759' },
    ],
    deliverables: [
      '冻结 Base Policy + 有界零初始化 Residual Policy 完整 PyTorch 代码',
      '三方对比曲线：纯 Base IL vs 纯从零 RL vs Base + Residual RL（样本效率 + 最终成功率 + 接触力峰值）',
      '安全边界消融报告（不同残差限幅 α 与 Critic Warmup 对训练稳定性的影响）',
    ],
    steps: [
      {
        step: 'Step 1',
        title: '搭建接触密集型仿真任务与弱 Base 策略（3 天）',
        desc: '在 ManiSkill3（支持 GPU 并行机械臂操作！）或 Robomimic 上选取 PegInsertion / Square / NutAssembly 等高精度接触任务，故意只用少量示教（如 20–30 条）训练一个成功率约 45%–60% 的 Base 模仿策略。',
        commands: `# 安装 ManiSkill3 (GPU 并行精细操作仿真，单卡 4090 极快)
pip install mani_skill torch gymnasium

# 任务推荐：PegInsertionSide-v1 (轴孔装配) 或 PickCube-v1 (带位姿外推)
# 先用 25 条示教轨迹训练一个中等成功率的 Base Diffusion Policy / ACT 并冻结权重`,
        keyPoints: [
          '故意用少量示教制造真实的“Base 策略能接近目标，但精细对准阶段成功率只有 ~50%”场景，精准对应真实工业落地痛点！',
          '记录 Base 策略在接触阶段的最大接触力与卡死失败分布',
        ],
      },
      {
        step: 'Step 2',
        title: '构建有界零初始化 Residual RL 模块（4–5 天）',
        desc: '设计轻量残差策略网络，将末端位姿误差与关节力矩/接触力反馈接入状态空间，以严格限幅方式叠加到 Base 动作上。',
        commands: `# 核心动作合成公式（真机安全关键！）：
# a_exec = a_base.detach() + alpha * torch.tanh(residual_actor(obs, a_base, wrench))
# 其中：
# 1. residual_actor 最后一层 weight & bias 全部初始化为 0（保证初始策略 ≡ Base Policy）
# 2. alpha = 0.02m (位置) / 0.05rad (姿态)，将探索锁死在安全走廊内
# 3. Critic Warmup：前 5000 步冻结 Actor，仅收集 Base+微噪轨迹预热 Q 网络`,
        keyPoints: [
          '使用 Off-policy SAC（配合 LayerNorm + 双 Q + 50% 示教/50% 在线混合 Buffer，即 RLPD 思路）或 GPU 并行 PPO',
          'Reward 设计：稀疏任务成功 (+10) + 阶段对齐 Shaping + 过大接触力惩罚 (-w * ||F_ext||) + 残差幅值正则 (-λ * ||Δa||²)',
        ],
      },
      {
        step: 'Step 3',
        title: '完成三方基线对比与关键稳定性消融（4–5 天）',
        desc: '绘制完整的 Sample Efficiency 曲线，并验证零初始化、Critic Warmup、接触力惩罚三项工程技巧各自带来的收益。',
        commands: `# 必做 4 组实验曲线：
# 1. Base IL Only (水平虚线基准，约 52%)
# 2. Pure RL from Scratch (从零 SAC/PPO，同等步数下难以收敛或探索极慢)
# 3. Base + Residual RL (无 Critic Warmup vs 有 Critic Warmup)
# 4. Base + Residual RL (引入接触力反馈与过力惩罚，观察峰值接触力大幅下降)`,
        keyPoints: [
          '展示在 50k–100k 交互步内成功率从 ~52% 跃升至 90%+，同时平均峰值接触力下降 30%+，完美契合“控制+DRL”人设！',
        ],
      },
    ],
    hyperparams: [
      { name: '残差限幅 α', value: '位置 ±1.5–2.0 cm，旋转 ±0.05 rad', note: '太大破坏基线安全，太小无法纠正大偏移' },
      { name: 'Critic Warmup 步数', value: '5,000 – 10,000 env steps', note: '防止初始随机 Critic 梯度把好好的 Base 策略带偏' },
      { name: 'SAC UTD Ratio / Critic 结构', value: 'UTD = 4–10, MLP + LayerNorm', note: 'LayerNorm 是 RLPD/HIL-SERL 高样本效率稳定的核心' },
      { name: '残差动作正则权重 λ', value: '1e-2 ~ 5e-2', note: '鼓励“非必要不干预”，只在接触纠偏关键帧输出残差' },
    ],
    ablations: [
      { exp: 'A1：纯 IL vs 纯 RL vs Base+Residual RL', setup: '轴孔装配任务（仅 25 条示教）', metric: '纯 IL 52% | 纯 RL 18% | Base+Residual RL 92%（仅需 80k 步）', takeaway: '铁证“IL 预训练 + RL 后训练”碾压单一范式' },
      { exp: 'A2：有无零初始化 & Critic Warmup', setup: '观察前 10k 步训练曲线', metric: '无 Warmup 初期成功率暴跌至 10% 后缓慢爬升；有 Warmup 全程无性能回撤', takeaway: '证明方案具备真机安全微调可行性' },
      { exp: 'A3：引入接触力观测与过力惩罚', setup: '统计装配过程峰值接触力', metric: '最大接触力降低 35%，卡死失败率下降 70%', takeaway: '直接亮出控制工程的力控柔顺专业壁垒' },
    ],
    pitfalls: [
      { symptom: '一开启 Residual RL，原本 50% 的 Base 成功率立刻掉到 0%', cause: '未做输出层零初始化或 Critic 尚未训准就大幅更新 Actor', fix: '强制零初始化最后一层，并锁定前 5k 步只训 Critic、不更新 Actor' },
      { symptom: 'Base 策略带 Action Chunking，和单步高频 Residual RL 频率对不上', cause: 'Base 输出 16 步块（10Hz），残差策略每步运行（50Hz）时状态未对齐', fix: '把当前步正在执行的 Base 动作 a_base[t] 作为显式条件输入 Residual Actor，使两者天然异步解耦' },
    ],
    resumeBullets: [
      '针对纯模仿学习在接触密集型操作中抗偏移与自恢复能力不足的问题，设计并实现“冻结 Base 策略（Diffusion Policy）+ 有界 Residual RL（SAC + LayerNorm）”后训练框架，在轴孔装配任务上仅用 25 条示教 + 80k 交互步将成功率由 52% 提升至 92%（同预算从零 RL 仅 18%）。',
      '结合控制工程安全理念，引入输出层零初始化、Critic Warmup 与有界残差走廊（±2cm），消除 RL 初期性能回撤；将接触力反馈与过力惩罚纳入残差状态与奖励函数，使装配过程峰值接触力降低 35%，卡死失败率下降 70%。',
    ],
    interviewQAs: [
      { q: '为什么选择 Residual RL 而不是直接用 PPO/GRPO 微调整个 VLA 大模型？', a: '全参在线 RL 微调数 B 级 VLA 存在三大难题：显存与算力开销巨大、容易发生视觉语言灾难性遗忘、探索动作无界导致真机撞机。Residual RL 冻结底座并严格限幅残差，既安全又样本高效，还能以更高频率吃入触觉/力控反馈。' },
      { q: '你的 Residual RL 方案和 Physical Intelligence 的 π*0.6 (ReCAP) 有什么异同？', a: '两者都旨在用经验 RL 突破纯模仿上限。ReCAP 通过 Advantage-Conditioned Supervised Learning 直接把优势标签喂给通用 VLA，更适合统一吞下海量多任务异构数据与人工纠偏；而 Residual RL 更适合在特定高精接触任务上以极低算力和高频力控闭环实现快速专精提效，两者完全可以互补。' },
    ],
  },
  {
    slug: 'so101-real-robot-loop',
    title: '项目 5：千元级 SO-101 / LeRobot 桌面机械臂全链路真机闭环（打破纯仿真死穴）',
    shortTitle: 'SO-101 低成本真机闭环',
    track: '低成本真机闭环',
    level: '强烈推荐加分（2 周 / ~2000元）',
    duration: '2 周',
    hardware: 'SO-101 主从双臂套件 (~1500–2500 元) + 2 个 USB 摄像头 + 任意 GPU 主机',
    desc: '用极低预算亲手组装开源 SO-101 主从遥操作机械臂，跑通硬件标定、多视角同步采数、数据清洗、ACT / SmolVLA 训练与真机闭环部署，并记录真实物理世界排障日志。',
    whyItMatters: '2026 年秋招/社招真机经验极其值钱。哪怕只是千元级开源桌面臂，只要你亲手踩过光照反光、舵机热漂、标定偏移、线缆拉力和安全限幅的坑，面试时就能秒杀 80% 没摸过真机的候选人！',
    tags: ['SO-101', 'LeRobot', '真机遥操作', 'SmolVLA / ACT', '物理排障'],
    repoRefs: [
      { name: 'SO-ARM100 / SO-101 开源硬件仓库', url: 'https://github.com/TheRobotStudio/SO-ARM100' },
      { name: 'LeRobot SO-101 官方真机教程', url: 'https://huggingface.co/docs/lerobot' },
    ],
    deliverables: [
      '真机任务一镜到底测试视频（连续执行 20 次抓取放置，含外部干扰复位测试）',
      '数据采集规范文档 + 自动清洗脚本（静止帧裁剪、丢帧检测）',
      '《真机物理排障 8 坑实录》与安全看门狗代码（写入网站图解区）',
    ],
    steps: [
      {
        step: 'Step 1',
        title: '硬件组装、舵机 ID 配置与零位标定（2–3 天）',
        desc: '按 SO-101 开源清单采购 3D 打印件 + Feetech STS3215 舵机 + 2 颗 USB 相机（顶视 + 腕部），配置主臂（Leader）与从臂（Follower）总线并完成标定。',
        commands: `# 查找串口并运行 LeRobot 标定与遥操作测试
python -m lerobot.find_port
python -m lerobot.calibrate --robot.type=so101_follower --robot.port=/dev/ttyACM0
python -m lerobot.teleoperate \\
  --robot.type=so101_follower --teleop.type=so101_leader`,
        keyPoints: [
          '务必用刚性支架把基座与顶视相机牢牢夹紧在桌面，相机挪动 1cm 就会导致策略大幅掉点！',
          '腕部相机走线留足余量并扎带固定，防止关节极限位拉断 USB 线',
        ],
      },
      {
        step: 'Step 2',
        title: '高质量遥操作采数与数据质检（3–4 天）',
        desc: '围绕 1–2 个清晰任务（如“按颜色分拣积木”或“抓取放入收纳盒”）采集 50–80 条包含空间位置覆盖与人工纠偏片段的轨迹。',
        commands: `# 使用 LeRobot 录制 60 条真机双视角示教轨迹（30Hz）
python -m lerobot.record \\
  --robot.type=so101_follower \\
  --dataset.repo_id=your_name/so101_sort_blocks \\
  --dataset.num_episodes=60 --dataset.fps=30 \\
  --dataset.single_task="Pick the red cube and place it into the blue bin"`,
        keyPoints: [
          '不要只在桌面同一个点反复采 60 次！把目标区域划成 3×3 网格均匀覆盖，并刻意采集 10 条“抓偏后重新调整抓稳”的恢复轨迹',
          '写脚本检查相机与舵机时间戳偏差和静止死区占比',
        ],
      },
      {
        step: 'Step 3',
        title: '训练 ACT / SmolVLA 并部署带安全保护的真机闭环（4 天）',
        desc: '先用 ACT 跑通 85%+ 真机基线，再微调轻量 VLA（如 SmolVLA 450M）实现双指令语言切换任务，同时封装单步幅值限幅与急停看门狗。',
        commands: `# 训练 SmolVLA 轻量具身大模型（单卡 16G/24G 即可微调并 20Hz+ 真机推理）
python -m lerobot.scripts.train \\
  --policy.path=lerobot/smolvla_base \\
  --dataset.repo_id=your_name/so101_sort_blocks \\
  --steps=20000 --batch_size=16`,
        keyPoints: [
          '连续测试 20 次记录真实成功率、平均完成耗时与外部人为挪动物体时的实时重规划表现',
        ],
      },
    ],
    hyperparams: [
      { name: '采集与控制频率', value: '30 Hz (双相机 640×480)', note: '注意关闭 USB 相机自动曝光与自动白平衡，防止画面闪烁' },
      { name: '示教数量', value: '单任务 50–80 条，双指令 100+ 条', note: '覆盖 3×3 空间网格比盲目重复更有价值' },
      { name: '安全限幅', value: '单步最大关节变化 Δq_max = 0.08 rad', note: '防止模型抽风打坏 3D 打印连杆' },
    ],
    ablations: [
      { exp: 'A1：仅顶视相机 vs 顶视 + 腕部双视角', setup: '真机 20 次连续抓取测试', metric: '单顶视 45% → 顶视+腕部 85%（精细对准误差显著下降）', takeaway: '真机手眼闭环几乎离不开腕部视角' },
      { exp: 'A2：是否加入失败恢复示教轨迹', setup: '抓取中途人为轻推积木 2cm', metric: '恢复成功率由 15% 提升至 70%', takeaway: '验证 DAgger / 纠偏数据对闭环鲁棒性的决定性作用' },
    ],
    pitfalls: [
      { symptom: '白天采的数，晚上开台灯一部署就抓偏', cause: '桌面强烈反光与色温漂移导致视觉分布偏移', fix: '使用哑光桌垫 + 锁定相机曝光参数 + 训练时开启 ColorJitter 增强' },
      { symptom: '连续运行 15 分钟后夹爪闭合不到位', cause: '舵机持续堵转过热触发内部力矩保护衰减', fix: '给夹爪闭合目标角留出软缓冲余量，限制最大堵转电流并增加间歇休息逻辑' },
    ],
    resumeBullets: [
      '独立搭建低成本 SO-101 主从双臂真机平台与 LeRobot 多视角同步采集管线，设计覆盖 3×3 空间网格与人工纠偏恢复的 80 条真机示教集，完成静止帧裁剪与数据质检闭环。',
      '部署 ACT 与轻量 VLA（SmolVLA）至真机实现自然语言条件分拣，加入单步关节变化限幅、NaN 拦截与看门狗保护；通过引入腕部视角与恢复轨迹数据，将 20 次连续真机测试成功率由 45% 提升至 85%（含外力微扰恢复）。',
    ],
    interviewQAs: [
      { q: '在真机部署中，你觉得最容易被忽视但影响最大的工程细节是什么？', a: '三个细节：一是相机自动曝光/白平衡和桌面反光会造成巨大视觉域偏移；二是腕部视角对于弥补机械臂自身遮挡至关重要；三是示教数据必须包含“偏离后重新张开夹爪二次对齐”的恢复片段，否则真机一旦没抓牢就会原地死循环。' },
    ],
  },
];

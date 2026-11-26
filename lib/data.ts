export interface RouteStage {
  phase: string;
  title: string;
  duration: string;
  goal: string;
  checklist: string[];
  docSlugs: string[];
  projectSlug?: string;
}

export interface LearningRoute {
  slug: string;
  title: string;
  badge: string;
  fitFor: string;
  desc: string;
  color: string;
  salaryRange: string;
  stages: RouteStage[];
}

export const routes: LearningRoute[] = [
  {
    slug: 'dual-track-control-drl',
    title: '控制+DRL 硕士 12 周双轨保底冲刺路线',
    badge: '最推荐（为你定制）',
    fitFor: '控制科学与工程硕士 + DRL 背景，尚未在 VLA 与 RL 运控间彻底定死',
    desc: '以 RL 运控（本专业降维打击）为保底基本盘，以 VLA 微调 + Residual RL 后训练（2026 最稀缺交叉位）为高薪冲刺点，12 周产出两份差异化简历。',
    color: '#67e8f9',
    salaryRange: '校招 50–80 万 / 社招 35–70K',
    stages: [
      {
        phase: 'Week 1–3',
        title: '阶段一：打通机器人学与 RL 运控基本盘',
        duration: '3 周',
        goal: '把控制理论和 DRL 迁移到足式/人形运控，拿下第一个高含金量 Sim2Sim 复现项目',
        checklist: [
          '精读《控制+DRL 选岗指南》《机器人数学与动力学》《RL 运动控制与 WBC》',
          '搭建 Isaac Lab + MuJoCo 环境，跑通 Unitree Go2/G1 行走基线',
          '完成 4 组消融实验（域随机化、延迟、外力推搡、Isaac→MuJoCo Sim2Sim）',
          '录制 30 秒对比动图并撰写 Sim2Sim 排障日志',
        ],
        docSlugs: ['00-control-drl-guide', '02-robot-math-dynamics', '03-rl-locomotion-wbc', '04-sim2real-guide'],
        projectSlug: 'isaac-locomotion-sim2sim',
      },
      {
        phase: 'Week 4–6',
        title: '阶段二：切入模仿学习与 VLA 工具链',
        duration: '3 周',
        goal: '吃透 Action Chunking、Diffusion Policy、Flow Matching 与 π0~π0.7 架构演进',
        checklist: [
          '精读《模仿学习：BC/ACT/DP》《VLA 演进：π0 到 π0.7 与 GR00T N1.7》',
          '在 LeRobot 上复现 ACT 与 Diffusion Policy 并完成超参 (H, K) 消融',
          '构造光照/位姿 OOD 扰动测试集并统计 Failure Mode 占比',
          '白板手写 Flow Matching 损失函数与 10 步欧拉采样代码',
        ],
        docSlugs: ['05-imitation-act-dp', '06-vla-pi0-to-pi07'],
        projectSlug: 'lerobot-act-dp-bench',
      },
      {
        phase: 'Week 7–9',
        title: '阶段三：打造“控制+DRL”差异化杀手锏',
        duration: '3 周',
        goal: '在 VLA 赛道做出别人做不了的“VLA 微调 + Residual RL 后训练”亮点',
        checklist: [
          '精读《VLA+RL 后训练与世界模型》《数据闭环与真机部署工程》',
          '完成 OpenPI / GR00T N1.x LoRA 微调并在 LIBERO-Plus/Para 上测延迟与鲁棒性',
          '冻结 Base 策略，叠加有界 Residual RL（SAC/PPO）在接触密集任务上实现成功率跃升',
          '（可选加分）组装千元级 SO-101 机械臂，补齐真机采数与闭环部署经历',
        ],
        docSlugs: ['07-vla-plus-rl-world-model', '08-data-lerobot-deploy'],
        projectSlug: 'vla-residual-rl',
      },
      {
        phase: 'Week 10–12',
        title: '阶段四：高频八股、手撕代码与分批投递',
        duration: '3 周',
        goal: '完成两版简历包装、刷透 28 道高频真题与 5 个手撕模块，拿下核心实习/正式 Offer',
        checklist: [
          '刷完本站 28 道高频题并能脱离笔记 30 秒口述核心结论',
          '手撕 PPO+GAE、Flow Matching、Temporal Ensembling、四元数旋转与 DLS IK',
          '准备 V1（RL 运控版）与 V2（VLA+RL 版）两份简历，挂上个人图解站与 GitHub',
          '优先投递核心组实习转正与提前批，每次面试后在投递看板沉淀复盘',
        ],
        docSlugs: ['01-embodied-architecture'],
        projectSlug: 'openpi-vla-finetune',
      },
    ],
  },
  {
    slug: 'rl-locomotion',
    title: 'RL 运动控制与全身控制（WBC）专精路线',
    badge: '控制+DRL 最稳保底',
    fitFor: '热爱动力学、控制理论与足式/人形机器人运动控制',
    desc: '聚焦四足/双足/人形运动控制、非对称特权信息训练、MPC+QP-WBC、Sim-to-Real 与全身移动操作（Loco-Manipulation）。',
    color: '#a78bfa',
    salaryRange: '校招 40–65 万 / 社招 25–60K',
    stages: [
      {
        phase: 'Stage 1',
        title: '浮动基动力学、四元数与经典控制',
        duration: '2 周',
        goal: '吃透欠驱动动力学、接触摩擦锥、阻抗/导纳控制与 MPC/QP 实时求解',
        checklist: [
          '手推浮动基动力学方程与质心角动量约束',
          '掌握 Pinocchio 运动学/动力学计算与 OSQP / qpOASES 求解器差异',
          '熟练使用四元数姿态误差与阻尼最小二乘 IK',
        ],
        docSlugs: ['02-robot-math-dynamics'],
      },
      {
        phase: 'Stage 2',
        title: 'Isaac Lab 大规模并行 RL 与 Reward 工程',
        duration: '3 周',
        goal: '掌握 Asymmetric AC、课程学习、防 Reward Hacking 与步态调优',
        checklist: [
          '在 Isaac Lab 中训练 Unitree Go2 / G1 复杂地形行走策略',
          '对比不同 Action Rate、Feet Air Time 与扭矩惩罚权重的影响',
          '实现 Teacher-Student / RMA 历史编码器蒸馏对比实验',
        ],
        docSlugs: ['03-rl-locomotion-wbc'],
        projectSlug: 'isaac-locomotion-sim2sim',
      },
      {
        phase: 'Stage 3',
        title: 'Sim-to-Real / Sim-to-Sim 排障与 C++ 部署',
        duration: '3 周',
        goal: '具备将训练策略零样本迁移至 MuJoCo 及 C++/ONNXRuntime 实时部署的能力',
        checklist: [
          '完成 Isaac Lab → MuJoCo 零样本迁移并逐项排查关节序、PD 参数与延迟',
          '实现延迟缓冲区（20–40ms）与外力抗扰动恢复压测',
          '将策略导出 ONNX/TorchScript 并用 C++ 实现 500Hz PD + 50Hz RL 异步循环',
        ],
        docSlugs: ['04-sim2real-guide', '08-data-lerobot-deploy'],
        projectSlug: 'isaac-locomotion-sim2sim',
      },
    ],
  },
  {
    slug: 'vla-algorithm',
    title: 'VLA / 具身大模型与世界模型路线',
    badge: '2026 最高薪天花板',
    fitFor: '希望冲刺具身大脑核心算法岗（50–80W+），愿意补齐多模态大模型工程',
    desc: '从 ACT / Diffusion Policy 切入，直击 π0 → π0.5 → π*0.6 (ReCAP) → π0.7、GR00T N1.7、世界模型融合与多维鲁棒性评测。',
    color: '#fbbf24',
    salaryRange: '校招 50–80 万+ / 社招 40–70K',
    stages: [
      {
        phase: 'Stage 1',
        title: '模仿学习基石：BC、ACT 与 Diffusion Policy',
        duration: '2–3 周',
        goal: '深刻理解分布偏移、多峰动作分布、Action Chunking 与 DDIM 去噪',
        checklist: [
          '用 LeRobot 跑通 ACT 与 Diffusion Policy 并完成超参消融',
          '能够从数学上解释为何 MSE 在多峰场景失效及 Temporal Ensembling 的隐患',
        ],
        docSlugs: ['05-imitation-act-dp'],
        projectSlug: 'lerobot-act-dp-bench',
      },
      {
        phase: 'Stage 2',
        title: '现代 VLA 架构：π 系列与 GR00T N1.x 深度复现',
        duration: '3–4 周',
        goal: '掌握双专家 MoE、KV Cache 复用、Flow Matching 与单卡 LoRA 微调',
        checklist: [
          '精读 π0、π0.5、π*0.6 (ReCAP)、π0.7 与 GR00T N1.7 架构差异',
          '完成 OpenPI / GR00T 微调并在 LIBERO-Plus/Para 上评测泛化与推理时延',
          '掌握 PyTorch FSDP / bf16 显存估算与训练加速',
        ],
        docSlugs: ['06-vla-pi0-to-pi07', '08-data-lerobot-deploy'],
        projectSlug: 'openpi-vla-finetune',
      },
      {
        phase: 'Stage 3',
        title: 'VLA + RL 后训练与世界模型融合（差异化王牌）',
        duration: '3 周',
        goal: '用你的 DRL 优势突破纯模仿学习天花板，形成降维打击',
        checklist: [
          '实现冻结 Base 策略 + 有界 Residual RL 在接触任务上的闭环提效',
          '深入理解 ReCAP Advantage Conditioning 与世界模型三大流派权衡',
        ],
        docSlugs: ['07-vla-plus-rl-world-model'],
        projectSlug: 'vla-residual-rl',
      },
    ],
  },
  {
    slug: 'real-deployment',
    title: '低成本真机闭环与数据工程路线',
    badge: '打破“纯仿真”死穴',
    fitFor: '缺乏真机经历，想在 2–4 周内以极低成本拿到真机调试与数据闭环经验',
    desc: '通过千元级开源 SO-101 / LeRobot 机械臂，亲自走通硬件标定、遥操作采数、数据清洗、模型部署与物理排障。',
    color: '#4ade80',
    salaryRange: '强力加分项 / 数据与部署岗 20–50K',
    stages: [
      {
        phase: 'Stage 1',
        title: '硬件组装、手眼标定与遥操作数据采集',
        duration: '1–2 周',
        goal: '搭建可重复采集 50–100 条高质量示教轨迹的桌面系统',
        checklist: [
          '完成 SO-101 舵机标定、相机固定与 LeRobot 采集管线配置',
          '实现静止帧过滤、时间同步校验与统计归一化',
        ],
        docSlugs: ['08-data-lerobot-deploy'],
        projectSlug: 'so101-real-robot-loop',
      },
      {
        phase: 'Stage 2',
        title: '策略真机闭环、异步推理与安全兜底',
        duration: '2 周',
        goal: '部署 ACT / SmolVLA 到真机，记录并解决真实物理世界的干扰问题',
        checklist: [
          '实现速度/位置限幅、NaN 拦截与 Watchdog 急停保护',
          '记录至少 5 类真实失败 Case（反光/遮挡/滑脱/延迟）并量化改进效果',
        ],
        docSlugs: ['08-data-lerobot-deploy', '01-embodied-architecture'],
        projectSlug: 'so101-real-robot-loop',
      },
    ],
  },
];

export interface FrontierItem {
  id: string;
  type: 'VLA 模型' | '世界模型' | 'RL 与运控' | '评测基准' | '开源框架' | '产业报告';
  title: string;
  org: string;
  date: string;
  tag: string;
  highlight: string;
  url: string;
  lastVerified: string;
}

export const frontier: FrontierItem[] = [
  {
    id: 'pi07',
    type: 'VLA 模型',
    title: 'π0.7：5B 可引导通用具身基座模型（MEM 记忆 + 世界模型子目标）',
    org: 'Physical Intelligence',
    date: '2026-04',
    tag: 'VLA / 组合泛化 / 跨本体',
    highlight: 'Gemma3 4B + MEM 视频历史压缩 + 860M Flow Matching Action Expert，融合轻量世界模型视觉子目标与策略元数据，单模型媲美 ReCAP 专精模型并首次展示零样本跨本体叠衣。',
    url: 'https://www.pi.website/blog/pi07',
    lastVerified: '2026-11',
  },
  {
    id: 'pistar06',
    type: 'VLA 模型',
    title: 'π*0.6 & ReCAP：基于优势条件强化学习的 VLA 真机自进化',
    org: 'Physical Intelligence',
    date: '2025-11',
    tag: 'VLA + RL / 后训练必读',
    highlight: 'DRL 背景必精读！通过 Advantage Conditioning 统一利用专家示教、自主探索经验与人工纠偏，在咖啡制作/叠衣/折箱等真实长程任务中吞吐翻倍、失败率减半。',
    url: 'https://arxiv.org/abs/2511.14759',
    lastVerified: '2026-11',
  },
  {
    id: 'groot-n17',
    type: 'VLA 模型',
    title: 'NVIDIA Isaac GR00T N1.6 / N1.7 开源人形基础模型',
    org: 'NVIDIA',
    date: '2026-08',
    tag: '开源权重 / 双系统 / 鲁棒性',
    highlight: '开源生态最强基线之一，视觉语言推理与跨本体动作头解耦，在 IndustrialVLA-Bench 与 FlagEval-Robo 中展现优异的相机与跨本体鲁棒性。',
    url: 'https://github.com/NVIDIA/Isaac-GR00T',
    lastVerified: '2026-11',
  },
  {
    id: 'unifolm-wla',
    type: 'VLA 模型',
    title: 'UnifoLM-WLA-1.0：宇树开源 6B 通用人形世界-动作基座',
    org: '宇树科技 Unitree',
    date: '2026-09',
    tag: '开源 6B / 全身操作 / MMDiT',
    highlight: '基于约 2500 小时高质量真机数据训练，引入 MMDiT 动作专家，单模型统筹 64 项全身移动操作与桌面操作，兼容双指夹爪与多种五指灵巧手。',
    url: 'https://github.com/unitreerobotics',
    lastVerified: '2026-11',
  },
  {
    id: 'agibot-go3',
    type: '世界模型',
    title: '智元 GO-3 Preview（WRAM 架构）与 Genie Master 部署后自进化',
    org: '智元机器人 AgiBot',
    date: '2026-09',
    tag: 'WRAM / Physical RSI',
    highlight: '打通预训练、后训练与部署后在线自进化全链路，在上海便利店与手机包装真实业务中把任务成功率从首日 28.6%/50.8% 拉升至 85.7%/98.3%。',
    url: 'https://www.ithome.com/1/030/435.htm',
    lastVerified: '2026-11',
  },
  {
    id: 'puffin-world',
    type: '世界模型',
    title: 'Puffin-World：物理、几何与外观原生三维世界模型（开源）',
    org: '大晓无限 × NTU S-Lab',
    date: '2026-09',
    tag: '3D 世界模型 / 开源数据集',
    highlight: '显式区分物理、几何和外观三类原生 3D 世界状态，配套 16M 数据集，强化机器人行动后环境物理变化的结构化预测。',
    url: 'https://arxiv.org',
    lastVerified: '2026-11',
  },
  {
    id: 'apple-halo',
    type: 'RL 与运控',
    title: 'HALO：Perceptive Humanoid Motion from Simulation（宇树 G1 真机验证）',
    org: 'Apple Robotics',
    date: '2026-11',
    tag: '感知驱动人形运控 / Sim2Real',
    highlight: '苹果研究团队 2026 年 11 月披露的人形自主运动控制系统，在仿真中学到的感知驱动动作零样本部署至宇树 G1，在陌生现实房间自主导航与移动。',
    url: 'https://m.cls.cn/detail/2528115',
    lastVerified: '2026-11',
  },
  {
    id: 'industrial-vla-bench',
    type: '评测基准',
    title: 'IndustrialVLA-Bench：多轴可追溯开放策略评测（LIBERO-Plus / Para / 时延）',
    org: 'Academic / Open Source',
    date: '2026-09',
    tag: '鲁棒性 / 延迟 / 显存评测',
    highlight: '揭示 Clean LIBERO 已饱和（各模型差距仅 1.58 分），而抗扰动（LIBERO-Plus）与指令改写（LIBERO-Para）差距高达 14.6–31.1 分，并给出统一延迟/显存评测框架。',
    url: 'https://arxiv.org/html/2609.25562',
    lastVerified: '2026-11',
  },
  {
    id: 'flageval-robo',
    type: '评测基准',
    title: 'FlagEval-Robo：智源具身大模型仿真 + 真机统一评测榜',
    org: '北京智源研究院 BAAI',
    date: '2026-08',
    tag: '仿真+真机 ATOM-Bench',
    highlight: '统一后训练口径对比 π0.5、GR00T N1.6/1.7、LingBot-VLA-V2、ACoT-VLA、SmolVLA 等开源模型，覆盖 LIBERO/ManiSkill/VLA-Arena/RoboCasa 与真机 ATOM-Bench。',
    url: 'https://embodiedindex.ai/models',
    lastVerified: '2026-11',
  },
  {
    id: 'wm-survey-2026',
    type: '世界模型',
    title: 'Do World Models Make Better Robots?（160 个基准全景综述）',
    org: 'arXiv 2609.29669',
    date: '2026-09',
    tag: '世界模型 vs VLA 深度综述',
    highlight: '盘点 2017–2026 共 160 个评测基准，指出仅 7% 显式构建了世界模型与 VLA 的闭环对照，系统厘清预测指标不等于闭环作业优势的核心方法论。',
    url: 'https://arxiv.org/abs/2609.29669',
    lastVerified: '2026-11',
  },
  {
    id: 'isaac-lab',
    type: '开源框架',
    title: 'NVIDIA Isaac Lab：GPU 大规模并行机器人 RL 仿真标准栈',
    org: 'NVIDIA',
    date: '2026 持续更新',
    tag: 'RL 运控必备 / Sim2Real',
    highlight: 'Isaac Gym 的官方继任者，支持数千个四足/人形/灵巧手环境 GPU 并行训练，原生整合 RSL-RL / SKRL / 域随机化与多种机器人资产。',
    url: 'https://isaac-sim.github.io/IsaacLab/',
    lastVerified: '2026-11',
  },
  {
    id: 'lerobot',
    type: '开源框架',
    title: 'Hugging Face LeRobot & OpenPI：具身模仿学习与 VLA 事实标准代码栈',
    org: 'Hugging Face / Physical Intelligence',
    date: '2026 持续更新',
    tag: 'ACT / DP / SmolVLA / π0',
    highlight: '2026 年社招/校招 VLA JD 最高频点名框架，统一 Parquet+MP4 数据集格式、ACT/Diffusion/SmolVLA/π0 训练推理与 SO-101 低成本真机支持。',
    url: 'https://github.com/huggingface/lerobot',
    lastVerified: '2026-11',
  },
  {
    id: 'caict-tsinghua-2026',
    type: '产业报告',
    title: '清华电子系 × 中国信通院《具身智能发展报告（2026年）》',
    org: '清华大学 / 中国信通院',
    date: '2026-10',
    tag: '产业全景 / 投融资 / 商业落地',
    highlight: '提出模型/数据/本体/算力四要素框架；披露 2026 上半年国内融资大增但进入“从表演转向常态化作业”的冷思考与 2–3 年行业出清周期。',
    url: 'https://www.ee.tsinghua.edu.cn/info/1076/5406.htm',
    lastVerified: '2026-11',
  },
];

export interface JobRole {
  id: string;
  title: string;
  track: 'VLA 大模型' | 'RL 运控' | 'VLA + RL 交叉' | '世界模型' | '数据与部署';
  city: string;
  salary: string;
  degree: string;
  fitScore: string;
  skills: string[];
  companies: string[];
  keyFocus: string;
  date: string;
}

export const jobs: JobRole[] = [
  {
    id: 'vla-algo',
    title: 'VLA / 具身大模型算法工程师',
    track: 'VLA 大模型',
    city: '北京 / 上海 / 深圳 / 杭州',
    salary: '校招 50–80万+ · 社招 40–70K',
    degree: '硕士及以上（顶会/大厂实习强加分）',
    fitScore: '匹配度 85%（补 OpenPI/FSDP）',
    skills: ['PyTorch / JAX', 'OpenPI / LeRobot', 'Flow Matching', 'FSDP / DeepSpeed', 'ROS 2'],
    companies: ['智元', '银河通用', '星海图', '自变量', '千寻智能', '宇树', '字节', '小米', '小鹏'],
    keyFocus: '熟悉 π0~π0.7 / GR00T / OpenVLA 训练与真机部署全链路，能分析数据分布与 OOD 失败归因。',
    date: '2026-11',
  },
  {
    id: 'rl-wbc',
    title: '强化学习运动控制（RL / WBC）算法工程师',
    track: 'RL 运控',
    city: '北京 / 杭州 / 上海 / 深圳',
    salary: '校招 40–65万 · 社招 30–60K',
    degree: '硕士及以上（控制/自动化/机器人强对口）',
    fitScore: '匹配度 98%（本专业原生王牌）',
    skills: ['PPO / SAC', 'Isaac Lab / MuJoCo', 'MPC / QP / Pinocchio', 'Sim2Real', 'C++ / ROS 2'],
    companies: ['宇树', '逐际动力', '松延动力', '众擎', '优必选', '傅利叶', '智元', '小鹏 IRON', '腾讯 Robotics X'],
    keyFocus: '人形/四足运动控制、浮动基动力学、Reward 工程、域随机化、RL+MPC/PD 分层架构与真机调优。',
    date: '2026-11',
  },
  {
    id: 'vla-rl-post',
    title: '具身强化学习算法工程师（真机 RL / VTLA 后训练）',
    track: 'VLA + RL 交叉',
    city: '上海 / 北京 / 深圳',
    salary: '校招 55–85万 · 社招 40–70K',
    degree: '硕士/博士（极稀缺复合岗位）',
    fitScore: '匹配度 96%（差异化降维打击）',
    skills: ['PPO / SAC / TD3 / Offline RL', 'Residual RL / ReCAP', 'VLA / VTLA', '触觉/力控融合', 'PyTorch'],
    companies: ['智元', '新智具身', '星海图', '千寻智能', '星动纪元', '自变量', '阿里/蚂蚁灵波'],
    keyFocus: '利用真机/仿真 RL（Residual RL、ReCAP、Cal-QL）优化 VLA 闭环策略，提升接触密集型任务鲁棒性。',
    date: '2026-11',
  },
  {
    id: 'world-model',
    title: '具身世界模型（World / Video Action Model）算法工程师',
    track: '世界模型',
    city: '北京 / 上海 / 杭州',
    salary: '校招 55–85万 · 社招 40–70K',
    degree: '硕博优先',
    fitScore: '匹配度 75%（需补视频生成/DiT）',
    skills: ['DiT / 视频扩散', 'WAM / Cosmos / DreamZero', 'Model-Based RL', '多机多卡训练'],
    companies: ['大晓无限', '极佳视界', '优必选', '智元', '星海图', '跨维智能', '华为/字节'],
    keyFocus: '视觉-动作联合建模、物理一致性约束、推理延迟压缩与基于世界模型的闭环规划评测。',
    date: '2026-11',
  },
  {
    id: 'data-deploy',
    title: '具身数据闭环 / 真机部署系统工程师',
    track: '数据与部署',
    city: '上海 / 北京 / 杭州 / 深圳',
    salary: '校招 30–50万 · 社招 20–50K',
    degree: '本科及以上（工程能力导向）',
    fitScore: '匹配度 88%（工程落地友好）',
    skills: ['C++ / Python', 'ROS 2 / DDS', 'TensorRT / ONNX', 'UMI / 遥操作', 'LeRobot 数据管线'],
    companies: ['几乎所有头部具身本体与大脑公司均大批量热招'],
    keyFocus: '多传感器毫秒级同步、异步推理管线、端侧低延迟部署、数据质量清洗与安全看门狗。',
    date: '2026-11',
  },
];

export interface CompanyGroup {
  tier: string;
  desc: string;
  companies: { name: string; focus: string; cities: string; tip: string }[];
}

export const companyAtlas: CompanyGroup[] = [
  {
    tier: '一线本体 + 大脑独角兽（最核心主战场）',
    desc: '融资体量大、技术迭代极快，2026 年普遍采用“实习转正”为主的校招策略。',
    companies: [
      { name: '宇树科技 Unitree', focus: '四足/人形运控 + UnifoLM-WLA 开源大脑', cities: '杭州/上海', tip: '极看重 RL 运控、Sim2Real 与硬核工程落地能力' },
      { name: '智元机器人 AgiBot', focus: 'GO-3 WRAM 大脑 + 远征/灵犀本体 + Physical RSI', cities: '上海/北京', tip: '全栈布局，VLA、世界模型、运控、数据均有 HC' },
      { name: '银河通用 Galbot', focus: '合成数据 + 轮式人形操作 + 商超/工业落地', cities: '北京/深圳', tip: '强仿真与操作抓取基因，科研+工程双看重' },
      { name: '星海图 Galaxea', focus: 'G0.5 / Fast-WAM 世界动作模型 + 整机平台', cities: '北京/苏州/上海', tip: '世界模型+VLA 低延迟部署方向热门' },
      { name: '自变量 / 千寻智能 / 星动纪元', focus: '端到端 VLA / 灵巧操作 / 具身基础模型', cities: '北京/深圳/杭州', tip: '大脑核心团队密度高，非常看重 VLA+RL 实战能力' },
      { name: '逐际动力 / 松延动力 / 众擎 / 优必选 / 傅利叶', focus: '双足/人形高动态运控、WBC 与量产整机', cities: '深圳/北京/上海', tip: '控制+DRL 硕士投递 RL 运控/WBC 命中率极高' },
    ],
  },
  {
    tier: '互联网大厂与车企具身团队（平台稳、算力足）',
    desc: '背靠充足算力与成熟制造供应链，抗行业出清风险能力强，对论文与学历门槛也相对严格。',
    companies: [
      { name: '小鹏机器人（IRON）', focus: '车规级人形量产 + 端侧 VLA（图灵芯片）+ 运控', cities: '广州/深圳/上海', tip: '汽车智驾与具身技术栈深度复用' },
      { name: '小米机器人', focus: 'Xiaomi-Robotics-0 VLA + 仿生运控', cities: '北京', tip: '开源与工程并重，校招体系规范' },
      { name: '字节 Seed / 腾讯 Robotics X / 阿里&蚂蚁灵波 / 华为', focus: '基础 VLA、世界模型、多模态与前沿机器人学习', cities: '北京/深圳/上海/杭州', tip: '大厂极其青睐一作顶会或硬核复现+大厂实习经历' },
    ],
  },
  {
    tier: '海外前沿标杆（紧盯论文与开源生态）',
    desc: '定义全球技术范式，其论文和开源权重几乎每季度都会直接变成国内大厂的面试原题。',
    companies: [
      { name: 'Physical Intelligence (π)', focus: 'π0 → π0.5 → π*0.6 (ReCAP) → π0.7', cities: '美国旧金山', tip: 'OpenPI 代码与 π 系列论文是 2026 VLA 面试必考圣经' },
      { name: 'NVIDIA GEAR / Isaac', focus: 'GR00T N1.x + Cosmos + Isaac Lab', cities: '美国/全球', tip: '提供全行业最核心的仿真训练与开源权重基础设施' },
      { name: 'Figure AI / Tesla Optimus / 1X / Apple Robotics', focus: 'Helix 2.5 / 端到端家庭人形 / HALO', cities: '美国/挪威', tip: '关注其系统架构与量产工程演进思路' },
    ],
  },
];

export const resources = [
  { id: 'r1', region: '开源框架', lang: '英文/代码', title: 'NVIDIA Isaac Lab 官方文档与示例库', desc: 'RL 运控第一仿真平台，内置 Unitree/ANYmal/Franka 等全套 RL 任务', url: 'https://isaac-sim.github.io/IsaacLab/' },
  { id: 'r2', region: '开源框架', lang: '英文/代码', title: 'Hugging Face LeRobot', desc: 'ACT、Diffusion Policy、SmolVLA、π0 与 SO-101 真机标准代码栈', url: 'https://github.com/huggingface/lerobot' },
  { id: 'r3', region: '开源模型', lang: '英文/代码', title: 'Physical Intelligence OpenPI (π0 / π0.5)', desc: '学习 Flow Matching VLA 架构、JAX/PyTorch 微调与推理部署的首选源码', url: 'https://github.com/Physical-Intelligence/openpi' },
  { id: 'r4', region: '开源模型', lang: '英文/代码', title: 'NVIDIA Isaac-GR00T', desc: 'GR00T N1.x 开源权重、数据协议与跨本体微调脚本', url: 'https://github.com/NVIDIA/Isaac-GR00T' },
  { id: 'r5', region: '仿真与控制', lang: '英文/代码', title: 'Unitree RL Gym & MuJoCo', desc: '宇树官方四足/人形 RL 训练与 MuJoCo Sim2Sim 部署参考实现', url: 'https://github.com/unitreerobotics/unitree_rl_gym' },
  { id: 'r6', region: '评测榜单', lang: '中/英文', title: 'EmbodiedIndex & FlagEval-Robo', desc: '追踪 2026 开源 VLA 模型在仿真与真机基准上的统一评测水位', url: 'https://embodiedindex.ai/models' },
  { id: 'r7', region: '中文社区', lang: '中文', title: 'VLA-Handbook（开源具身面试与论文手册）', desc: '高频具身面试真题、π 系列精读与工程避坑笔记汇总', url: 'https://github.com/sou350121/VLA-Handbook' },
  { id: 'r8', region: '机器人基础', lang: '英文', title: 'Modern Robotics（西北大学经典教材与课程）', desc: '补齐 SE(3)、旋量理论、正逆运动学与动力学的最佳教材', url: 'https://hades.mech.northwestern.edu/index.php/Modern_Robotics' },
  { id: 'r9', region: '系统中间件', lang: '英文', title: 'ROS 2 官方文档 & Pinocchio 动力学库', desc: '真机通信中间件 ROS 2 与高效 C++/Python 刚体动力学求解库', url: 'https://docs.ros.org/en/rolling/' },
  { id: 'r10', region: '顶会追踪', lang: '英文', title: 'CoRL / RSS / ICRA / IROS 论文索引', desc: '机器人学习与具身智能四大核心顶会，紧跟最新 SOTA 方法', url: 'https://www.corl.org/' },
];

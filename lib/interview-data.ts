export interface InterviewQuestion {
  id: string;
  category: 'VLA 与具身大模型' | 'RL 与运动控制' | '模仿学习与后训练' | 'Sim2Real 与真机部署' | '手撕代码与 C++';
  difficulty: '高频基础' | '进阶必考' | '大厂深挖';
  tracks: string[];
  question: string;
  intent: string;
  quick30s: string;
  deep3min: string;
  followUps: { q: string; a: string }[];
  code?: string;
}

export const interviewQuestions: InterviewQuestion[] = [
  // ================= VLA 与具身大模型 =================
  {
    id: 'vla-1',
    category: 'VLA 与具身大模型',
    difficulty: '高频基础',
    tracks: ['VLA'],
    question: 'VLM 和 VLA 的本质区别是什么？为什么不能直接用 VLM 写几行脚本控制机器人？',
    intent: '考察是否真正理解具身闭环与纯数字多模态模型的边界。',
    quick30s: 'VLM 输入图文、在语言空间自回归输出语义规划（0.5–2Hz），不直接建模物理动作和本体状态；VLA 以 VLM 为语义底座，融合多视角图像、指令和本体状态（Proprioception），直接输出高频连续动作块（10–50Hz）完成闭环执行。',
    deep3min: '如果只用 VLM 调用预设 API（如 grasp(x,y)），在非结构化场景下会受限于三点：① 离散语义指令无法表达柔性物体形变、力控柔顺与精细轨迹；② 缺少本体状态与高频视觉反馈闭环，物体滑脱无法实时纠偏；③ 推理延迟高（>500ms）。2026 年主流方案采用分层融合：VLM 负责慢规划与子目标分解，VLA 负责中频连续动作生成，底层运控负责 500Hz+ 实时跟踪与安全兜底。',
    followUps: [
      { q: '那 VLA 为什么还要用预训练 VLM 初始化，不直接从零训一个视觉-动作网络？', a: '真实机器人交互数据极度稀缺（几千小时 vs 互联网万亿图文 Token）；继承 VLM 权重能带来开放词汇物体识别、空间常识与指令泛化能力，大幅降低真机数据需求。' },
    ],
  },
  {
    id: 'vla-2',
    category: 'VLA 与具身大模型',
    difficulty: '进阶必考',
    tracks: ['VLA'],
    question: 'VLA 的动作表示有哪几种路线？离散 Bin Token、FAST 压缩和 Flow Matching 如何取舍？',
    intent: 'VLA 面试必考核心架构题，直接区分是否读过 OpenVLA / π0 / FAST 源码。',
    quick30s: '主要有三代：① 均匀离散 Bin Token（如 OpenVLA，每维分 256 档），复用 LLM 词表但精度低、自回归慢；② 频域压缩 Token（如 π0-FAST，DCT+BPE 压缩动作块），训练快、指令遵循强但仍需自回归解码；③ 连续 Flow Matching / Diffusion 动作专家（如 π0~π0.7、GR00T），支持 50Hz 高精度连续动作块且仅 10 步即可采样，是目前工业界主流。',
    deep3min: '离散 Token 在高频控制（如 50Hz 双臂 14 维关节）中存在严重冗余：相邻两帧动作差极小，逐维自回归吐 Token 会把序列拉长到几百步导致推理极慢且容易失稳。FAST 利用 DCT 把平滑时域轨迹压到低频系数再用 BPE 编码，Token 数减少数倍。而 Flow Matching 通过构造噪声到真实动作的直线 ODE 路径，配合 VLM 前缀 KV Cache 复用，10 步欧拉积分就能一次生成整个高精度连续动作块，天然适配多峰分布与灵巧操作。',
    followUps: [
      { q: '为什么 π0 用 Flow Matching 而不是传统 DDPM？', a: 'DDPM 走随机弯曲扩散路径，通常需要 50–100 步去噪；Conditional Flow Matching 直接拟合噪声到数据的直线速度场 u = A - ε，轨迹更直，10 步甚至 5 步显式欧拉积分就能达到高精度，大幅降低真机推理延迟。' },
    ],
  },
  {
    id: 'vla-3',
    category: 'VLA 与具身大模型',
    difficulty: '大厂深挖',
    tracks: ['VLA'],
    question: '请完整讲清 π0 → π0.5 → π*0.6 (ReCAP) → π0.7 的演进逻辑与每代解决的核心痛点。',
    intent: '2026 VLA 面试最高频论文系列题，考察是否真正紧跟一线前沿。',
    quick30s: 'π0 确立了“VLM 骨干 + Flow Matching Action Expert”双专家架构；π0.5 通过异构多源联合训练与高层子任务预测解决开放世界陌生环境泛化；π*0.6 提出 ReCAP（优势条件 RL），利用真机自主经验+人工纠偏实现后训练自进化；π0.7 升级至 5B（Gemma3 4B + MEM 视频记忆 + 860M 动作专家），融合轻量世界模型视觉子目标与策略元数据，实现单模型媲美专精 RL 模型并涌现零样本跨本体组合泛化。',
    deep3min: '从工程视角看这条主线极其清晰：① π0 解决了“通用连续灵巧控制怎么建架构”；② π0.5 解决“搬到陌生家庭环境就失效”（异构数据 Co-training）；③ π*0.6 解决“纯模仿学习在真实长程任务中吞吐低、出错救不回来”（离线+在线经验用 Value Function 打优势标签做 Advantage Conditioning，咖啡/叠衣/折箱吞吐翻倍、失败率减半）；④ π0.7 解决“如何把多个专精 RL 模型能力蒸馏回一个可引导、带长程视觉记忆（MEM）的通用基座”。',
    followUps: [
      { q: 'π0.7 的 MEM 编码器解决什么问题？', a: '长程任务（如 10 分钟整理厨房）需要历史记忆，但把几十帧历史图像直接塞进 VLM 会导致 Token 爆炸与延迟崩溃；MEM 对任意长度历史视频做时空压缩，输出固定数量的记忆 Token，在固定算力预算下提供长程上下文。' },
    ],
  },
  {
    id: 'vla-4',
    category: 'VLA 与具身大模型',
    difficulty: '进阶必考',
    tracks: ['VLA'],
    question: 'VLA 中的 Action Chunking，预测长度 H 和实际执行长度 K 如何权衡？块之间如何衔接？',
    intent: '考察真机闭环控制与推理延迟权衡的工程实战理解。',
    quick30s: 'H（Prediction Horizon）决定全局动作连贯视野，K（Execution Horizon）决定开环/闭环折中：K 越小越灵敏但推理开销大、多峰任务易左右摇摆；K 越大越平滑但对物体移动/打滑反应慢。块衔接方面，高单峰任务可用指数加权 Temporal Ensembling，多峰或高延迟真机首选异步流水线（RTC）+ 延迟步丢弃 + 边界平滑/条件 Inpainting。',
    deep3min: '假设推理延迟为 d 步（如 60ms 对应 50Hz 下 d=3 步），如果同步阻塞执行完 K 步再等推理，机器人每 K 步就会停顿 60ms 产生明显抽帧顿挫。工业级做法是异步执行：当旧 Chunk 还剩 d 步时提前触发下一次推理，新 Chunk 返回后跳过前 d 步已过期时间，并在过渡段对位置和速度做平滑插值或使用 Real-Time Chunking 将旧块剩余前缀作为条件约束生成新块。',
    followUps: [
      { q: 'Temporal Ensembling 什么时候不能用？', a: '存在对称多峰路径（向左绕和向右绕均可行）时，相邻两帧若分别采样到不同分支，加权平均会生成撞向障碍物的中间无效动作。' },
    ],
  },
  {
    id: 'vla-5',
    category: 'VLA 与具身大模型',
    difficulty: '大厂深挖',
    tracks: ['VLA', '世界模型'],
    question: '2026 年世界模型（World Model / WAM）与 VLA 是替代关系还是融合关系？目前落地最大瓶颈是什么？',
    intent: '考察对 2026 技术趋势的理性判断，避免盲目跟风吹捧。',
    quick30s: '2026 下半年行业已从争论转向“VLA + 世界模型融合”：世界模型负责预测动作后的物理状态变化、生成中间视觉子目标或合成稀缺失败数据，VLA+底层控制负责高频闭环执行。当前最大瓶颈是：① 画面逼真≠物理正确（接触/重力/穿模幻觉）；② 推理延迟高（视频生成动辄数百毫秒）；③ 缺少统一闭环对照基准证明预测指标能稳定转化为真机成功率提升。',
    deep3min: '目前世界模型主要分三派：隐空间动力学（Dreamer/V-JEPA，快但细节少）、视频生成驱动 WAM（Cosmos/DreamZero/Fast-WAM，语义强但慢且物理约束弱）、显式 3D/4D 状态建模（Puffin-World/E0.5）。落地关键是按时间尺度分层：用轻量世界模型低频生成子目标图像（如 π0.7 的 BAGEL 思路）或在离线端合成长尾失败数据扩增训练集，而不是强行用视频扩散模型直接跑 50Hz 真机控制。',
    followUps: [
      { q: '为什么 2026 年评测不再只看 Clean LIBERO 分数？', a: '主流开源模型（π0.5、GR00T N1.7、UnifoLM-WLA 等）在 Clean LIBERO 全部达到 95%–98% 已饱和；但在 LIBERO-Plus（视觉/位姿扰动）与 LIBERO-Para（指令改写）下差距拉大到 15–31 个百分点，且工业落地更关注推理延迟、显存与长程连续吞吐。' },
    ],
  },
  {
    id: 'vla-6',
    category: 'VLA 与具身大模型',
    difficulty: '进阶必考',
    tracks: ['VLA'],
    question: '一个 3B 参数的 VLA 模型，用 bf16 + AdamW 全参微调静态显存大概占多少？单卡 24G 怎么训？',
    intent: '考察大模型训练工程基本功（几乎所有 VLA 岗一面必问）。',
    quick30s: '静态显存约 48GB（不含激活值）：bf16 参数 6GB + bf16 梯度 6GB + AdamW 优化器状态（FP32 权重拷贝+一阶矩+二阶矩共 12B/参数）36GB。单卡 24G 跑微调需冻结 VLM 骨干 + 开启 LoRA（r=16）+ 仅全参训轻量 Action Expert + Activation Checkpointing + 梯度累积，显存可压至 ~10–14GB。',
    deep3min: '在多卡训练中，可使用 PyTorch FSDP（ZeRO-3）或 DeepSpeed ZeRO-2/3 切分优化器状态、梯度和参数；若出现激活值显存爆炸，需重点检查多视角图像分辨率、历史帧数以及是否开启 FlashAttention-2 与梯度检查点。',
    followUps: [
      { q: 'LoRA 微调 VLA 时，通常加在哪些模块上？', a: '优先加在 VLM Transformer 层的 q_proj/k_proj/v_proj/o_proj（及可选 MLP），同时保持维度较小的 Action Expert 与视觉/本体投影层全参可训练，学习率设在 1e-5 ~ 5e-5 并配 Cosine Decay。' },
    ],
  },
  {
    id: 'vla-7',
    category: 'VLA 与具身大模型',
    difficulty: '进阶必考',
    tracks: ['VLA'],
    question: 'NVIDIA GR00T N1.6/N1.7、OpenPI (π0.5) 和宇树 UnifoLM-WLA-1.0 开源微调该怎么选？',
    intent: '考察是否真正上手调研过 2026 主流开源 VLA 生态与工程选型。',
    quick30s: '做学术/真机操作强基线首选 OpenPI（π0/π0.5 生态最成熟、支持单卡 LoRA）；关注跨相机视角与跨本体鲁棒性及 PyTorch/TensorRT 生态首选 NVIDIA GR00T N1.x；面向人形全身移动操作与灵巧手多任务统一可参考宇树 6B 开源 UnifoLM-WLA-1.0（MMDiT 动作专家）。',
    deep3min: '根据 2026 年 FlagEval-Robo 与 IndustrialVLA-Bench 的统一口径评测：π0.5 在综合仿真与真机 ATOM-Bench 榜单仍具领先优势，而 GR00T N1.7 在跨相机扰动和跨本体部署上表现非常稳健；实际工程选型需综合团队框架（PyTorch vs JAX）、显存预算、端侧推理加速工具链（Jetson TensorRT 兼容性）以及是否需要多指灵巧手动作空间支持。',
    followUps: [
      { q: '不同机械臂自由度不一样（如 6-DOF、7-DOF、14-DOF 双臂），跨本体 VLA 怎么统一动作空间？', a: '两种主流做法：① 统一补零（Zero-Padding）到最大维度 + 本体掩码 Mask（如 π0 统一到 32 维），仅对有效维度算 Loss；② 为不同本体配置轻量的 Embodiment-Specific 输入/输出投影头，共享中间 VLM 与动作主干（如 GR00T）。' },
    ],
  },
  {
    id: 'vla-8',
    category: 'VLA 与具身大模型',
    difficulty: '大厂深挖',
    tracks: ['VLA', 'RL 运控'],
    question: '为什么 2026 年头部公司都在强调 VTLA（视觉-触觉-语言-动作）？触觉特征怎么融合进策略？',
    intent: '考察精细操作与力/触觉多模态融合前沿。',
    quick30s: '在轴孔插拔、拧瓶盖、翻折柔性衣物等接触密集场景中，夹爪与手指会严重遮挡视觉且毫米级位移就能产生巨大接触力，纯视觉无法判断是否“卡死或滑脱”。融合方式分为：① 视觉触觉（如 GelSight 图像）经轻量视觉编码器作为额外 Token 送入 VLA；② 六维力/关节力矩经时序编码器以更高频率送入底层 Residual RL 或阻抗控制器。',
    deep3min: '触觉融合的最大工程坑在于“模态时间尺度错位与过拟合”：视觉帧率 15–30Hz，触觉/力矩采样 100–500Hz，且不同传感器的校准零漂差异极大。直接把高维触觉原样拼进大模型容易导致训练过拟合特定物体纹理，通常需要做力矩零偏校准、时序下采样对齐或将其下沉到高频小脑层（Residual RL / 阻抗控制）做实时柔顺反馈。',
    followUps: [
      { q: '如果没有昂贵的视触觉传感器，如何低成本获取接触反馈？', a: '可利用关节电机电流/力矩观测减去动力学模型预测重力与惯性项得到外力残差估计（External Torque Observer），或使用高性价比末端六维力/薄膜压阻阵列。' },
    ],
  },

  // ================= RL 与运动控制 =================
  {
    id: 'rl-1',
    category: 'RL 与运动控制',
    difficulty: '高频基础',
    tracks: ['RL 运控', 'VLA'],
    question: '写出策略梯度公式，为什么可以对期望求导？Baseline 为什么能降方差且无偏？',
    intent: 'DRL 最经典白板推导题，控制+DRL 硕士必须一字不差拿下。',
    quick30s: '策略梯度 ∇J(θ) = E[Σ ∇log π_θ(a_t|s_t) A(s_t,a_t)]。能交换期望与求导靠的是 Log-Derivative Trick（∇p = p∇log p），从而消去未知的环境转移概率 P(s\'|s,a)。只要 Baseline b(s) 不依赖动作 a，其期望项 E[∇log π(a|s) b(s)] = b(s)∇Σπ(a|s) = b(s)∇1 = 0，因此严格无偏但大幅压缩梯度方差。',
    deep3min: '工程上最常用的 Baseline 是学习到的状态值函数 V_φ(s)，进一步结合多步 TD 误差构成 GAE（A_t = Σ(γλ)^l δ_{t+l}），用 λ∈[0,1] 精细权衡估计偏差与方差（机器人运控默认 γ=0.99, λ=0.95）。注意：用近似 Critic V_φ 替代真实 V^π 会引入可控估计偏差，但换来了数量级的方差下降，此外还会配合 Batch 级 Advantage Normalization 稳定更新。',
    followUps: [
      { q: '如果 Baseline 依赖了动作 b(s,a) 会怎样？', a: '∇log π(a|s) b(s,a) 的期望一般不再为 0，会引入梯度偏差；除非像 Q-Prop 或 Control Variate 那样显式加回解析校正项。' },
    ],
  },
  {
    id: 'rl-2',
    category: 'RL 与运动控制',
    difficulty: '高频基础',
    tracks: ['RL 运控', 'VLA'],
    question: 'PPO、SAC、TD3 在机器人任务中分别怎么选？为什么仿真运控几乎全用 PPO，真机微调常用 SAC？',
    intent: '考察对 On-policy 与 Off-policy 工程取舍的真实理解。',
    quick30s: 'PPO 是 On-policy，实现极稳、不挑超参但样本效率低，完美匹配 Isaac Lab 4096 并行仿真（每秒数万帧，不在乎样本效率，只在乎吞吐与稳定）；SAC（最大熵）和 TD3（双 Q + 延迟更新 + 目标平滑）是 Off-policy，能复用 Replay Buffer 样本效率高出 1–2 个数量级，最适合昂贵仿真、真机样本微调与 Residual RL。',
    deep3min: 'Off-policy 在机器人上的核心风险是分布偏移与 Critic Q 值过估计：一旦 Critic 对数据未覆盖的 OOD 动作给出虚高估值，Actor 就会往危险区域猛冲。工程应对包括：双 Q 取 min、LayerNorm（如 RLPD/HIL-SERL）、示教与在线 50/50 混合采样、以及在真机用 Residual 限幅锁定安全走廊。',
    followUps: [
      { q: 'PPO 为什么用 Clip 而不用 TRPO？', a: 'TRPO 需要计算二阶 Fisher 信息矩阵逆与共轭梯度、线搜索，计算重且难与共享多模态主干及大规模分布式并行兼容；PPO-Clip 用一阶截断就实现了近似信赖域约束，简单稳定。' },
    ],
  },
  {
    id: 'rl-3',
    category: 'RL 与运动控制',
    difficulty: '高频基础',
    tracks: ['RL 运控'],
    question: '浮动基（人形/四足）动力学和固定基座机械臂动力学有什么本质区别？',
    intent: '足式/人形运控一面必考核心力学题，控制硕士的绝对主战场。',
    quick30s: '三大本质区别：① 欠驱动：浮动基广义坐标多出躯干 6 维，动力学方程前 6 行驱动力矩为 0，只能靠足端接触力 F_c 间接控制质心；② 单边接触与摩擦锥约束：足端只能推地不能拉地（F_z≥0），且切向力受 |F_xy|≤μF_z 限制防打滑；③ 角动量耦合：肢体摆动会通过角动量守恒反作用躯干姿态。',
    deep3min: '固定基机械臂方程为 Mq̈ + Cq̇ + g = τ + JᵀF，每个自由度全驱动；而浮动基写成块矩阵后，前 6 维仅由重力和足端接触反力 J_{c,b}ᵀ F_c 决定。因此人形全身控制（WBC）必须同时协调下肢支撑接触力、上肢操作反作用力与躯干质心角动量，这也是传统 MPC/QP-WBC 和全身 RL 共同的核心难题。',
    followUps: [
      { q: '四元数相比欧拉角有什么优缺点？写代码要注意什么坑？', a: '四元数无万向节死锁、支持 SLERP 最短路径插值且计算快；两大坑点：① 双倍覆盖（q 与 -q 同一姿态，求误差或输入网络前需强制 w≥0）；② 不同库顺序不同（ROS/SciPy 用 xyzw，MuJoCo/部分 Isaac Lab 接口用 wxyz）。' },
    ],
  },
  {
    id: 'rl-4',
    category: 'RL 与运动控制',
    difficulty: '进阶必考',
    tracks: ['RL 运控'],
    question: 'MPC 的原理是什么？与 LQR/PID 有何区别？实时求解怎么加速，求解失败怎么兜底？',
    intent: '控制科学与工程硕士必被深挖的经典运控硬核题。',
    quick30s: 'MPC 每拍基于当前状态解有限时域带约束优化问题，仅执行首步控制并滚动重解；相比 PID（不预测、无约束）和 LQR（线性无约束），MPC 可显式处理力矩、碰撞与摩擦锥约束。加速靠局部线性化转 QP + 专用求解器（小型选 qpOASES，稀疏选 OSQP/HPIPM）+ Warm Start；求解失败靠软约束 Slack + 延拓上拍解 + 安全 PID/阻尼兜底。',
    deep3min: '三层加速策略：① 建模层用单刚体动力学（SRBD）或质心动力学替代全刚体非线性模型，通过 SQP/iLQR 凸化为标准 QP；② 求解器层利用 Warm Start（把上一拍最优解左移一帧作初值）与稀疏分解缓存；③ 系统层设严格时间预算与最大迭代步数。兜底机制必须保证“永远有安全输出”：对非刚性状态约束加松弛变量防无解，超时则回退上拍预测的第二步，连续超时立即切换低 Kp 高 Kd 阻尼安全停机。',
    followUps: [
      { q: '高层 RL + 底层 PD / MPC 分层架构相比纯端到端 RL 有什么好处？', a: '底层高频 PD/MPC 提供天然物理稳定器、精确力矩/摩擦锥约束与安全边界，大幅缩小 RL 探索空间、提升训练稳定性与 Sim2Real 迁移率，同时方便在异常时无缝切换传统备份控制器。' },
    ],
  },
  {
    id: 'rl-5',
    category: 'RL 与运动控制',
    difficulty: '进阶必考',
    tracks: ['RL 运控'],
    question: '人形/四足运控的 Reward 函数怎么设计？遇到 Reward Hacking 怎么排查和规避？',
    intent: '考察是否真正亲手调过 Isaac Lab / RL 运控策略。',
    quick30s: '标准 Reward 分四类：① 任务追踪正奖励（用高斯核 exp(-e²/σ) 替代负二次项）；② 姿态与步态美学（躯干水平、Feet Air Time）；③ 平滑与能耗正则（Action Rate、关节加速度、力矩惩罚——Sim2Real 救命项）；④ 安全约束（软限位、防滑移、摔倒惩罚）。防 Hacking 靠非负总奖励截断、零速门控与课程学习。',
    deep3min: '常见三种 Reward Hacking 及解法：① “早死规避负惩罚”→ 对单步总奖励做 max(r, 0) 截断并加显式终止负惩罚；② “原地跺脚骗腾空奖励”→ 把 Feet Air Time 乘以速度指令门控 I(||v_cmd|| > 0.1)；③ “步态僵硬迈不开腿”→ 初期正则惩罚权重太高，应采用课程学习先学会走稳再逐步加大平滑与能耗惩罚。',
    followUps: [
      { q: '什么是阻抗控制和导纳控制？什么时候必须上力控？', a: '阻抗控制测位置、控力矩（F=KpΔx+KdΔẋ，需力矩控关节，抗硬碰撞佳）；导纳控制测外力、修正期望位置（适合纯位控工业臂）。在轴孔装配、擦拭、开柜门、人形扶墙等接触密集任务中，纯位控极小误差就会产生巨大接触力，必须引入选择性柔顺力控。' },
    ],
  },
  {
    id: 'rl-6',
    category: 'RL 与运动控制',
    difficulty: '进阶必考',
    tracks: ['RL 运控'],
    question: 'Asymmetric Actor-Critic 和 Teacher-Student (RMA) 蒸馏有什么区别？实际项目怎么选？',
    intent: '考察对特权信息利用范式的深度工程理解。',
    quick30s: 'Asymmetric AC 是单阶段端到端训练：Actor 只看真机可得观测历史，Critic 在仿真中看特权信息提供低方差梯度，工程最简洁（Isaac Lab 默认首选）；Teacher-Student (RMA) 分两阶段：先训全知 Teacher，再监督蒸馏让 History Encoder 预测隐式环境向量 z_t，在极端复杂地形（盲爬高楼梯、多变摩擦）时有时泛化上限更高。',
    deep3min: 'Asymmetric AC 的最大优势是单阶段无需维护两套模型，且避免了 Teacher 策略过度依赖某些 Student 根本无法从本体历史中推断出的特权特征（即 Information Gap 导致蒸馏掉点）；而当任务极其复杂、单靠历史观测在早期完全探索不出正确步态时，两阶段 Teacher-Student + DAgger 交互蒸馏能显著加速收敛。',
    followUps: [
      { q: '为什么 Teacher 很强，但 Student 蒸馏后表现大幅掉点？', a: '因为 Teacher 学会了依赖 Student 不可观测的特权信息（例如提前 0.5 米看到高程图悬崖而起跳），盲走 Student 没撞到边缘前根本不知道悬崖在哪。解法是对 Teacher 可见特权信息加约束，或引入在线 DAgger 交互蒸馏（用 Student 轨迹查询 Teacher 动作）。' },
    ],
  },
  {
    id: 'rl-7',
    category: 'RL 与运动控制',
    difficulty: '高频基础',
    tracks: ['RL 运控'],
    question: '机械臂或人形上肢逆运动学（IK）遇到奇异位形怎么处理？冗余自由度如何利用？',
    intent: '控制与机器人学基本功考察。',
    quick30s: '奇异位形时雅可比矩阵 J 降秩、最小奇异值趋近于 0，直接求伪逆会导致关节速度爆炸。工程标准解法是阻尼最小二乘法（DLS）：q̇ = Jᵀ(JJᵀ + λ²I)⁻¹ ẋ。对于 7-DOF 冗余臂，可利用零空间投影 q̇ = J†ẋ + (I - J†J)q̇_0 在不影响末端轨迹的前提下优化避障、远离关节限位或保持自然肘姿。',
    deep3min: '在人形全身控制（WBC）中，多个任务（如质心平衡 > 足端接触 > 末端抓取 > 躯干姿态）按优先级构成层级任务空间（Hierarchical QP / Null-space Projection），确保高优先级的防摔倒平衡约束永远不会被低优先级的手部姿态目标破坏。',
    followUps: [
      { q: '阻尼系数 λ 设太大或太小有什么副作用？', a: 'λ 太小在靠近奇异点时关节速度依然剧烈抖动；λ 太大则会引入明显的末端稳态跟踪误差。工程上常用自适应阻尼：仅当最小奇异值 σ_min 小于阈值时按平方平滑增大 λ。' },
    ],
  },

  // ================= 模仿学习与后训练 =================
  {
    id: 'il-1',
    category: '模仿学习与后训练',
    difficulty: '高频基础',
    tracks: ['VLA', 'RL 运控'],
    question: 'Behavior Cloning 的局限是什么？Distribution Shift 有哪些缓解手段？',
    intent: '模仿学习基础必考，连接 IL 与 RL 后训练的桥梁题。',
    quick30s: 'BC 两大局限：① 协变量偏移导致复合误差呈 O(εT²) 爆炸（偏离专家轨迹后不知如何恢复）；② MSE 回归在多峰分布下平均化输出无效动作。缓解手段包括：Action Chunking 缩短有效视界、DAgger / 人工纠偏采恢复轨迹、视觉/状态噪声注入增强、以及通过 Offline RL / Residual RL / ReCAP 引入环境奖励闭环优化。',
    deep3min: '回答时可以顺带厘清面试官最爱混淆的 4 个维度：IL vs RL 看学习信号（示教监督 vs 奖励回报）；Offline vs Online 看训练期间是否持续采集当前策略交互的新数据；On-policy vs Off-policy 看是否允许复用历史 Buffer。四种组合（离线 BC、交互式 DAgger、离线 RL、在线 RL）各有边界，工程上常采用“离线 IL/VLA 起步 + 交互纠偏/在线 Residual RL 拔高上限”。',
    followUps: [
      { q: '为什么现在很多操作任务依然以 IL 起步，什么情况下更适合直接或联合用 RL？', a: '操作任务复位贵、易撞机、接触仿真保真度低，IL 用几十条示教即可安全起步；但在仿真可靠（如运控）、接触精密恢复（如插拔装配）或追求超越人类示教吞吐（如 π*0.6 ReCAP）时，RL 的优势不可替代。' },
    ],
  },
  {
    id: 'il-2',
    category: '模仿学习与后训练',
    difficulty: '进阶必考',
    tracks: ['VLA'],
    question: '为什么 Diffusion Policy 适合机器人动作生成？U-Net 和 Transformer 骨干怎么选？',
    intent: '考察生成式动作策略的数学直觉与工程选型。',
    quick30s: '三大优势：① 原生建模任意多峰动作分布，避免 MSE 平均化撞墙；② 天然适配高维动作块（Action Chunking），轨迹平滑连贯；③ 训练稳定性远高于 GAN/EBM。骨干选型：1D Temporal CNN (U-Net+FiLM) 对平滑轨迹归纳偏置极好、极易调参是默认首选；Transformer 在高频突变动作与大模型扩展上上限更高，但对超参和数据量更敏感。',
    deep3min: '配合 DDIM 可将推理去噪步数从 100 步压缩到 10–16 步，使单帧推理控制在 20–40ms，满足真机 20–50Hz 闭环。调优关键是 (T_o, T_p, T_a) 组合（典型 2/16/8）以及图像随机裁剪与亮度增强。',
    followUps: [
      { q: 'Diffusion Policy 相比 ACT 的优缺点？', a: 'ACT 前向只需一次，推理极快（<10ms，轻松 50Hz+），但推理期设 z=0 偏向单峰确定性输出；DP 多峰表达与位姿空间泛化更强，但需要多步去噪延迟稍高。' },
    ],
  },
  {
    id: 'il-3',
    category: '模仿学习与后训练',
    difficulty: '大厂深挖',
    tracks: ['VLA', 'RL 运控'],
    question: 'VLA 里怎么安全地引入 RL 后训练？真机 RL 最大的 4 个困难怎么破解？',
    intent: '2026 社招/校招高薪区分题，控制+DRL 硕士的王牌展示机会！',
    quick30s: '真机 RL 四大难题：采样贵、探索撞机、环境难自动复位、Reward 难写易 Hacking。工程上绝不从零探索，三大破局路线：① 冻结 VLA + 有界零初始化 Residual RL（配合 Critic Warmup 与高频力控反馈，最安全）；② Advantage-Conditioned RL（如 π*0.6 ReCAP，直接吃下示教+自主失败+人工纠偏数据）；③ Offline-to-Online RL（如 HIL-SERL / RLPD，示教与在线 50/50 混合采样）。',
    deep3min: '对于复位难题，工程上会设计双向可逆任务（如抓取→放置→再取回循环）或人工辅助复位+失败自动标定；对于安全问题，将残差动作严格限幅在 Base 动作的局部安全走廊内，并在底层部署硬力矩/速度看门狗与安全 Critic（Risk-Aware / 碰撞惩罚）。',
    followUps: [
      { q: '离线数据里几乎全是专家成功轨迹，还要不要强行上离线 RL？', a: '不需要！如果数据几乎全是干净的专家成功轨迹，纯 BC/ACT/DP/SFT 往往已经足够；只有当数据中混杂大量次优轨迹、自主执行失败片段和人工恢复片段时，Offline RL / ReCAP 才能真正从正负对比中榨取出超越示教的性能。' },
    ],
  },
  {
    id: 'il-4',
    category: '模仿学习与后训练',
    difficulty: '进阶必考',
    tracks: ['RL 运控', 'VLA'],
    question: 'Offline RL 的核心痛点是什么？CQL、IQL 和 Cal-QL 分别怎么解决 OOD 动作 Q 值过估计？',
    intent: '考察从离线机器人日志中做强化学习的理论功底。',
    quick30s: 'Offline RL 无法与环境交互纠错，Bellman Backup 中的 max_a Q(s\', a) 会不断挑出数据集中从未见过的 OOD 动作并累加高估误差，导致策略崩溃。三大经典解法：① CQL 显式压低 OOD 动作 Q 值、抬高数据集内动作 Q 值；② IQL 用 Expectile 回归估算最优值函数，彻底避免查询 OOD 动作；③ Cal-QL 保证学习到的保守 Q 值不低于行为策略的真实蒙特卡洛回报，极大加速 Offline-to-Online 微调。',
    deep3min: '在机器人真机上做 Offline-to-Online RL 时，普通 CQL 往往因为 Q 值被压得过低，导致切换到在线微调初期反而出现“先忘记再重学（Unlearning）”的剧烈性能回撤。Cal-QL 通过给 Q 值加下界校准（Calibration），完美衔接离线预训练与在线安全微调，也是很多真机 RL 系统的重要基石。',
    followUps: [
      { q: '既然离线 RL 可以直接学，为什么 π*0.6 (ReCAP) 改用 Advantage Conditioning 而不是直接上 Q-learning 更新 VLA？', a: '在数十亿参数的 Flow Matching VLA 上直接对 Actor 反向传播 Q 值梯度极不稳定且显存开销巨大；ReCAP 把 Value 学习与策略更新解耦，将优势转化为离散条件 Token 走稳定监督学习路径，工程扩展性极强。' },
    ],
  },

  // ================= Sim2Real 与真机部署 =================
  {
    id: 's2r-1',
    category: 'Sim2Real 与真机部署',
    difficulty: '高频基础',
    tracks: ['RL 运控', 'VLA'],
    question: 'RL 策略仿真效果很好，上真机就震荡或摔倒，原因有哪些？怎么系统性排查？',
    intent: '考察实战排障思维，忌泛泛背诵“加域随机化”。',
    quick30s: '五大根源：① 执行器动力学失配（减速器摩擦/背隙/反电动势/力矩饱和）；② 通信与推理延迟（15–40ms 纯滞后侵蚀相位裕度诱发震荡）；③ 传感器噪声与零偏；④ 刚体质量/质心/接触摩擦误差；⑤ 工程契约 Bug（关节序/四元数顺序/PD 双重叠加）。排查坚持先脱开网络测纯 PD 站立，再逐项对齐观测分布、延迟与限幅。',
    deep3min: '解决手段分三层：① 工程对齐（核对关节索引映射、wxyz/xyzw、obs_scales、decimation）；② 系统辨识 + Actuator Network（把真实电机外特性与摩擦辨识回仿真）；③ 适度域随机化（质量/质心/摩擦/PD 增益/0–40ms 延迟队列）+ Reward 中的 Action Rate 惩罚压制高频毛刺。',
    followUps: [
      { q: '域随机化是不是范围越大越好？', a: '绝对不是！范围过宽会把策略逼得极度保守（蹲着小步慢挪甚至学不会），正确做法是结合系统辨识先逼近真实参数，再围绕标称值做合理宽度的课程化域随机化。' },
    ],
  },
  {
    id: 's2r-2',
    category: 'Sim2Real 与真机部署',
    difficulty: '进阶必考',
    tracks: ['VLA', 'RL 运控'],
    question: '真机部署 VLA 时如何精确测量并优化延迟？怎么保证机械臂不会一卡一顿？',
    intent: '考察真机部署工程成熟度。',
    quick30s: '不能只用 time.time() 粗测，必须结合 torch.cuda.synchronize() 拆解采集→预处理→VLM Prefix→Action Expert→通信→执行器 6 段耗时。消除卡顿的核心是“异步推理 + Real-Time Chunking”：底层以 50Hz 独立消费动作队列，队列未耗尽前后台提前推理，新块返回后按延迟步数丢弃过期前缀并在交界处平滑衔接。',
    deep3min: '模型侧加速 4 板斧：① 复用 VLM 前缀 KV Cache；② 减少 Flow Matching 积分步数（10→5 步）；③ torch.compile / TensorRT + bf16/FP8 量化；④ 腕部辅助视角降采样或时空 Token 压缩。同时必须加上层看门狗：超过 100ms 没收到新 Chunk 则平滑降速阻尼停机。',
    followUps: [
      { q: '真机数据采集后，训练前必须做哪些数据清洗？', a: '五大质检：① 裁剪首尾与中途发呆静止帧；② 检查多相机与编码器时间戳同步偏差（<15–20ms）；③ 过滤关节速度/加速度毛刺跳变帧；④ 计算并固化 1%–99% 分位数归一化参数；⑤ 分离成功/失败/纠偏轨迹标签。' },
    ],
  },
  {
    id: 's2r-3',
    category: 'Sim2Real 与真机部署',
    difficulty: '进阶必考',
    tracks: ['VLA', 'RL 运控'],
    question: '如果让你设计一套完整的具身策略评测协议，如何避免“刷榜有效、落地拉胯”？',
    intent: '考察科研严谨性与工业落地视角。',
    quick30s: '至少覆盖四轴：① Clean 能力（固定 3 个随机种子、完整回合数，不挑最好单次）；② OOD 鲁棒性（初始位姿外推、光照/背景/干扰物、相机微移、同义指令改写）；③ 生产部署指标（单步延迟 ms、显存峰值、连续作业吞吐率、恢复能力）；④ Failure Mode 归因统计表，把每次失败归类到感知/规划/接触/延迟四类并做针对性单变量消融。',
    deep3min: '很多同学简历写“成功率提升 20%”，一追问发现只测了 5 次或者没固定随机种子。工业界（参考 2026 IndustrialVLA-Bench 与 FlagEval-Robo）强调证据可追溯：必须公开固定 Checkpoint、推理超参、随机种子与失败录屏分析。',
    followUps: [
      { q: '长程多阶段任务（如做咖啡、折箱子）怎么拆解评测指标？', a: '不能只看最终 0/1 成功率，必须拆成阶段通过率（Stage Breakdown）+ 平均完成时间（Throughput）+ 人工介入次数（Intervention Rate），精确定位瓶颈卡在哪个子阶段。' },
    ],
  },
  {
    id: 's2r-4',
    category: 'Sim2Real 与真机部署',
    difficulty: '高频基础',
    tracks: ['VLA', 'RL 运控'],
    question: '手眼标定（Eye-in-Hand vs Eye-to-Hand）的数学方程是什么？真机标定不准怎么排查？',
    intent: '考察 3D 视觉操作与真机工程基本功。',
    quick30s: '手眼标定核心求解 AX = XB（SE(3) 矩阵方程）：Eye-in-Hand（眼在手上）求相机到机械臂末端的固定变换 T_ee_cam；Eye-to-Hand（眼在手外）求固定相机到机器人基座的变换 T_base_cam。真机排查重点：采集位姿旋转幅度要大（不能纯平移）、核对内参畸变与标定板尺寸单位（mm vs m）、并用重投影误差 + 触碰已知物理顶点做闭环验收。',
    deep3min: '即使算法解出的 AX=XB 残差看起来很小，如果采集的 15–20 组位姿旋转轴过于单一，旋转矩阵解会严重病态（Ill-conditioned），导致离标定区稍远就出现厘米级偏差。工程上必须让机械臂覆盖不同俯仰/滚转/偏航角度，并在标定完成后用末端尖针去碰桌面标记点，肉眼实测物理误差必须 < 2mm 才算合格。',
    followUps: [
      { q: '端到端 VLA（如 π0、ACT）还需要做精确手眼标定吗？', a: '纯端到端隐式视觉策略不强依赖显式外参矩阵，但极其依赖相机安装位置的“前后一致性”！如果部署时第三视角相机被碰歪 2cm，视觉分布偏移仍会导致抓取大面积失败，因此腕部相机（相对末端固连）与刚性相机支架依然是真机刚需。' },
    ],
  },

  // ================= 手撕代码与 C++ =================
  {
    id: 'code-1',
    category: '手撕代码与 C++',
    difficulty: '高频基础',
    tracks: ['RL 运控', 'VLA'],
    question: '【手撕代码 1】用 PyTorch 手写 GAE 优势估计与 PPO-Clip 核心 Loss（含优势归一化）',
    intent: 'RL 运控与具身 RL 岗最高频手撕题，要求边界条件（done 掩码）零失误。',
    quick30s: '从后往前（t = T-1 → 0）递推 δ_t = r_t + γ V(s_{t+1})(1-done_t) - V(s_t)，gae = δ_t + γλ(1-done_t)gae；随后对优势做标准化，计算 ratio = exp(logp_new - logp_old) 并取 min(ratio*adv, clip(ratio)*adv)。',
    deep3min: '面试官重点盯 3 个细节：① `non_terminal = 1.0 - dones[t]` 必须同时乘在 `next_val` 和 `last_gae` 上，防止跨 Episode 泄露未来奖励；② `returns = advantages + values` 作为 Critic 回归目标；③ Advantage 必须在 Mini-batch 上减均值除标准差（加 1e-8 防除零）。',
    followUps: [
      { q: '如果 Episode 是因为达到最大步数（TimeLimit Truncation）而非摔倒结束，done 怎么处理？', a: '截断（Truncated）不是真正的终止状态！此时不能把 next_val 置零，而应做 Bootstrapping（保留 γV(s_next)），否则会引入严重价值估计偏差。' },
    ],
    code: `import torch

def compute_gae_and_ppo_loss(rewards, values, dones, next_value,
                             logp_new, logp_old, value_pred,
                             gamma=0.99, lam=0.95, clip_eps=0.2):
    # rewards, values, dones: [T, N]
    T, N = rewards.shape
    adv = torch.zeros_like(rewards)
    last_gae = torch.zeros(N, device=rewards.device)
    for t in reversed(range(T)):
        mask = 1.0 - dones[t].float()
        next_v = next_value if t == T - 1 else values[t + 1]
        delta = rewards[t] + gamma * next_v * mask - values[t]
        last_gae = delta + gamma * lam * mask * last_gae
        adv[t] = last_gae
    returns = adv + values

    # 展平并做优势归一化
    adv_flat = adv.reshape(-1)
    adv_norm = (adv_flat - adv_flat.mean()) / (adv_flat.std() + 1e-8)

    ratio = torch.exp(logp_new.reshape(-1) - logp_old.reshape(-1))
    surr1 = ratio * adv_norm
    surr2 = torch.clamp(ratio, 1.0 - clip_eps, 1.0 + clip_eps) * adv_norm
    policy_loss = -torch.min(surr1, surr2).mean()
    value_loss = 0.5 * ((value_pred.reshape(-1) - returns.reshape(-1)) ** 2).mean()
    return policy_loss + 0.5 * value_loss`,
  },
  {
    id: 'code-2',
    category: '手撕代码与 C++',
    difficulty: '进阶必考',
    tracks: ['VLA'],
    question: '【手撕代码 2】手写 π0 风格 Conditional Flow Matching 训练 Loss 与 10 步欧拉采样',
    intent: '2026 VLA 算法岗超高频手撕题，考察对流匹配核心公式的代码转化能力。',
    quick30s: '构造直线插值 x_t = t * x_1 + (1 - t) * x_0（x_0 为高斯噪声，x_1 为真实动作块），目标速度场 u = x_1 - x_0，用 MSE 拟合预测速度 v_θ(x_t, cond, t)；推理时从纯噪声出发，沿 x += (1/N) * v_θ 积分 N 步即可。',
    deep3min: '面试时可以顺口补充两个加分细节：① 实际 π0 对时间步 t 使用偏向高噪声区的 Beta 分布采样而非均匀分布；② 推理时 VLM Prefix 的 KV Cache 放在 for 循环外部只计算 1 次。',
    followUps: [
      { q: '为什么不用预测 x_1（Clean Action）而预测速度场 u = x_1 - x_0？', a: '两者在数学上线性等价，但预测速度场在整个 t∈[0,1] 区间方差尺度更平稳，数值条件更好，配合欧拉/中点 ODE 求解器收敛更稳定。' },
    ],
    code: `import torch
import torch.nn.functional as F

def cfm_train_loss(net, cond_kv, actions_gt):
    # actions_gt: [B, H, D]
    B = actions_gt.shape[0]
    noise = torch.randn_like(actions_gt)
    t = torch.rand(B, 1, 1, device=actions_gt.device)
    x_t = t * actions_gt + (1.0 - t) * noise
    target_v = actions_gt - noise
    pred_v = net(x_t, cond_kv, t.view(B, 1))
    return F.mse_loss(pred_v, target_v)

@torch.no_grad()
def cfm_euler_sample(net, cond_kv, shape, steps=10, device="cuda"):
    x = torch.randn(shape, device=device)
    dt = 1.0 / steps
    for k in range(steps):
        t = torch.full((shape[0], 1), k * dt, device=device)
        x = x + dt * net(x, cond_kv, t)
    return x`,
  },
  {
    id: 'code-3',
    category: '手撕代码与 C++',
    difficulty: '高频基础',
    tracks: ['VLA'],
    question: '【手撕代码 3】手写 ACT 的 Temporal Ensembling（指数加权时间集成动作缓冲区）',
    intent: '考察对 Action Chunking 队列索引与平滑聚合的工程实现能力。',
    quick30s: '维护一个二维缓存 `all_time_actions[t, t:t+K]`，在时刻 t 取出所有覆盖当前步的历史预测（第 t 列非空元素），按 w_i = exp(-m * i) 加权求和归一化得到当前执行动作。',
    deep3min: '实现时要注意滑动环形缓存（Ring Buffer）避免长程任务内存无限增长，并支持系数 m（典型 0.01）调节对最新预测的信任权重。',
    followUps: [
      { q: 'm 越大代表更相信旧预测还是新预测？', a: '若索引按时间从旧到新排列，exp(-m*i) 越大的权重给越早的预测；工程上需明确写清最新预测权重最大（即按年龄 age = t - t_pred 衰减 w = exp(-m * age)），千万别把正负号写反！' },
    ],
    code: `import numpy as np

class TemporalEnsembler:
    def __init__(self, chunk_size: int, act_dim: int, k_decay: float = 0.01):
        self.H = chunk_size
        self.D = act_dim
        self.k = k_decay
        self.history = []  # 存储 (start_t, chunk[H, D])

    def update_and_query(self, t: int, new_chunk: np.ndarray) -> np.ndarray:
        self.history.append((t, new_chunk))
        # 清理已过期预测块
        self.history = [(st, ch) for st, ch in self.history if st + self.H > t]
        preds, weights = [], []
        for st, ch in self.history:
            age = t - st  # 最新预测 age=0，权重最大
            preds.append(ch[age])
            weights.append(np.exp(-self.k * age))
        w = np.array(weights)[:, None]
        w = w / w.sum()
        return (np.stack(preds, axis=0) * w).sum(axis=0)`,
  },
  {
    id: 'code-4',
    category: '手撕代码与 C++',
    difficulty: '高频基础',
    tracks: ['RL 运控', 'VLA'],
    question: '【手撕代码 4】手写四元数转旋转矩阵、世界重力投影到机身系，以及 6D 旋转表示正交化',
    intent: '机器人算法工程师日常高频工具函数，检验几何与数值稳定性。',
    quick30s: '先对四元数归一化，再用标准公式构造 3×3 旋转矩阵；6D 旋转表示（Zhou et al.）取网络输出前两列 a1, a2，经 Gram-Schmidt 归一化 b1 = norm(a1)、b2 = norm(a2 - (b1·a2)b1)、b3 = b1 × b2 构造严格正交的 R∈SO(3)。',
    deep3min: '6D 连续表示是目前 VLA/DP 预测末端姿态的最佳选择，完全避开了欧拉角万向节死锁与四元数双倍覆盖问题。',
    followUps: [
      { q: '为什么 b3 直接用叉积 b1 × b2 而不是预测第三列？', a: '叉积自动保证右手系与 det(R) = +1（排除镜像反射矩阵），且严格正交。' },
    ],
    code: `import torch
import torch.nn.functional as F

def rot6d_to_matrix(rot6d: torch.Tensor) -> torch.Tensor:
    """将神经网络输出的 [..., 6] 连续旋转表示转为合法旋转矩阵 [..., 3, 3]"""
    a1 = rot6d[..., :3]
    a2 = rot6d[..., 3:6]
    b1 = F.normalize(a1, dim=-1)
    b2 = a2 - (b1 * a2).sum(dim=-1, keepdim=True) * b1
    b2 = F.normalize(b2, dim=-1)
    b3 = torch.cross(b1, b2, dim=-1)
    return torch.stack([b1, b2, b3], dim=-1)

def quat_to_projected_gravity(quat_wxyz: torch.Tensor) -> torch.Tensor:
    """将世界系重力 [0,0,-1] 旋转到机器人机身系（RL 运控观测标配）"""
    w, x, y, z = quat_wxyz.unbind(-1)
    gx = 2.0 * (-z * x + w * y)
    gy = -2.0 * (z * y + w * x)
    gz = 1.0 - 2.0 * (w * w + z * z)
    return torch.stack([gx, gy, gz], dim=-1)`,
  },
  {
    id: 'code-5',
    category: '手撕代码与 C++',
    difficulty: '进阶必考',
    tracks: ['RL 运控'],
    question: '【C++ 与 ROS 2 工程高频】真机高频控制循环中，C++ 需要注意哪些实时性与并发问题？',
    intent: '运控/部署岗二面必考，检验是否写过真正能跑在机器人上的 C++ 代码。',
    quick30s: '五大要点：① 控制主循环（500–1000Hz）严禁动态内存分配（new/malloc/vector 扩容），全部预分配栈内存或固定数组；② 策略推理线程与底层控制线程间用无锁双缓冲/原子指针或短临界区互斥锁传递指令，绝不阻塞控制循环；③ 用 std::chrono::steady_clock 精确定时防系统时钟跳变；④ ROS 2 传感器高频流配 Best-Effort QoS + KeepLast(1) 防积压旧帧；⑤ 配置 Watchdog 超时保护。',
    deep3min: '高频控制中最大的隐性杀手是“消费了积压的旧图像或旧状态帧”（队列 Depth 设太大导致延迟越滚越大）以及 C++ 锁竞争造成的毛刺（Jitter）。因此在 ROS 2 中，传感器与控制指令 Topic 必须显式配置 `SensorDataQoS`（BestEffort + Volatile + Depth=1），并且用 `MultiThreadedExecutor` 将耗时的视觉推理回调与高频定时器回调拆到不同的 CallbackGroup 中。',
    followUps: [
      { q: 'unique_ptr、shared_ptr 和 weak_ptr 在机器人系统里的典型坑？', a: 'shared_ptr 的原子引用计数在高频循环中拷贝有开销且易形成循环引用导致内存泄漏（需用 weak_ptr 破环）；实时控制对象所有权明确时优先用 unique_ptr 或裸引用传递。' },
    ],
  },
];

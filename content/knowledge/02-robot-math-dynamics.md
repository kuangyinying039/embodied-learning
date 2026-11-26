---
title: 图解机器人学与动力学：从刚体变换、四元数到浮动基人形动力学
shortTitle: 机器人数学与动力学
category: 二、RL 运控与机器人学核心
categoryOrder: 2
order: 1
track: RL 运控核心
readingTime: 22 分钟
summary: 梳理具身智能与运控面试必考的机器人学数学底座：SE(3) 刚体变换、四元数 vs 欧拉角、雅可比奇异性、固定基与浮动基人形动力学对比，以及阻抗/导纳控制公式与代码。
tags:
  - 运动学
  - 浮动基动力学
  - 四元数
  - 阻抗控制
---

## 一、为什么 VLA 和 RL 运控面试都要拷打机器人数学？

很多纯 AI 背景的候选人在写 VLA 或 RL 代码时，直接把欧拉角（Roll-Pitch-Yaw）丢进 MSE Loss 训练，或者把世界坐标系下的增量直接发给末端坐标系，导致机器人莫名其妙发疯旋转或奇异点抽搐。

对于**控制科学与工程硕士**，这一章是你的拿分强项——关键在于把课本公式转化为**“面试 60 秒能讲透物理意义和工程坑点”**的语言。

---

## 二、刚体姿态表示：旋转矩阵 vs 欧拉角 vs 四元数 vs 6D 连续表示

### 1. 四种表示深度对比（面试高频表）

| 表示方式 | 维度 | 约束 | 优点 | 致命坑点 / 适用场景 |
| :--- | :---: | :--- | :--- | :--- |
| **旋转矩阵 $R \in SO(3)$** | 9 | $R^T R = I,\ \det(R)=1$ | 无奇异、复合变换直接矩阵乘法 | 冗余度高，神经网络直接预测难以保证正交性 |
| **欧拉角 (RPY)** | 3 | 无 | 人类最直观 | **万向节死锁（Gimbal Lock）**；$\pm\pi$ 处不连续；**严禁直接用于神经网络回归或线性插值** |
| **单位四元数 $q=(w,x,y,z)$** | 4 | $\|q\|=1$ | 无死锁、计算快、支持 **SLERP 球面线性插值** | **双倍覆盖（Double Cover）：$q$ 与 $-q$ 表示同一旋转**！做 Loss 或状态观测时需统一符号（如强制 $w \ge 0$） |
| **6D 连续表示 (Zhou et al.)** | 6 | 取旋转矩阵前两列做 Gram-Schmidt 正交化 | **完全连续、无双倍覆盖、无奇异** | **VLA / Diffusion Policy 预测末端姿态的首选表示** |

### 2. 四元数核心公式（手撕代码常考）

单位四元数 $q = [w, \mathbf{v}]^T$（其中 $\mathbf{v} = [x, y, z]^T$），对应绕单位轴 $\hat{\mathbf{u}}$ 旋转角度 $\theta$：

$$
q = \left[\cos\frac{\theta}{2},\ \hat{\mathbf{u}}\sin\frac{\theta}{2}\right]^T
$$

- **四元数乘法**（姿态复合 $q_1 \otimes q_2$）：

$$
q_1 \otimes q_2 = \begin{bmatrix} w_1 w_2 - \mathbf{v}_1 \cdot \mathbf{v}_2 \\ w_1 \mathbf{v}_2 + w_2 \mathbf{v}_1 + \mathbf{v}_1 \times \mathbf{v}_2 \end{bmatrix}
$$

- **姿态误差计算**（控制与 RL Reward 必备）：给定当前姿态 $q$ 和目标姿态 $q_d$，相对旋转误差为 $q_e = q_d \otimes q^{-1}$（单位四元数的逆即共轭 $q^*=[w, -\mathbf{v}]$）。小角度时，旋转误差矢量近似为 $e_{\text{rot}} \approx 2\,\text{sign}(w_e)\,\mathbf{v}_e$。
- **角速度与四元数微分关系**（动力学仿真积分用）：

$$
\dot{q} = \frac{1}{2} q \otimes \begin{bmatrix} 0 \\ \boldsymbol{\omega}_b \end{bmatrix}
$$

> **工程避坑**：`SciPy` / `ROS` / `Isaac Gym` 使用 **`xyzw`** 顺序，而 **`MuJoCo` / `Isaac Lab` / `Pinocchio`** 部分接口使用 **`wxyz`** 顺序！Sim2Sim 时第一件事就是核对四元数顺序。

---

## 三、正逆运动学与雅可比矩阵（FK / IK / Jacobian）

1. **正运动学（FK）**：从关节角 $q \in \mathbb{R}^n$ 到末端位姿 $T_{ee}(q) \in SE(3)$，有唯一解析解。
2. **雅可比矩阵（Jacobian）**：连接关节速度与末端空间速度，同时对偶地连接末端接触力与关节力矩：

$$
\dot{\mathbf{x}} = J(q)\dot{q}, \qquad \boldsymbol{\tau} = J(q)^T \mathbf{F}_{\text{ext}}
$$

3. **逆运动学（IK）与奇异位形处理**：
   - 当机械臂伸直或腕部共轴时，$J(q)$ 降秩（最小奇异值 $\sigma_{\min} \to 0$），直接求伪逆 $\dot{q} = J^\dagger \dot{\mathbf{x}}$ 会导致关节速度爆炸！
   - **工程标准解法 —— 阻尼最小二乘法（Damped Least Squares, DLS）**：

$$
\dot{q} = J^T (J J^T + \lambda^2 I)^{-1} \dot{\mathbf{x}}
$$

   - 对于冗余机械臂（如 7-DOF Franka），可利用**零空间投影（Null-space Projection）**在完成末端任务的同时保持肘部远离限位或避障：

$$
\dot{q} = J^\dagger \dot{\mathbf{x}} + (I - J^\dagger J)\dot{q}_0
$$

---

## 四、固定基机械臂 vs 浮动基人形/四足动力学（运控一面必考！）

### 1. 固定基机械臂拉格朗日动力学

$$
M(q)\ddot{q} + C(q, \dot{q})\dot{q} + g(q) = \boldsymbol{\tau} + J_c(q)^T \mathbf{F}_{\text{ext}}
$$

特点：**全驱动系统**（每个自由度都有电机驱动），基座固连大地，理论上只要力矩不饱和，可以跟踪任意可达轨迹。

### 2. 浮动基（Floating-Base）人形/四足动力学

人形或四足机器人没有钉在地面上，广义坐标扩维为 $q = [q_b^T, q_j^T]^T \in \mathbb{R}^{6 + n_j}$，其中 $q_b \in SE(3)$ 是躯干 6 自由度位姿，$q_j \in \mathbb{R}^{n_j}$ 是关节角：

$$
\begin{bmatrix} M_{bb} & M_{bj} \\ M_{jb} & M_{jj} \end{bmatrix} \begin{bmatrix} \ddot{q}_b \\ \ddot{q}_j \end{bmatrix} + \begin{bmatrix} h_b \\ h_j \end{bmatrix} = \begin{bmatrix} \mathbf{0}_{6\times 1} \\ \boldsymbol{\tau}_j \end{bmatrix} + \begin{bmatrix} J_{c,b}^T \\ J_{c,j}^T \end{bmatrix} \mathbf{F}_c
$$

**面试官追问：浮动基和固定基最本质的 3 个区别是什么？**
1. **欠驱动特性**：上式前 6 行对应躯干，右侧驱动项为 **$\mathbf{0}_{6\times 1}$**！机器人无法在空中凭空改变质心轨迹，**必须通过足端接触力 $\mathbf{F}_c$ 间接控制躯干位姿**。
2. **混合动态与单边接触约束**：足端只能**推**地面不能**拉**地面（法向力 $F_{c,z} \ge 0$），且切向力必须满足摩擦锥约束 $\sqrt{F_{c,x}^2 + F_{c,y}^2} \le \mu F_{c,z}$，否则立刻打滑摔倒。
3. **非完整角动量耦合**：即使腾空时，挥动手臂/腿也会因角动量守恒反作用改变躯干姿态（这也是人形全身控制 WBC 必须协同上肢与下肢的原因）。

---

## 五、阻抗控制（Impedance）与导纳控制（Admittance）

在插拔、开抽屉、擦桌子、人形手部扶墙等接触任务中，纯位置控制只要存在 2mm 定位误差就会产生极大接触力导致电机过载或工件损坏。

### 1. 阻抗控制（力控型机械臂首选：输入位置误差 → 输出期望力矩）

将机器人末端等效为一个**虚拟弹簧-阻尼-质量系统**：

$$
\mathbf{F}_{\text{cmd}} = K_p (\mathbf{x}_d - \mathbf{x}) + K_d (\dot{\mathbf{x}}_d - \dot{\mathbf{x}})
$$

$$
\boldsymbol{\tau} = J(q)^T \mathbf{F}_{\text{cmd}} + \hat{g}(q) + \hat{C}(q,\dot{q})\dot{q} + \boldsymbol{\tau}_{\text{null}}
$$

- **工程调参直觉**：在轴孔装配（Peg-in-Hole）中，**沿插入轴向（Z 轴）给较高刚度，沿垂直方向（X/Y 轴）给较低刚度（柔顺）**，让孔壁自然引导轴对准，这就是经典的**选择性柔顺控制**。

### 2. 导纳控制（位置控制型工业臂首选：输入传感器测得的力 → 输出修正后的期望位置）

很多工业机械臂（如 UR）不开放高频力矩接口，但装有末端六维力传感器，此时在外部环路解算二阶动力学方程修正位置指令：

$$
M_d (\ddot{\mathbf{x}}_c - \ddot{\mathbf{x}}_d) + B_d (\dot{\mathbf{x}}_c - \dot{\mathbf{x}}_d) + K_d (\mathbf{x}_c - \mathbf{x}_d) = \mathbf{F}_{\text{ext}}
$$

- **一句话区别**：**阻抗控制**是“测位置、控力矩”（需要力矩控关节，抗硬碰撞极佳）；**导纳控制**是“测外力、改位置”（适合纯位控工业臂，在接触极硬环境时容易高频震荡不稳定）。

---

## 六、最小可运行 Python 代码：四元数误差 + 阻尼最小二乘 IK

```python
import numpy as np

def quat_mul(q1: np.ndarray, q2: np.ndarray) -> np.ndarray:
    """wxyz 格式单位四元数乘法"""
    w1, x1, y1, z1 = q1
    w2, x2, y2, z2 = q2
    return np.array([
        w1*w2 - x1*x2 - y1*y2 - z1*z2,
        w1*x2 + x1*w2 + y1*z2 - z1*y2,
        w1*y2 - x1*z2 + y1*w2 + z1*x2,
        w1*z2 + x1*y2 - y1*x2 + z1*w2,
    ])

def quat_orientation_error(q_cur: np.ndarray, q_des: np.ndarray) -> np.ndarray:
    """计算从 q_cur 到 q_des 的 3D 姿态误差向量（处理双倍覆盖）"""
    q_inv = np.array([q_cur[0], -q_cur[1], -q_cur[2], -q_cur[3]])
    q_err = quat_mul(q_des, q_inv)
    if q_err[0] < 0.0:  # 保证走最短路径旋转，避免翻转 360 度
        q_err = -q_err
    return 2.0 * q_err[1:]

def dls_ik_step(J: np.ndarray, dx: np.ndarray, damping: float = 0.05) -> np.ndarray:
    """阻尼最小二乘逆运动学单步更新"""
    m = J.shape[0]
    return J.T @ np.linalg.solve(J @ J.T + (damping ** 2) * np.eye(m), dx)
```

---

## 七、高频面试追问清单

1. **为什么不用欧拉角直接做 VLA 或 RL 策略的姿态输出？**
   - 存在万向节死锁（Pitch 接近 $\pm 90^\circ$ 时 Yaw 与 Roll 退化）及 $\pm \pi$ 处角度跳变导致梯度爆炸；工程上操作策略优先用 **6D 连续旋转表示** 或轴角增量（Axis-Angle Delta）。
2. **RL 输出目标关节角 $q^{\text{des}}$ 再进 PD 控制器，和 RL 直接输出电机力矩 $\tau$ 有什么区别？**
   - 直接输出力矩动作空间探索极难且容易损坏电机；输出目标关节角（位置残差 $q^{\text{des}} = q_0 + \alpha a_t$）配合底层高频 PD（200–1000Hz）等价于引入了天然的**局部弹簧阻尼稳定器**，大幅提升训练收敛速度与真机安全性。

---
title: 图解 Sim-to-Real 全链路排障：域随机化、系统辨识与 Sim2Sim 验证
shortTitle: Sim-to-Real 与 Sim2Sim 排障
category: 二、RL 运控与机器人学核心
categoryOrder: 2
order: 3
track: RL 运控核心
readingTime: 20 分钟
summary: 为什么仿真里丝滑行走的策略一上真机就震荡摔倒？系统拆解 Sim-to-Real 五大鸿沟、域随机化安全经验区间、Actuator Network，以及 Isaac Lab → MuJoCo 的 Sim2Sim 黄金核对清单。
tags:
  - Sim2Real
  - 域随机化
  - Sim2Sim
  - 排障清单
---

## 一、为什么仿真效果很好，真机一跑就摔倒或高频抽搐？

这是 RL 运控和具身操作面试中被问烂但极其区分“有没有真干过”的问题。千万不要只背一句“加域随机化”，而是按**物理系统闭环的 5 个环节**逐层拆解鸿沟来源：

```diagram:sim2real-gap
```

1. **执行器动力学失配（最大杀手）**：仿真里的理想 PD 控制器没有电机反电动势（Back-EMF）、减速器静摩擦/库仑摩擦、齿轮背隙、电流饱和、温升衰减和扭矩-转速外特性曲线。
2. **通信与推理延迟（相位滞后）**：真机链路 `IMU/编码器采集 → 总线传输 → 策略推理 → 下发电机` 通常存在 **15–40 ms** 延迟。从控制理论视角看，纯延迟 $e^{-\tau s}$ 直接侵蚀相位裕度，在较高 $K_p$ 下诱发高频自激震荡！
3. **传感器噪声与偏置**：IMU 存在零偏漂移与振动噪声、关节编码器有限分辨率与速度差分噪声、相机存在运动模糊/反光/畸变。
4. **接触与刚体动力学误差**：URDF 质量/质心/惯量张量与真实装配（线束、电池、散热片）不符；仿真接触求解器（PhysX vs MuJoCo）的弹性恢复与摩擦模型跟真实地板差异显著。
5. **观测/动作契约工程 Bug（占真机首次翻车 50% 以上！）**：关节排列顺序（URDF vs SDK）、正负号方向、默认站立角 `default_dof_pos`、四元数 `wxyz` vs `xyzw`、以及控制频率 `decimation` 对不上。

---

## 二、域随机化（Domain Randomization）工程经验安全区间

域随机化不是“越大越好”！范围太小无法覆盖真机误差，范围太大则会导致策略过于保守（迈不开步子、蹲着挪动）甚至训练不收敛。

下表给出足式/人形运控在 **Isaac Lab** 中常用的经验起始区间（建议配合课程学习逐步打开）：

| 随机化项目 | 推荐经验范围 | 物理目的与调参提示 |
| :--- | :--- | :--- |
| **机身附加质量** | $[-1.5,\ +3.0]\text{ kg}$（或 $\pm 15\%$） | 覆盖电池、传感器挂载与线缆重量误差 |
| **质心偏移 (CoM Offset)** | $[-0.05,\ +0.05]\text{ m}$ | 防止机器人重心微偏就前后栽倒 |
| **地面静/动摩擦系数 $\mu$** | $[0.2,\ 1.25]$ | 覆盖瓷砖打滑与地毯高阻力 |
| **关节 PD 刚度 $K_p$ / 阻尼 $K_d$** | 标称值的 $[0.8,\ 1.2]\times$ | 模拟电机温升、电压波动与关节刚度偏差 |
| **电机力矩缩放 / 强度** | $[0.85,\ 1.15]\times$ | 模拟减速器损耗与电池电量下降 |
| **关节零位偏置** | $[-0.03,\ +0.03]\text{ rad}$ | 覆盖真机上电归零标定误差 |
| **动作/观测延迟** | 随机 $0\sim 2$ 个控制周期（0–40ms） | **极关键！**用延迟队列模拟总线与推理延迟 |
| **周期性外力推搡 (Push)** | 每 8–15s 施加 $0.5\sim 1.5\text{ m/s}$ 速度冲击 | 逼迫策略学会抗摔恢复步态 |
| **观测噪声** | 关节角 $\pm 0.01\text{ rad}$、角速度 $\pm 0.2\text{ rad/s}$、重力投影 $\pm 0.05$ | 防止策略过拟合干净仿真数值 |

---

## 三、比纯随机化更高级的三大 Sim-to-Real 手段

1. **系统辨识（System Identification）**：
   - 真机吊装扫频（Chirp 信号），辨识各关节的等效转子惯量 $J_m$、粘滞阻尼 $b$、静摩擦 $f_c$，写回仿真物理参数，比盲目扩大随机化有效得多。
2. **Actuator Network（执行器神经网络）**：
   - 收集真机在各种负载下的（历史位置误差、关节速度 → 真实输出力矩）数据，训练一个轻量 MLP 替代仿真中的理想 PD 公式（ANYmal / 宇树多篇经典工作验证）。
3. **动作滤波与输出限幅**：
   - 对策略输出施加一阶低通滤波或限制单步最大变化率 $\Delta q_{\max}$，配合 Reward 中的 Action Rate 惩罚，可彻底消除高频抖腿。

---

## 四、没有真机怎么证明 Sim2Real 能力？—— Sim-to-Sim 黄金核对清单

**强烈建议你在简历项目里完成 `Isaac Lab (PhysX) → MuJoCo` 的零样本 Sim2Sim 迁移！** 因为两个物理引擎的接触求解器、积分方式、摩擦模型完全不同，能零样本跨引擎跑稳，面试官就会认可你具备真正的部署排障能力。

### Sim2Sim 首次上机 8 步必查清单（按翻车概率排序）

1. **关节顺序映射表（Joint Mapping）**：打印 Isaac Lab 的 `dof_names` 与 MuJoCo XML 的 `joint_names`，**逐一建立显式索引映射数组 `isaac2mujoco` 和 `mujoco2isaac`**，严禁假设两者顺序一致！
2. **四元数顺序**：确认 Gravity Projection 计算使用的是 `wxyz` 还是 `xyzw`，用静态站立帧打印 `projected_gravity` 必须等于 `[0, 0, -1]`。
3. **观测拼接顺序与归一化系数**：逐维对比 `obs_scales`（如 `ang_vel * 0.25`, `dof_vel * 0.05`, `lin_vel * 2.0`）以及 `clip_obs`。
4. **Action Scale 与 Default Pose**：核对目标关节角计算公式严格一致：
   $$q^{\text{des}} = q_{\text{default}} + \text{action\_scale} \cdot \text{clip}(a_t, -a_{\max}, a_{\max})$$
5. **控制频率与子步（Decimation）**：例如仿真物理步长 `dt = 0.005s`（200Hz），策略推理 `decimation = 4`（50Hz），MuJoCo 必须同步保持每 4 个 `mj_step` 推一次策略、每步更新一次 PD 力矩。
6. **PD 增益与力矩裁剪**：确认 MuJoCo 中使用纯力矩驱动（`motor` actuator）并在代码中手写 PD 公式 + `np.clip(tau, -tau_limit, tau_limit)`，而不是误用了 MuJoCo 内置 `position` actuator 导致双重 PD。
7. **初始姿态稳定性测试**：先不接入神经网络，直接发 `a_t = 0`（保持 `default_dof_pos`）让机器人纯 PD 站立 5 秒，确认 PD 参数本身不震荡、不塌陷。
8. **延迟与扰动压测**：在 MuJoCo 中人为注入 20ms 延迟与 100N 侧向推力，录屏记录恢复过程，放入项目 README。

---

## 五、最小可运行代码：Sim2Sim 部署核心推理循环骨架

```python
import numpy as np
import torch

def get_gravity_orientation(quat_wxyz: np.ndarray) -> np.ndarray:
    """将世界系重力 [0,0,-1] 投影到机器人机身坐标系"""
    w, x, y, z = quat_wxyz
    gx = 2.0 * (-z * x + w * y)
    gy = -2.0 * (z * y + w * x)
    gz = 1.0 - 2.0 * (w * w + z * z)
    return np.array([gx, gy, gz], dtype=np.float32)

# 在 MuJoCo 200Hz 主循环中，每 4 步执行一次 50Hz RL 策略
# tau = kp * (q_des - q_cur) + kd * (0.0 - dq_cur)
def compute_pd_torque(q_cur, dq_cur, q_des, kp, kd, torque_limit):
    tau = kp * (q_des - q_cur) - kd * dq_cur
    return np.clip(tau, -torque_limit, torque_limit)
```

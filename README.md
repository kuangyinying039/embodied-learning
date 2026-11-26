# 具身智能图解站 · Embodied AI Coding

> 一个面向**具身智能（Embodied AI）**方向的学习与求职一体化开源网站，排版风格对标 [小林 coding](https://xiaolincoding.com/)。专为控制科学与工程、强化学习（DRL）及相关工科背景同学打造，帮助你系统掌握 **VLA 具身大模型** 与 **RL 运动控制（Locomotion / WBC）**，并持续追踪行业最新前沿。

🌐 **在线直接访问**：[https://kuangyinying039.github.io/embodied-learning/](https://kuangyinying039.github.io/embodied-learning/)

---

## 一、项目主要内容

本项目采用清爽的三栏文档与结构化清单排版，覆盖“原理学习 → 代码复现 → 面试刷题 → 求职落地 → 前沿追踪”全链路：

1. **9 篇高清 SVG 图解长文（`/knowledge`）**
   - 涵盖控制+DRL 选岗决策、2026 四层具身系统架构、机器人数学与浮动基动力学、PPO+GAE 与非对称运控/WBC、Sim-to-Real 排障、模仿学习（BC / ACT / Diffusion Policy）、VLA 大模型（OpenVLA / π0~π0.7 / GR00T N1.7）、VLA + Residual RL / 世界模型，以及 LeRobot 数据清洗与真机异步部署。
2. **5 套可写进简历的复现实验手册（`/projects`）**
   - 包含 `Isaac Lab 运控 + MuJoCo Sim2Sim`、`LeRobot ACT vs DP`、`OpenPI/GR00T 单卡 LoRA 微调`、`Base + Residual RL 接触装配`、`SO-101 千元级真机闭环`。
   - 每套均提供硬件算力预算、Step-by-Step 命令、核心超参、消融实验表、高频排障清单、STAR 简历写法与面试追问。
3. **28 道高频面试八股与手撕代码（`/interview`）**
   - 每道题拆分为「考察意图 → 30 秒极速口述 → 2–3 分钟深度原理 → 追问反杀」，附 5 个核心手撕代码实现，支持本地打卡记录掌握进度。
4. **一站式求职作战台（`/routes` `/jobs` `/skills` `/resume` `/applications`）**
   - 提供 12 周双轨学习日程、2026 岗位薪资与企业分层图谱、12 项岗位能力自检矩阵、双版本简历模板，以及纯本地存储的投递进度看板（支持 JSON 导出）。
5. **实时前沿雷达（`/frontier`）**
   - 融合「人工精选核心里程碑」与「内置 Agent 每日自动抓取的最新论文与开源项目」。

---

## 二、核心优势

- **体系完整、直击求职痛点**：不是零散的论文搬运，而是把控制/DRL 基础、VLA 前沿、工程排障与简历面试打通，拿来就能按周推进。
- **图解直观、阅读舒适**：纯白文档风排版，配有 7 张高清 SVG 架构图、KaTeX 公式推导、可一键复制的代码块与全站快捷键搜索（`Ctrl + K`）。
- **内置实时前沿更新 Agent，内容不过时**：通过 GitHub Actions 每天自动检索 **arXiv (`cs.RO`)、GitHub、Hugging Face** 的最新具身智能论文与开源项目，自动分类更新并重新发布网页，真正实现无人值守维护。
- **零成本开源部署**：纯静态导出友好，任何人都可以一键 Fork 到自己的 GitHub 免费托管，也可以在本地电脑 2 分钟跑起来二次定制。

---

## 三、如何使用与部署

### 方式一：直接在线使用（最简单，无需安装）

直接打开在线网址即可阅读全部图解、复现手册、刷八股题与使用本地投递看板（打卡与看板数据保存在你的浏览器本地）：

👉 [https://kuangyinying039.github.io/embodied-learning/](https://kuangyinying039.github.io/embodied-learning/)

---

### 方式二：在自己的电脑上本地运行

如果你想在本地阅读、修改笔记，或者手动运行前沿搜索 Agent，按以下步骤操作即可：

#### 1. 环境准备
- 安装 [Node.js](https://nodejs.org/)（推荐 **v18 或 v20 LTS**）
- 安装 [Git](https://git-scm.com/)

#### 2. 克隆仓库并安装依赖

```bash
git clone https://github.com/kuangyinying039/embodied-learning.git
cd embodied-learning
npm install
```

#### 3. 启动本地开发服务器

```bash
npm run dev
```

启动成功后，在浏览器打开 [http://localhost:3000](http://localhost:3000) 即可访问。

#### 4. 手动触发前沿搜索 Agent（可选）

在项目根目录运行：

```bash
npm run agent:update
```

Agent 会自动抓取最新的 arXiv 论文、GitHub 热门具身仓库和 Hugging Face 模型，并更新到 `data/frontier-live.json`。

---

### 方式三：Fork 成你自己的公开网站（免费自动托管 + 每日自动更新）

如果你想拥有一份完全属于自己的公开网址，并让系统每天自动更新行业前沿：

1. 点击本仓库右上角的 **Fork**，将仓库复制到你自己的 GitHub 账号下。
2. 打开你 Fork 后的仓库，进入 **Settings → Pages**：
   - 将 **Build and deployment → Source** 设置为 **GitHub Actions**。
3. 进入 **Settings → Actions → General**：
   - 在 **Workflow permissions** 中勾选 **Read and write permissions** 并保存（用于允许前沿 Agent 自动提交每日更新）。
4. 进入仓库 **Actions** 页面，手动运行一次 **Deploy to GitHub Pages**，1–2 分钟后即可通过以下地址公开访问：
   ```text
   https://<你的GitHub用户名>.github.io/embodied-learning/
   ```
5. **（可选）开启 LLM 中文深度精炼**：
   - 默认情况下，前沿 Agent 无需任何 API Key 即可免费运行；
   - 如果希望 Agent 用大模型把抓取到的英文论文自动精炼为中文亮点与面试考点，可在仓库 **Settings → Secrets and variables → Actions** 中添加以下 Secrets（兼容 OpenAI / DeepSeek / 通义千问等任意 OpenAI 兼容接口）：
     - `OPENAI_API_KEY`：你的 API Key
     - `OPENAI_BASE_URL`：接口地址（可选，如 `https://api.deepseek.com/v1`）
     - `OPENAI_MODEL`：模型名称（可选，如 `deepseek-chat` 或 `gpt-4o-mini`）

> 💡 也可以直接登录 [Vercel](https://vercel.com/) 导入你 Fork 的仓库一键部署，国内访问速度更快，且支持免费绑定自定义域名。

---

## 四、目录结构速览

```text
├── app/                     # Next.js 15 App Router 页面（首页、图解、复现、八股、求职等）
├── components/              # SVG 图解组件、Markdown 渲染器、全局搜索、打卡组件
├── content/knowledge/       # 9 篇 Markdown 图解长文（支持直接增删改）
├── data/frontier-live.json  # 前沿更新 Agent 自动生成的实时情报数据
├── lib/                     # 文档解析、复现手册数据、面试题库与岗位图谱
├── scripts/frontier-agent.mjs # 实时前沿搜索与更新 Agent 脚本
└── .github/workflows/       # GitHub Actions 自动更新与 Pages 自动部署流水线
```

如果这个项目对你的学习或求职有帮助，欢迎点一个 **Star** ⭐ 或分享给身边做具身智能的同学！

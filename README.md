# 具身智能图解站 · Embodied AI Coding

> 对标 [小林 coding](https://xiaolincoding.com/) 风格的**具身智能图解知识库、复现实验手册、面试八股题库与实时前沿雷达**，专为控制科学与工程 / DRL 方向切入 **VLA 具身大模型** 与 **RL 运动控制（Locomotion / WBC）** 打造。

## 核心亮点

- **9 篇高清 SVG 图解长文**：覆盖控制+DRL 选岗指南、四层具身架构、浮动基动力学与阻抗控制、PPO+GAE 与非对称运控、Sim-to-Real 排障、ACT/Diffusion Policy、π0~π0.7 与 GR00T N1.7、VLA+Residual RL、LeRobot 数据与真机异步部署。
- **5 套可写进简历的复现手册**：提供硬件预算、Step-by-Step 命令、核心超参、消融表、翻车排障清单、STAR 简历模板与面试追问。
- **28 道 2026 高频面试八股 + 5 个手撕代码**：支持 30 秒极速口述、3 分钟深度原理展开与本地掌握进度打卡。
- **内置「实时前沿搜索与自动更新 Agent」**：通过 GitHub Actions 每天自动检索 **arXiv (cs.RO) / GitHub / Hugging Face** 最新具身智能前沿并更新 `data/frontier-live.json`，随后自动重新构建并发布到公开网址！

---

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000` 即可浏览。

手动触发一次前沿搜索 Agent：

```bash
npm run agent:update
```

---

## 公开上线方式（零成本全自动）

### 方式一：GitHub Pages（已内置全自动 Workflow）
1. 将本仓库推送到你的 GitHub 公开仓库（分支 `main`）。
2. 打开仓库 `Settings → Pages`，将 **Source** 设置为 **GitHub Actions**。
3. 仓库内 `.github/workflows/deploy-pages.yml` 会自动构建并发布到：
   `https://<你的GitHub用户名>.github.io/<仓库名>/`

### 方式二：Vercel（访问速度更快，推荐绑定自定义域名）
1. 登录 [Vercel](https://vercel.com/) → `Add New Project` → 导入本 GitHub 仓库。
2. 保持默认 Next.js 配置点击 `Deploy`，1 分钟后即可获得公开 HTTPS 网址，且每次 Agent 自动更新 push 后都会自动重新部署！

---

## 实时前沿更新 Agent 配置说明

- **默认免配置运行**：`.github/workflows/frontier-agent.yml` 每天北京时间 `08:00` 自动运行（也可在 GitHub 仓库 `Actions` 页面点击 `Run workflow` 随时手动触发），自动抓取 arXiv / GitHub / Hugging Face 最新具身论文与开源项目，按赛道分类后自动 commit & push。
- **开启 LLM 中文深度精炼（可选）**：在 GitHub 仓库 `Settings → Secrets and variables → Actions` 中添加以下 Secrets（兼容 OpenAI / DeepSeek / 通义千问 / 硅基流动等任意 OpenAI 兼容接口）：
  - `OPENAI_API_KEY`：你的 API Key
  - `OPENAI_BASE_URL`（可选，如 `https://api.deepseek.com/v1`）
  - `OPENAI_MODEL`（可选，如 `deepseek-chat` 或 `gpt-4o-mini`）

#!/usr/bin/env node
/**
 * 具身智能前沿实时搜索与自动更新 Agent
 * 数据源：
 *   1. arXiv API（cs.RO / cs.LG 最新 VLA、RL 运控、世界模型、Sim-to-Real 论文）
 *   2. GitHub Search API（近期活跃的高星具身智能开源项目与框架）
 *   3. Hugging Face API（最新开源 VLA / LeRobot / 具身模型）
 * 智能提炼：
 *   - 若设置环境变量 OPENAI_API_KEY（兼容 DeepSeek/OpenAI/Qwen 等），自动用 LLM 提炼中文核心亮点与面试考点；
 *   - 否则使用内置规则分类与摘要器，确保零成本 100% 稳定运行。
 */

import fs from 'node:fs';
import path from 'node:path';

const OUTPUT_PATH = path.join(process.cwd(), 'data', 'frontier-live.json');
const MAX_ITEMS = 24;

function cleanText(text = '') {
  return text.replace(/\s+/g, ' ').trim();
}

function classifyTrack(title, summary) {
  const hay = `${title} ${summary}`.toLowerCase();
  if (/(world model|video generation|world-action|wam|cosmos|dreamer|predict.*future)/i.test(hay)) {
    return { type: '世界模型', tag: 'World Model / WAM' };
  }
  if (/(benchmark|eval|evaluation|dataset|libero|calvin|simpler|suite)/i.test(hay)) {
    return { type: '评测基准', tag: 'Benchmark & Eval' };
  }
  if (/(humanoid|locomotion|whole-body|wbc|quadruped|sim-to-real|sim2real|mpc|legged|isaac|mujoco|reinforcement learning|ppo|residual rl)/i.test(hay)) {
    return { type: 'RL 与运控', tag: 'RL / Locomotion / Sim2Real' };
  }
  if (/(vla|vision-language-action|flow matching|diffusion policy|manipulation|dexterous|pi0|gr00t|openvla|act|imitation)/i.test(hay)) {
    return { type: 'VLA 模型', tag: 'VLA / Manipulation' };
  }
  return { type: '开源框架', tag: 'Embodied AI Open-Source' };
}

function makeFallbackHighlight(source, title, rawSummary) {
  const snippet = cleanText(rawSummary).slice(0, 170);
  if (source === 'arXiv') {
    return `【arXiv 最新论文】${snippet}${rawSummary.length > 170 ? '...' : ''}`;
  }
  if (source === 'GitHub') {
    return `【GitHub 热门开源】${snippet || title}`;
  }
  return `【Hugging Face 新模型】${snippet || title}`;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'User-Agent': 'Embodied-AI-Frontier-Agent/1.0',
        ...(options.headers || {}),
      },
    });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchArxivPapers() {
  const queries = [
    'all:"vision-language-action" OR all:"VLA" AND cat:cs.RO',
    '(all:"humanoid locomotion" OR all:"whole-body control" OR all:"sim-to-real") AND cat:cs.RO',
    '(all:"world model" AND (all:"robot" OR all:"embodied")) AND cat:cs.RO',
  ];

  const collected = [];
  for (const q of queries) {
    const url = `https://export.arxiv.org/api/query?search_query=${encodeURIComponent(q)}&sortBy=submittedDate&sortOrder=descending&max_results=5`;
    try {
      const res = await fetchWithTimeout(url);
      if (!res.ok) continue;
      const xml = await res.text();
      const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
      for (const entry of entries) {
        const idMatch = entry.match(/<id>([\s\S]*?)<\/id>/);
        const titleMatch = entry.match(/<title>([\s\S]*?)<\/title>/);
        const summaryMatch = entry.match(/<summary>([\s\S]*?)<\/summary>/);
        const publishedMatch = entry.match(/<published>([\s\S]*?)<\/published>/);
        const authorMatch = entry.match(/<author>\s*<name>([\s\S]*?)<\/name>/);

        const link = cleanText(idMatch?.[1] || '');
        const title = cleanText(titleMatch?.[1] || '');
        const summary = cleanText(summaryMatch?.[1] || '');
        const date = (publishedMatch?.[1] || '').slice(0, 10);
        const firstAuthor = cleanText(authorMatch?.[1] || 'arXiv');
        if (!title || !link) continue;

        const { type, tag } = classifyTrack(title, summary);
        collected.push({
          id: `arxiv-${link.split('/').pop()?.replace(/[^a-zA-Z0-9._-]/g, '')}`,
          title,
          org: `arXiv · ${firstAuthor} 等`,
          date,
          type,
          tag,
          source: 'arXiv',
          rawSummary: summary,
          highlight: makeFallbackHighlight('arXiv', title, summary),
          url: link,
          lastVerified: new Date().toISOString().slice(0, 10),
        });
      }
    } catch (err) {
      console.warn(`[arXiv] skip query due to: ${err.message}`);
    }
  }
  return collected;
}

async function fetchGithubRepos() {
  const sinceDate = new Date(Date.now() - 45 * 24 * 3600 * 1000).toISOString().slice(0, 10);
  const query = `(embodied OR "vision-language-action" OR lerobot OR "isaac-lab" OR humanoid) pushed:>=${sinceDate} stars:>=80`;
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=updated&order=desc&per_page=8`;
  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetchWithTimeout(url, { headers });
    if (!res.ok) return [];
    const data = await res.json();
    const repos = Array.isArray(data.items) ? data.items : [];
    return repos.map((repo) => {
      const desc = cleanText(repo.description || '');
      const { type, tag } = classifyTrack(repo.full_name, desc);
      return {
        id: `gh-${repo.id}`,
        title: `${repo.full_name} (★ ${repo.stargazers_count})`,
        org: `GitHub · ${repo.owner?.login || 'OpenSource'}`,
        date: (repo.pushed_at || repo.updated_at || '').slice(0, 10),
        type: type === 'VLA 模型' || type === 'RL 与运控' ? type : '开源框架',
        tag,
        source: 'GitHub',
        rawSummary: desc,
        highlight: makeFallbackHighlight('GitHub', repo.full_name, desc),
        url: repo.html_url,
        lastVerified: new Date().toISOString().slice(0, 10),
      };
    });
  } catch (err) {
    console.warn(`[GitHub] skip due to: ${err.message}`);
    return [];
  }
}

async function fetchHuggingFaceModels() {
  const url = 'https://huggingface.co/api/models?search=vla&sort=lastModified&direction=-1&limit=5';
  try {
    const res = await fetchWithTimeout(url);
    if (!res.ok) return [];
    const models = await res.json();
    if (!Array.isArray(models)) return [];
    return models
      .filter((m) => (m.likes || 0) >= 5 || (m.downloads || 0) >= 100)
      .slice(0, 4)
      .map((m) => {
        const modelId = m.id || m.modelId;
        const { type, tag } = classifyTrack(modelId, (m.tags || []).join(' '));
        return {
          id: `hf-${modelId.replace(/[^a-zA-Z0-9._-]/g, '-')}`,
          title: `${modelId} (↓${m.downloads || 0} / ♥${m.likes || 0})`,
          org: 'Hugging Face Hub',
          date: (m.lastModified || new Date().toISOString()).slice(0, 10),
          type,
          tag,
          source: 'HuggingFace',
          rawSummary: `Tags: ${(m.tags || []).slice(0, 6).join(', ')}`,
          highlight: `【HF 最新具身权重】${modelId}，近期下载 ${m.downloads || 0} 次，标签：${(m.tags || []).slice(0, 4).join(' / ') || 'VLA'}。`,
          url: `https://huggingface.co/${modelId}`,
          lastVerified: new Date().toISOString().slice(0, 10),
        };
      });
  } catch (err) {
    console.warn(`[HuggingFace] skip due to: ${err.message}`);
    return [];
  }
}

async function enrichWithLLM(items) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || items.length === 0) {
    return { items, usedLLM: false };
  }

  const baseUrl = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

  const promptPayload = items.slice(0, 12).map((it, idx) => ({
    idx,
    title: it.title,
    source: it.source,
    rawSummary: (it.rawSummary || '').slice(0, 320),
  }));

  try {
    const res = await fetchWithTimeout(
      `${baseUrl}/chat/completions`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content:
                '你是具身智能（VLA 与 RL 运动控制）前沿技术编辑。请把输入的英文/开源项目摘要精炼为简洁中文，输出 JSON：{"results":[{"idx":0,"highlight":"80字内中文核心亮点与面试价值","type":"VLA 模型|世界模型|RL 与运控|评测基准|开源框架"}]}。',
            },
            {
              role: 'user',
              content: JSON.stringify(promptPayload),
            },
          ],
        }),
      },
      30000
    );

    if (!res.ok) {
      console.warn(`[LLM] HTTP ${res.status}, fallback to rule mode`);
      return { items, usedLLM: false };
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content;
    const parsed = JSON.parse(content || '{}');
    const resultMap = new Map((parsed.results || []).map((r) => [r.idx, r]));

    const enriched = items.map((it, idx) => {
      const r = resultMap.get(idx);
      if (!r) return it;
      return {
        ...it,
        highlight: r.highlight || it.highlight,
        type: r.type || it.type,
      };
    });
    return { items: enriched, usedLLM: true };
  } catch (err) {
    console.warn(`[LLM] fallback to rule mode: ${err.message}`);
    return { items, usedLLM: false };
  }
}

async function main() {
  console.log('🤖 启动具身智能实时前沿搜索 Agent...');
  const [arxiv, github, hf] = await Promise.all([
    fetchArxivPapers(),
    fetchGithubRepos(),
    fetchHuggingFaceModels(),
  ]);

  const combined = [...arxiv, ...github, ...hf];
  const dedupMap = new Map();
  for (const item of combined) {
    const key = item.url.toLowerCase();
    if (!dedupMap.has(key)) {
      dedupMap.set(key, item);
    }
  }

  let sorted = Array.from(dedupMap.values())
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, MAX_ITEMS);

  const { items: finalItems, usedLLM } = await enrichWithLLM(sorted);

  // Strip rawSummary to keep JSON lean
  const cleanItems = finalItems.map(({ rawSummary, ...rest }) => rest);

  // If network completely failed and got 0 items, keep previous file intact
  if (cleanItems.length === 0 && fs.existsSync(OUTPUT_PATH)) {
    console.log('⚠️ 本次未抓取到新数据，保留现有 data/frontier-live.json');
    return;
  }

  const output = {
    updatedAt: new Date().toISOString(),
    agentMode: usedLLM ? 'LLM 智能精炼模式' : '多源实时检索 + 规则分类模式',
    sources: ['arXiv (cs.RO)', 'GitHub Search API', 'Hugging Face Hub'],
    stats: {
      total: cleanItems.length,
      arxiv: arxiv.length,
      github: github.length,
      huggingface: hf.length,
    },
    items: cleanItems,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2), 'utf-8');
  console.log(
    `✅ 更新完成！共写入 ${cleanItems.length} 条实时前沿（arXiv: ${arxiv.length}, GitHub: ${github.length}, HF: ${hf.length}），模式：${output.agentMode}`
  );
}

main().catch((err) => {
  console.error('❌ Frontier Agent 运行失败:', err);
  process.exit(1);
});

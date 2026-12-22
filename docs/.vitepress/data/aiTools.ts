export interface AiToolItem {
  name: string;
  category: 'chat' | 'coding' | 'visual' | 'audio';
  categoryLabel: string;
  logo: string;
  entry: string;
  networkTip: string;
  officialUrl?: string;
}

export const AI_CATEGORIES = [
  { id: 'all', label: '全部工具' },
  { id: 'chat', label: 'AI 对话与大模型' },
  { id: 'coding', label: 'AI 编程与开发' },
  { id: 'visual', label: 'AI 图像与视频' },
  { id: 'audio', label: 'AI 音频与效率' }
] as const;

export const AI_TOOLS: AiToolItem[] = [
  // 对话与大模型 (11)
  { name: 'ChatGPT', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/chatgpt.svg', entry: 'Web / iOS(外区) / Android / 桌面端', networkTip: '建议美/日/新/台节点（避开香港）', officialUrl: 'https://chatgpt.com/' },
  { name: 'Claude', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/claude.svg', entry: 'Web / iOS(外区) / Android / 桌面端', networkTip: '风控较严，建议固定单地区出口', officialUrl: 'https://claude.ai/' },
  { name: 'Gemini', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/gemini.svg', entry: 'Web / Android / Google App', networkTip: '需美/日/新/台节点（避开香港）', officialUrl: 'https://gemini.google.com/' },
  { name: 'DeepSeek', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/deepseek.svg', entry: 'Web / iOS / Android', networkTip: '国内直连可用，跨境 API 建议配置分流', officialUrl: 'https://chat.deepseek.com/' },
  { name: 'Grok', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/grok.svg', entry: 'Web / X App / iOS(外区)', networkTip: '需海外常规节点与 X 账号', officialUrl: 'https://grok.com/' },
  { name: 'Qwen (通义千问)', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/qwen.svg', entry: 'Web / 客户端 / GitHub 开源权重', networkTip: '开源权重下载可走代理加速 HuggingFace', officialUrl: 'https://chat.qwen.ai/' },
  { name: 'Kimi', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/kimi.svg', entry: 'Web / iOS / Android', networkTip: '国内直连，请在规则模式直连名单内保留', officialUrl: 'https://kimi.moonshot.cn/' },
  { name: 'Perplexity', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/perplexity.svg', entry: 'Web / iOS(外区) / Android / macOS', networkTip: '需海外节点，留意 Cloudflare 验证频次', officialUrl: 'https://www.perplexity.ai/' },
  { name: 'Poe', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/poe.svg', entry: 'Web / 外区 App Store / Android', networkTip: '需海外节点访问', officialUrl: 'https://poe.com/' },
  { name: 'Manus', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/manus.svg', entry: 'Web 端任务工作台', networkTip: '需稳定低丢包海外线路维持长连接', officialUrl: 'https://manus.im/' },
  { name: 'Genspark', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai-tools/genspark.svg', entry: 'Web 端 AI 搜索与工作台', networkTip: '需海外节点，避免高频切换 IP', officialUrl: 'https://www.genspark.ai/' },
  // 编程与开发 (11)
  { name: 'Claude Code', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/claude-code.svg', entry: 'npm CLI (@anthropic-ai/claude-code)', networkTip: '终端需配置 TUN 或 HTTP_PROXY' },
  { name: 'OpenAI Codex CLI', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/openai-codex.svg', entry: 'npm CLI (@openai/codex)', networkTip: '终端需走代理且节点支持 OpenAI' },
  { name: 'Gemini CLI', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/gemini-cli.svg', entry: 'npm CLI (@google/gemini-cli)', networkTip: '需美/日/新节点与终端代理' },
  { name: 'Cursor', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/cursor.svg', entry: 'Windows / macOS / Linux 桌面安装包', networkTip: '安装与插件更新建议开启 TUN 模式', officialUrl: 'https://www.cursor.com/' },
  { name: 'Windsurf', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/windsurf.svg', entry: 'Windows / macOS / Linux 桌面安装包', networkTip: '代码补全需稳定低延迟代理', officialUrl: 'https://windsurf.com/' },
  { name: 'GitHub Copilot', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/github-copilot.svg', entry: 'VS Code / JetBrains 插件市场', networkTip: '确保 GitHub API 与 Copilot 域名走代理', officialUrl: 'https://github.com/features/copilot' },
  { name: 'Antigravity', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/antigravity.svg', entry: '桌面 IDE 客户端', networkTip: '建议使用 TUN 模式确保后台进程连通' },
  { name: 'Cline', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/cline.svg', entry: 'VS Code 扩展安装', networkTip: '插件下载与 API 请求依赖代理规则' },
  { name: 'Roo Code', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/roo-code.svg', entry: 'VS Code 扩展安装', networkTip: '支持自定义 API 端点与终端代理' },
  { name: 'OpenCode', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/opencode.svg', entry: '终端 CLI / GitHub Release', networkTip: 'GitHub 下载与模型调用需终端代理' },
  { name: 'Aider', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai-tools/aider.svg', entry: 'pip / uv Python 包安装', networkTip: '需配置 pip 代理或开启 TUN 模式' },
  // 图像与视频 (9)
  { name: 'Midjourney', category: 'visual', categoryLabel: 'AI 图像与视频', logo: '/images/ai-tools/midjourney.svg', entry: 'Web / Discord 客户端', networkTip: '需稳定海外节点加载大图与 Discord', officialUrl: 'https://www.midjourney.com/' },
  { name: 'DALL·E', category: 'visual', categoryLabel: 'AI 图像与视频', logo: '/images/ai-tools/dalle.svg', entry: '集成于 ChatGPT / OpenAI API', networkTip: '同 ChatGPT 地区与出口要求' },
  { name: 'Sora', category: 'visual', categoryLabel: 'AI 图像与视频', logo: '/images/ai-tools/sora.svg', entry: 'Web / iOS(美区)', networkTip: '高清视频流下载对带宽稳定性要求较高', officialUrl: 'https://sora.com/' },
  { name: 'Ideogram', category: 'visual', categoryLabel: 'AI 图像与视频', logo: '/images/ai-tools/ideogram.svg', entry: 'Web 端生成平台', networkTip: '需海外节点并保持登录态稳定', officialUrl: 'https://ideogram.ai/' },
  { name: 'Krea AI', category: 'visual', categoryLabel: 'AI 图像与视频', logo: '/images/ai-tools/krea.svg', entry: 'Web 实时画布', networkTip: '实时渲染依赖 WebSocket 低延迟线路', officialUrl: 'https://www.krea.ai/' },
  { name: 'Runway', category: 'visual', categoryLabel: 'AI 图像与视频', logo: '/images/ai-tools/runway.svg', entry: 'Web / iOS(外区)', networkTip: '视频素材上传下载建议选用低丢包线路', officialUrl: 'https://runwayml.com/' },
  { name: '可灵 (Kling AI)', category: 'visual', categoryLabel: 'AI 图像与视频', logo: '/images/ai-tools/kling.svg', entry: 'Web / App', networkTip: '国内版直连，国际版需海外节点' },
  { name: 'Pika', category: 'visual', categoryLabel: 'AI 图像与视频', logo: '/images/ai-tools/pika.svg', entry: 'Web 端视频生成', networkTip: '需海外节点访问与素材下载', officialUrl: 'https://pika.art/' },
  { name: 'NovelAI', category: 'visual', categoryLabel: 'AI 图像与视频', logo: '/images/ai-tools/novelai.svg', entry: 'Web 端', networkTip: '需海外节点与稳定图片 CDN 加载', officialUrl: 'https://novelai.net/' },
  // 音频与效率 (5)
  { name: 'Suno', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai-tools/suno.svg', entry: 'Web / iOS(外区)', networkTip: '需海外节点，音频导出建议稳定线路', officialUrl: 'https://suno.com/' },
  { name: 'ElevenLabs', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai-tools/elevenlabs.svg', entry: 'Web / iOS / Android', networkTip: '对共享机房 IP 较敏感，避免频繁切节点', officialUrl: 'https://elevenlabs.io/' },
  { name: 'Notion AI', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai-tools/notion-ai.svg', entry: 'Web / Windows / macOS / 移动端', networkTip: '桌面同步与 AI 补全建议开启代理规则', officialUrl: 'https://www.notion.so/' },
  { name: 'Photoroom', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai-tools/photoroom.svg', entry: 'Web / iOS(外区) / Android', networkTip: '移动端需外区商店下载安装包', officialUrl: 'https://www.photoroom.com/' },
  { name: 'Magnific AI', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai-tools/magnific-ai.svg', entry: 'Web 端高清放大', networkTip: '大图上传下载依赖较高海外带宽', officialUrl: 'https://magnific.ai/' }
];

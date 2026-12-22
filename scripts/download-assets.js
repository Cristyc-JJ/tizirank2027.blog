const fs = require('fs');
const path = require('path');

const clientsDir = path.join(__dirname, '..', 'docs', 'public', 'images', 'clients');
const aiDir = path.join(__dirname, '..', 'docs', 'public', 'images', 'ai-tools');
fs.mkdirSync(clientsDir, { recursive: true });
fs.mkdirSync(aiDir, { recursive: true });

const clientFiles = [
  'verge.png',
  'shadowrocket.jpg',
  'v2rayn.png',
  'v2rayng.png',
  'meta.png',
  'flclash.webp',
  'karing.jpg',
  'hiddify.jpg',
  'sfa.png',
  'clashmi.jpg'
];

const aiFiles = [
  'chatgpt.svg', 'claude.svg', 'gemini.svg', 'deepseek.svg', 'grok.svg',
  'qwen.svg', 'kimi.svg', 'perplexity.svg', 'poe.svg', 'manus.svg', 'genspark.svg',
  'claude-code.svg', 'openai-codex.svg', 'gemini-cli.svg', 'cursor.svg', 'windsurf.svg',
  'github-copilot.svg', 'antigravity.svg', 'cline.svg', 'roo-code.svg', 'opencode.svg', 'aider.svg',
  'midjourney.svg', 'dalle.svg', 'sora.svg', 'ideogram.svg', 'krea.svg', 'runway.svg',
  'kling.svg', 'pika.svg', 'novelai.svg',
  'suno.svg', 'elevenlabs.svg', 'notion-ai.svg', 'photoroom.svg', 'magnific-ai.svg'
];

async function downloadFile(url, dest) {
  try {
    const res = await fetch(url);
    if (!res.ok) return { url, ok: false, status: res.status };
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    return { url, ok: true, size: buf.length };
  } catch (err) {
    return { url, ok: false, error: err.message };
  }
}

async function main() {
  const results = { ok: 0, fail: [] };
  for (const f of clientFiles) {
    const r = await downloadFile(`https://jctj.cc/images/clients/${f}`, path.join(clientsDir, f));
    if (r.ok) results.ok++; else results.fail.push(r);
  }
  for (const f of aiFiles) {
    const r = await downloadFile(`https://jctj.cc/images/ai/${f}`, path.join(aiDir, f));
    if (r.ok) results.ok++; else results.fail.push(r);
  }
  console.log(`Downloaded ${results.ok} assets, ${results.fail.length} failed.`);
  if (results.fail.length) console.log(JSON.stringify(results.fail, null, 2));
}

main();

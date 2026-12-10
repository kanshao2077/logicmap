import fs from 'node:fs';
import path from 'node:path';
const input = process.argv[2];
if (!input) throw Error('用法：node render.mjs 文档.json [输出.html]');
const doc = JSON.parse(fs.readFileSync(input, 'utf8'));
function check(n) {
  if (!n || typeof n.label !== 'string' || !n.label.trim()) throw Error('节点缺少 label');
  for (const key of ['detail','evidence','analysis','review']) {
    if (key in n && typeof n[key] !== 'string') throw Error(key + ' 应为文本');
  }
  (n.children ?? []).forEach(check);
}
check(doc.root);
if (!['mindmap','flow','tree'].includes(doc.layout)) throw Error('未知布局');
const output = process.argv[3] ?? path.join(path.dirname(input), path.parse(input).name + '.html');
if (path.resolve(input) === path.resolve(output)) throw Error('源文件与输出路径相同');
const asset = name => fs.readFileSync(new URL('../assets/' + name, import.meta.url),'utf8');
const parts = {LIB:asset('d3.min.js'), DATA:JSON.stringify(doc).replaceAll('<','\\u003c'), LICENSE:asset('D3-LICENSE')};
fs.writeFileSync(output,asset('viewer.html').replace(/@@(LIB|DATA|LICENSE)@@/g, (_, key) => parts[key]));

if(!process.argv.includes('--no-history')){
  try{const {remember}=await import('./history.mjs');remember(doc.root.label,input,output)}
  catch(error){console.warn('导图已生成，最近记录未写入：',error.message)}
}

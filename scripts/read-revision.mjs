import fs from 'node:fs';

const [input, output] = process.argv.slice(2);
if (!input) throw Error('用法：node scripts/read-revision.mjs 修订版.html [新文件.json]');
const html = fs.readFileSync(input, 'utf8');
const block = html.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/i);
if (!block) throw Error('未找到 LogicMap 内嵌的导图数据');
const doc = JSON.parse(block[1]);
if (typeof doc?.root?.label !== 'string' || !['mindmap', 'tree', 'flow'].includes(doc.layout)) {
  throw Error('内嵌数据不符合 LogicMap 文档格式');
}
const json = JSON.stringify(doc, null, 2) + '\n';
if (output) fs.writeFileSync(output, json, {flag: 'wx'});
else process.stdout.write(json);

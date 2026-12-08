import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash, randomUUID} from 'node:crypto';
import {pathToFileURL} from 'node:url';

const directory=path.join(os.homedir(),'.logicmap','recent');
export function remember(title,input,output){
  const html=path.resolve(output);
  const key=createHash('sha256').update(html).digest('hex');
  const record={title,html,json:path.resolve(input),updated:new Date().toISOString()};
  fs.mkdirSync(directory,{recursive:true,mode:0o700});
  const temp=path.join(directory,randomUUID()+'.tmp');
  fs.writeFileSync(temp,JSON.stringify(record),{mode:0o600});
  fs.renameSync(temp,path.join(directory,key+'.json'));
}
if(process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
  const query=process.argv.slice(2).join(' ').toLowerCase();
  const files=fs.existsSync(directory)?fs.readdirSync(directory):[];
  const records=files.filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync(path.join(directory,f),'utf8')));
  console.log(JSON.stringify(records.filter(r=>fs.existsSync(r.html)&&(r.title+' '+r.html).toLowerCase().includes(query)).sort((a,b)=>b.updated.localeCompare(a.updated)),null,2));
}

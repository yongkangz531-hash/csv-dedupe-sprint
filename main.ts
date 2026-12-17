import { writeFileSync } from 'node:fs';

const entry = `// main.mjs — exact CSV dedupe in one pass, no CSV parsing:
// whole-line comparison keeps quoted commas/quotes untouched.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
const id=process.argv[2]||readdirSync('/input').find(f=>f.endsWith('.in')).slice(0,-3);
const lines=readFileSync(\`/input/\${id}.in\`,'utf8').split('\\n');
if(lines.at(-1)==='')lines.pop(); // ignore single trailing empty line
const seen=new Set(),out=lines.length?[lines[0]]:[]; // header once, unchanged
for(let i=1;i<lines.length;i++){
  const row=lines[i];
  if(!seen.has(row)){seen.add(row);out.push(row)} // first occurrence, original order
}
writeFileSync(\`/output/\${id}.out\`,out.length?out.join('\\n')+'\\n':'');
// O(n): one split, O(1) Set lookup per row, one join, one write.
`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} outside 1..1000`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
writeFileSync(`${outDir}/entry.txt`, entry);

import fs from 'fs';

let content = fs.readFileSync('src/components/FlowSteps.tsx', 'utf8');

// Fix the inline-flex p-3 bg-black ... to bg-gray-100
content = content.replace(/className="inline-flex p-3 bg-black rounded-full text-black"/g, 'className="inline-flex p-3 bg-gray-100 rounded-full text-black"');

// Fix the battery tags (mais comum) line 320 approx
content = content.replace(/className="absolute -top-2\.5 right-4 bg-black text-black/g, 'className="absolute -top-2.5 right-4 bg-black text-white');

fs.writeFileSync('src/components/FlowSteps.tsx', content);

console.log('Fixed additional contrasts');

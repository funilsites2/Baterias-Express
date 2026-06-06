import fs from 'fs';

let content = fs.readFileSync('src/components/FlowSteps.tsx', 'utf8');

// For the Depoimentos section
content = content.replace(/className="space-y-8"/g, 'className="w-full max-w-7xl mx-auto px-4 md:px-16 space-y-8"');

// Fix duplicate additions just in case
content = content.replace(/className="w-full max-w-7xl mx-auto px-4 md:px-16 w-full max-w-7xl mx-auto px-4 md:px-16/g, 'className="w-full max-w-7xl mx-auto px-4 md:px-16');

fs.writeFileSync('src/components/FlowSteps.tsx', content);

console.log('Fixed flow steps container classes');

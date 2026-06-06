import fs from 'fs';
import path from 'path';

const map = {
  'bg-yellow-400': 'bg-emerald-500',
  'hover:bg-yellow-400': 'hover:bg-emerald-400',
  'hover:bg-yellow-300': 'hover:bg-white text-black',
  'border hover:border-yellow-400': 'border hover:border-emerald-500',
  'hover:border-yellow-400/50': 'hover:border-emerald-500/50',
  'text-yellow-400': 'text-emerald-400',
  'border-yellow-400': 'border-emerald-500',
  'border-yellow-400/50': 'border-emerald-500/20',
  'bg-yellow-400/10': 'bg-emerald-500/10',
  'bg-yellow-500': 'bg-emerald-600',
  'from-yellow-500': 'from-emerald-600',
  'to-yellow-400': 'to-emerald-500',
  'from-yellow-400': 'from-emerald-500',
  'to-yellow-300': 'to-emerald-400',
  'fill-yellow-400': 'fill-emerald-500',
  'accent-yellow-400': 'accent-emerald-500',
  'ring-yellow-400': 'ring-emerald-500',
  'shadow-\\[0_0_15px_rgba\\(250,204,21,0\\.35\\)\\]': 'shadow-[0_0_15px_rgba(16,185,129,0.35)]',
  'drop-shadow-\\[0_0_8px_rgba\\(250,204,21,0\\.2\\)\\]': 'drop-shadow-[0_0_8px_rgba(16,185,129,0.2)]',

  'bg-zinc-950': 'bg-slate-900',
  'bg-zinc-900': 'bg-slate-900/50',
  'bg-zinc-900/50': 'bg-slate-900/50',
  'bg-zinc-900/40': 'bg-slate-900/40',
  'border-zinc-950': 'border-slate-800',
  'border-zinc-900': 'border-slate-800',
  'border-zinc-800': 'border-slate-800',
  'border-zinc-800/80': 'border-slate-800',
  'bg-zinc-800': 'bg-slate-800',
  'text-zinc-900': 'text-black',
  'text-zinc-600': 'text-slate-500',
  'text-zinc-500': 'text-slate-500',
  'text-zinc-400': 'text-slate-400',
  'text-zinc-300': 'text-slate-300',
  'hover:bg-zinc-800': 'hover:bg-slate-800',
  'hover:border-zinc-700': 'hover:border-slate-700',

  'text-gray-100': 'text-white',
  'text-gray-200': 'text-white',
  'text-gray-300': 'text-slate-300',
  'text-gray-400': 'text-slate-400',
  'text-gray-500': 'text-slate-500',
  'border-gray-800': 'border-slate-800',
  'border-gray-900': 'border-slate-800',
  'bg-gray-900': 'bg-slate-900/50',

  'bg-\\[#0d0d0e\\]': 'bg-[#050505]',
  'selection:bg-yellow-400': 'selection:bg-emerald-500'
};

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('src');
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  for (const ObjectEntry of Object.entries(map)) {
    const key = ObjectEntry[0];
    const value = ObjectEntry[1];
    const regex = new RegExp(key, 'g');
    content = content.replace(regex, value);
  }
  
  // Specific professional polish design tweaks:
  // rounded-xl -> rounded-2xl (only roughly)
  // Let's do some specific replacements for structure mapping
  content = content.replace(/rounded-xl/g, 'rounded-2xl');
  content = content.replace(/rounded-2xl/g, 'rounded-3xl'); // Since what was xl became 2xl, what was 2xl can be 3xl
  content = content.replace(/px-3/g, 'px-4').replace(/py-2/g, 'py-2.5'); // Slightly more generous padding for buttons
  content = content.replace(/bg-black\/60/g, 'bg-slate-900/50');
  content = content.replace(/bg-black\/40/g, 'bg-black/40');
  
  fs.writeFileSync(file, content);
}
console.log('Theme replaced successfully');

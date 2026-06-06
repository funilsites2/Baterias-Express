import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts')) results.push(file);
    }
  });
  return results;
}

const colorMap = {
  'bg-green-': 'bg-yellow-',
  'text-green-': 'text-yellow-',
  'border-green-': 'border-yellow-',
  'bg-emerald-': 'bg-yellow-',
  'text-emerald-': 'text-yellow-',
  'border-emerald-': 'border-yellow-',
  'emerald': 'yellow',
  'bg-[#E2FDCF]': 'bg-[#FFF9C4]',
  'border-[#CFE9BA]': 'border-[#FFF59D]',
  'text-[#1F3D24]': 'text-[#4D3800]'
};

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  for (const [key, value] of Object.entries(colorMap)) {
    if (content.includes(key)) {
      content = content.split(key).join(value);
      changed = true;
    }
  }

  // specific to the old logo "https://i.imgur.com/aaGCuil.png" inside black bg
  // wait we'll do this manually for header/footer and hero
  
  if (changed) {
    fs.writeFileSync(file, content);
    console.log('Updated ' + file);
  }
});

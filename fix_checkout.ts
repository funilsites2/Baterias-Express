import fs from 'fs';

let content = fs.readFileSync('src/components/CheckoutSteps.tsx', 'utf8');

// Fix inputs
content = content.replace(/bg-black border border-gray-200/g, 'bg-gray-100 border-none');
content = content.replace(/bg-gray-100 border-none text-gray-500/g, 'bg-gray-200 text-black'); // for readonly input

// Fix buttons / accents
content = content.replace(/bg-black hover:bg-white text-black/g, 'bg-black hover:bg-gray-900 text-white');
content = content.replace(/bg-black text-black/g, 'bg-black text-white');
content = content.replace(/text-black bg-black/g, 'text-white bg-black');
content = content.replace(/w-10 h-10 bg-black rounded-full flex items-center justify-center text-black/g, 'w-10 h-10 bg-black rounded-full flex items-center justify-center text-white');
content = content.replace(/inline-flex p-3 bg-black rounded-full text-black/g, 'inline-flex p-3 bg-gray-100 rounded-full text-black');
content = content.replace(/bg-black\/40 border border-gray-200/g, 'bg-gray-100 border-none');

fs.writeFileSync('src/components/CheckoutSteps.tsx', content);

let adminContent = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');
adminContent = adminContent.replace(/bg-black text-black/g, 'bg-black text-white');
// The button check: 'bg-black text-black shadow-[0_0_15px_rgba(16,185,129,0.5)]'
adminContent = adminContent.replace(/bg-black text-black shadow/g, 'bg-black text-white shadow');
// Also check for tracking button
adminContent = adminContent.replace(/bg-black text-black/g, 'bg-black text-white');

fs.writeFileSync('src/components/AdminDashboard.tsx', adminContent);

console.log('Fixed checkout and admin contrasts');

import fs from 'fs';

let adminContent = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');
adminContent = adminContent.replace(/hover:bg-slate-700/g, 'hover:bg-gray-300');
fs.writeFileSync('src/components/AdminDashboard.tsx', adminContent);

let checkoutContent = fs.readFileSync('src/components/CheckoutSteps.tsx', 'utf8');
checkoutContent = checkoutContent.replace(/text-slate-600/g, 'text-gray-400');
fs.writeFileSync('src/components/CheckoutSteps.tsx', checkoutContent);

let footerContent = fs.readFileSync('src/components/Footer.tsx', 'utf8');
footerContent = footerContent.replace(/border-slate-800/g, 'border-gray-200');
footerContent = footerContent.replace(/text-slate-500/g, 'text-gray-500');
footerContent = footerContent.replace(/text-slate-600/g, 'text-gray-400');
fs.writeFileSync('src/components/Footer.tsx', footerContent);

console.log('Fixed final slates');

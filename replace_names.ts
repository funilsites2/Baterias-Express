import fs from 'fs';

let flowSteps = fs.readFileSync('src/components/FlowSteps.tsx', 'utf8');
flowSteps = flowSteps.replace('Sua bateria nova com o app da Zap', 'Bateria arriou? Chegamos rápido para resolver seu problema na hora');
flowSteps = flowSteps.replace('Ver preços', 'Pedir Bateria');
flowSteps = flowSteps.replace('Agendar', 'Pedir pelo WhatsApp'); // change agendar to something similar? The user requested "altere os botoes por algo de pedir bateria ao inves de Agendar"

// Other Zap references in FlowSteps:
flowSteps = flowSteps.replace('Explore o que você pode fazer com a Zap', 'Explore o que você pode fazer com o Baterias Express');
flowSteps = flowSteps.replace("Zap Baterias Aparecida", "Baterias Express Aparecida");
// "O motoboy mandou mensagem no zap e resolveu." (leave this, zap here means whatsapp)
flowSteps = flowSteps.replace('Baixe o app da Zap', 'Baixe o app Baterias Express');
flowSteps = flowSteps.replace('Torne-se um lojista parceiro Zap.', 'Torne-se um lojista parceiro Baterias Express.');
fs.writeFileSync('src/components/FlowSteps.tsx', flowSteps);

let footer = fs.readFileSync('src/components/Footer.tsx', 'utf8');
footer = footer.replace('Uber ZAP', 'Baterias Express');
footer = footer.replace('Ofertas da Zap', 'Ofertas do Baterias Express');
footer = footer.replace('Zap Baterias.', 'Baterias Express.');
fs.writeFileSync('src/components/Footer.tsx', footer);

let header = fs.readFileSync('src/components/Header.tsx', 'utf8');
header = header.replace('ZAP Baterias', 'Baterias Express');
fs.writeFileSync('src/components/Header.tsx', header);

let login = fs.readFileSync('src/components/Login.tsx', 'utf8');
login = login.replace('ZAP Baterias', 'Baterias Express');
fs.writeFileSync('src/components/Login.tsx', login);

let checkout = fs.readFileSync('src/components/CheckoutSteps.tsx', 'utf8');
checkout = checkout.replace('zapbaterias.com.br', 'bateriasexpress.com.br');
fs.writeFileSync('src/components/CheckoutSteps.tsx', checkout);

console.log('Replacements completed.');

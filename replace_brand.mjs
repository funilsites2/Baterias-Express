import fs from 'fs';

// Update data.ts
let dataTs = fs.readFileSync('src/data.ts', 'utf8');
dataTs = dataTs.replace(/'Planeta Baterias Ceilândia'/g, "'Volts Baterias Ceilândia'");
dataTs = dataTs.replace(/'Central das Baterias Taguatinga'/g, "'Baterias DF Taguatinga'");
dataTs = dataTs.replace(/'Águas Claras Auto Center'/g, "'Volts Baterias Águas Claras'");
dataTs = dataTs.replace(/'Mundial Motos Samambaia'/g, "'Baterias DF Moto Samambaia'");
dataTs = dataTs.replace(/'SOS Baterias DF Delivery'/g, "'Zap Baterias DF Delivery'");

dataTs = dataTs.replace(/'Goiânia Baterias Bueno'/g, "'Volts Baterias Bueno'");
dataTs = dataTs.replace(/'Doutor Bateria Setor Oeste'/g, "'Baterias DF Oeste'");
dataTs = dataTs.replace(/'Aparecida Auto Elétrica'/g, "'Zap Baterias Aparecida'");
dataTs = dataTs.replace(/'Moto Peças Goiânia Centro'/g, "'Volts Motos Goiânia'");
dataTs = dataTs.replace(/'Socorro de Bateria Goiânia 24h'/g, "'Baterias DF Plantão'");

dataTs = dataTs.replace(/'Moura Inteligente 60Ah'/g, "'Heliar Original 60Ah'");
dataTs = dataTs.replace(/'Técnico leva Moura 60Ah'/g, "'Técnico leva Heliar 60Ah'");

fs.writeFileSync('src/data.ts', dataTs);

// Update Header.tsx
let headerTsx = fs.readFileSync('src/components/Header.tsx', 'utf8');
headerTsx = headerTsx.replace(/ZAP/g, "ZAP BATERIAS");
headerTsx = headerTsx.replace(/DF & GOIÁS/g, "CENTRO OESTE");
fs.writeFileSync('src/components/Header.tsx', headerTsx);

// Update Footer.tsx
let footerTsx = fs.readFileSync('src/components/Footer.tsx', 'utf8');
footerTsx = footerTsx.replace(/ZapBaterias Tecnologia de Logística Emergencial Ltda/g, "Zap Baterias Centro Oeste");
footerTsx = footerTsx.replace(/Plataforma otimizada/g, "Patrocinadora Oficial: Heliar");
fs.writeFileSync('src/components/Footer.tsx', footerTsx);

// Update FlowSteps.tsx
let flowSteps = fs.readFileSync('src/components/FlowSteps.tsx', 'utf8');
flowSteps = flowSteps.replace(/Moura Premium/g, "Heliar Premium");
flowSteps = flowSteps.replace(/\(Moura\/Heliar\)/g, "(Heliar)");
flowSteps = flowSteps.replace(/Bateria Premium \(Moura\/Heliar\)/g, "Bateria Premium (Heliar)");
fs.writeFileSync('src/components/FlowSteps.tsx', flowSteps);

console.log("Branding updated");

import fs from 'fs';

let content = fs.readFileSync('src/components/FlowSteps.tsx', 'utf8');

// Add new icons
content = content.replace(
  "import { Zap, MessageCircle, MapPin, LocateFixed, ChevronRight, SlidersHorizontal, BatteryCharging, CheckCircle2 } from 'lucide-react';",
  "import { Zap, MessageCircle, MapPin, LocateFixed, ChevronRight, SlidersHorizontal, BatteryCharging, CheckCircle2, Star, ChevronDown } from 'lucide-react';"
);

const newHomeStep = `export function HomeStep({ onNext }: { onNext: () => void }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { q: "Qual o tempo médio de chegada?", a: "Nossos técnicos parceiros levam em média de 20 a 40 minutos, dependendo da sua localização exata e do trânsito na região do DF e GO." },
    { q: "A instalação é gratuita?", a: "Sim! Na compra de qualquer bateria, a instalação e o teste elétrico do alternador são gratuitos." },
    { q: "Posso pagar na hora da entrega?", a: "Com certeza. Você pode optar pelo pagamento no cartão de crédito/débito na maquininha do entregador, ou PIX no local. Também oferecemos a opção de pagamento seguro online pelo app." },
    { q: "O que é base de troca (Logística Reversa)?", a: "Os valores com desconto já consideram que você entregará a bateria velha ao técnico. Caso não tenha a bateria usada, será cobrada uma taxa ambiental adicional." }
  ];

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center mt-4">
        <div className="md:col-span-5 space-y-4 text-center md:text-left">
          <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider inline-block">
            Socorro Elétrico Autônomo
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Ficou sem bateria? <br className="hidden md:block" />
            <span className="text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.2)]">Resolvemos em minutos!</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
            O maior socorro de baterias do Distrito Federal e Goiás direto no seu celular. Escolha como prefere solicitar:
          </p>
          
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 flex items-center gap-3.5 max-w-sm mx-auto md:mx-0">
            <div className="flex -space-x-2">
              <span className="w-9 h-9 rounded-full bg-blue-600 border-2 border-slate-800 flex items-center justify-center text-xs font-black">DF</span>
              <span className="w-9 h-9 rounded-full bg-orange-600 border-2 border-slate-800 flex items-center justify-center text-xs font-black">GO</span>
            </div>
            <p className="text-xs text-slate-400 leading-tight">
              <strong className="text-white">Mais de 150 técnicos de plantão.</strong><br/>Prontos para te atender nas principais vias e setores.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <button
            onClick={onNext}
            className="w-full text-left bg-emerald-500 hover:bg-white text-black p-6 rounded-3xl transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99] flex items-start gap-4 shadow-[0_0_15px_rgba(16,185,129,0.35)] group"
          >
            <div className="bg-black text-emerald-400 p-4 rounded-3xl text-2xl flex items-center justify-center shrink-0">
              <Zap className="animate-pulse fill-emerald-500" size={28} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-lg md:text-xl uppercase tracking-tight">Pedir pelo App</span>
                <span className="bg-black text-emerald-400 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">Mais Rápido ⚡</span>
              </div>
              <p className="text-xs text-black font-semibold mt-1 leading-relaxed">
                Responda 3 perguntas em 20 segundos. O sistema aciona o motoboy mais próximo automaticamente sem ligações.
              </p>
            </div>
          </button>

          <a
            href="https://wa.me/5561999999999?text=Ol%C3%A1%2C%20estou%20sem%20bateria%20e%20preciso%20de%20ajuda%20urgente!"
            target="_blank"
            rel="noreferrer"
            className="w-full text-left bg-slate-900/50 hover:bg-slate-800 border border-slate-800 text-white p-6 rounded-3xl transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99] flex items-start gap-4 group"
          >
            <div className="bg-green-600/20 text-green-400 p-4 rounded-3xl flex items-center justify-center shrink-0">
              <MessageCircle size={28} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-lg text-white">Pedir pelo WhatsApp</span>
                <span className="text-slate-500 text-[10px] font-semibold">Humano 💬</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Fale com a nossa central no WhatsApp. O tempo médio de resposta é de 3 a 7 minutos devido à fila.
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* Parceiros Section */}
      <section className="space-y-8">
        <div className="text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Lojas Parceiras Integradas</h2>
            <p className="text-sm text-slate-400 mt-1">Conectadas ao nosso sistema de roteamento inteligente.</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
             <span className="text-sm font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">Rede Credenciada</span>
          </div>
        </div>
        
        {/* Horizontal scrollable carousel styling */}
        <div className="flex overflow-x-auto gap-4 pb-6 snap-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            { nome: 'Volts Baterias Ceilândia', regiao: 'Zona Oeste / Ceilândia', img: '📍' },
            { nome: 'Baterias DF Taguatinga', regiao: 'Taguatinga / Pistão', img: '📍' },
            { nome: 'Zap Baterias Aparecida', regiao: 'Aparecida de Goiânia', img: '📍' },
            { nome: 'Volts Baterias Águas Claras', regiao: 'Águas Claras e Vicente Pires', img: '📍' }
          ].map((store, i) => (
             <div key={i} className="min-w-[280px] w-[280px] sm:min-w-[320px] sm:w-[320px] bg-slate-900 border border-slate-800 p-6 rounded-3xl snap-center shrink-0 flex flex-col transition-transform hover:border-slate-700">
               <div className="flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-xl">{store.img}</div>
                    <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-md">
                      <CheckCircle2 size={12} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Verificada</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-white text-lg leading-tight">{store.nome}</h3>
                  <p className="text-xs text-slate-500 mt-2 font-medium">{store.regiao}</p>
               </div>
               <button onClick={onNext} className="mt-6 w-full bg-slate-800 hover:bg-emerald-500 hover:text-black text-emerald-400 border border-slate-700 hover:border-transparent font-bold py-3 rounded-2xl transition-all text-sm shadow-sm">
                 Encontrar Próximo
               </button>
             </div>
          ))}
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">O que dizem os clientes</h2>
          <p className="text-sm text-slate-400 mt-1">Mais de 12.000 resgates realizados com sucesso no Centro-Oeste.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { nome: 'Carlos Mendes', local: 'Taguatinga, DF', desc: 'Fiquei enguiçado no pistão sul e em menos de 20 minutos o rapaz da Volts chegou com minha Moura. Preço justo e muito rápido.', rating: 5 },
            { nome: 'Mariana Costa', local: 'Goiânia, GO', desc: 'O sistema do app é perfeito, não precisei ligar e esperar musiquinha. O motoboy mandou mensagem no zap e resolveu.', rating: 5 },
            { nome: 'Roberto Silva', local: 'Asa Norte, DF', desc: 'Fui surpreendido com a agilidade. Fizeram o teste no meu alternador de graça, super profissionais. Recomendo muito!', rating: 5 }
          ].map((dep, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col justify-between">
              <div>
                 <div className="flex text-emerald-500 mb-4">
                   {[...Array(dep.rating)].map((_, i) => <Star key={i} size={16} className="fill-emerald-500" />)}
                 </div>
                 <p className="text-sm text-slate-300 italic mb-6 leading-relaxed">"{dep.desc}"</p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800/50">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                  {dep.nome.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{dep.nome}</p>
                  <p className="text-[10px] text-slate-500">{dep.local}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="max-w-3xl mx-auto space-y-8 pb-10">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Perguntas Frequentes</h2>
          <p className="text-sm text-slate-400 mt-1">Tire suas dúvidas antes de solicitar.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all">
              <button 
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
              >
                <span className="font-bold text-white text-sm md:text-base">{faq.q}</span>
                <ChevronDown className={\`text-slate-500 transition-transform duration-200 \${openFaq === index ? 'rotate-180' : ''}\`} size={20} />
              </button>
              
              <div className={\`px-5 pb-5 text-sm text-slate-400 leading-relaxed transition-all \${openFaq === index ? 'block' : 'hidden'}\`}>
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}`;

const exportRegex = /export function HomeStep.*?^}/ms;
if(exportRegex.test(content)) {
  content = content.replace(exportRegex, newHomeStep);
  fs.writeFileSync('src/components/FlowSteps.tsx', content);
  console.log('Update applied');
} else {
  console.log('Regex fail');
}

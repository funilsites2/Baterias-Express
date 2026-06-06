import fs from 'fs';

let content = fs.readFileSync('src/components/CheckoutSteps.tsx', 'utf8');

const newSuccessStep = `export function SuccessStep({ orderData, onReset }: { orderData: OrderData, onReset: () => void }) {
  const [progressStep, setProgressStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setProgressStep(1), 3000); // Separando
    const t2 = setTimeout(() => setProgressStep(2), 7000); // A Caminho
    const t3 = setTimeout(() => setProgressStep(3), 15000); // Chegando
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const waMessage = encodeURIComponent(
    \`Olá! Acabei de finalizar o pagamento.\\n\\n\` +
    \`📋 *Pedido:* #ZP-84920\\n\` +
    \`👤 *Nome:* \${orderData.customerName}\\n📍 *Local:* \${orderData.location}\\n\` +
    \`🔋 *Bateria:* \${orderData.productSelected}\\n\\nMe enviem a previsão!\`
  );

  const steps = [
    { label: 'Pedido Recebido', icon: <Package size={16} /> },
    { label: 'Preparando Bateria', icon: <div className="text-xl">🔋</div> },
    { label: 'Técnico a Caminho', icon: <Bike size={16} /> },
    { label: 'Chegando no Local', icon: <MapPin size={16} /> }
  ];

  return (
    <section className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center space-y-2">
        <div className="relative w-16 h-16 mx-auto">
          <div className="absolute inset-0 bg-green-500/25 rounded-full animate-ping"></div>
          <div className="relative bg-green-500 text-black w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
            {steps[progressStep].icon}
          </div>
        </div>
        <h2 className="text-3xl font-black text-white">
          {progressStep === 0 && "Recebemos seu Pedido!"}
          {progressStep === 1 && "Preparando sua Bateria..."}
          {progressStep === 2 && "Técnico a Caminho!"}
          {progressStep === 3 && "Técnico Chegando!"}
        </h2>
        <p className="text-slate-400 text-xs max-w-sm mx-auto">Ordem #ZP-84920 registrada com sucesso no painel de parceiros.</p>
      </div>

      {/* Elegant Progress Bar E-commerce Style */}
      <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl relative overflow-hidden">
        <div className="flex justify-between relative z-10 hidden sm:flex">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-2 flex-1 relative z-10">
              <div className={\`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-500 \${progressStep >= i ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.5)] scale-110' : 'bg-slate-800 text-slate-500'}\`}>
                {s.icon}
              </div>
              <span className={\`text-[10px] uppercase font-bold tracking-wider text-center transition-colors duration-500 \${progressStep >= i ? 'text-emerald-400' : 'text-slate-600'}\`}>{s.label}</span>
            </div>
          ))}
          <div className="absolute top-5 left-[10%] right-[10%] h-1 bg-slate-800 -z-10 rounded-full"></div>
          <div 
            className="absolute top-5 left-[10%] h-1 bg-emerald-500 -z-10 transition-all duration-1000 ease-in-out rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" 
            style={{ width: \`\${(progressStep / (steps.length - 1)) * 80}%\` }}
          ></div>
        </div>
        
        <div className="sm:hidden space-y-6 relative ml-4">
           <div className="absolute top-2 bottom-2 left-[19px] w-1 bg-slate-800 -z-10 rounded-full"></div>
           <div 
             className="absolute top-2 left-[19px] w-1 bg-emerald-500 -z-10 transition-all duration-1000 ease-in-out rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" 
             style={{ height: \`\${(progressStep / (steps.length - 1)) * 100}%\` }}
           ></div>
           {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-4 relative z-10">
              <div className={\`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-lg transition-all duration-500 \${progressStep >= i ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-slate-900 border-2 border-slate-800 text-slate-500'}\`}>
                {s.icon}
              </div>
              <span className={\`text-xs uppercase font-bold tracking-wider transition-colors duration-500 \${progressStep >= i ? 'text-emerald-400' : 'text-slate-500'}\`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Map Tracker and Partner Info */}
        <div className="md:col-span-8 flex flex-col gap-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden relative h-64 md:h-80 shadow-inner">
             {/* Fake Map Background */}
             <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '24px 24px'}}></div>
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
             
             {/* Fake Road Line */}
             <div className="absolute bottom-10 top-10 left-1/4 right-1/4 border-l-4 border-b-4 border-slate-700/50 rounded-bl-3xl border-dashed"></div>

             {/* Partner Store */}
             <div className="absolute top-8 left-1/4 -translate-x-1/2 flex flex-col items-center">
                <div className="text-3xl mb-1 drop-shadow-lg">🏬</div>
                <div className="bg-slate-900 text-[10px] text-white px-2 py-0.5 rounded-md border border-slate-700 font-bold whitespace-nowrap">{orderData.partnerName}</div>
             </div>

             {/* Customer Location */}
             <div className="absolute bottom-8 right-1/4 translate-x-1/2 flex flex-col items-center">
                <div className="text-3xl mb-1 drop-shadow-lg">📍</div>
                <div className="bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 rounded-md border border-emerald-500/30 font-bold whitespace-nowrap">Você está aqui</div>
             </div>

             {/* Moving Bike Tracker */}
             {(progressStep >= 2) && (
               <div className="absolute transition-all duration-[8000ms] ease-linear"
                 style={{
                   top: progressStep === 3 ? 'calc(100% - 3.5rem)' : 'calc(50% - 1rem)',
                   left: progressStep === 3 ? 'calc(75% - 1.5rem)' : 'calc(25% - 1rem)',
                 }}
               >
                 <div className="relative">
                   <div className="absolute -inset-4 bg-emerald-500/30 blur-md rounded-full"></div>
                   <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-black shadow-lg relative z-10 border-2 border-white">
                      <Bike size={20} />
                   </div>
                 </div>
               </div>
             )}

             <div className="absolute bottom-4 left-4 right-4 bg-slate-900/80 backdrop-blur-md rounded-2xl p-3 border border-slate-800 flex items-center gap-3">
               <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-white shrink-0 font-bold">M</div>
               <div className="flex-1">
                 <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Técnico Designado</p>
                 <p className="text-sm font-bold text-white">Marcos Aurélio</p>
               </div>
               <div className="text-right shrink-0">
                 <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Placa</p>
                 <p className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded text-xs border border-emerald-500/20">JGO-5840</p>
               </div>
             </div>
          </div>
        </div>

        {/* Right Column: Order Details Summary */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-black/40 border border-slate-800 p-5 rounded-3xl space-y-4">
            <div>
              <h4 className="text-xs uppercase font-bold text-emerald-400 tracking-wider flex items-center gap-2 mb-2">
                <CheckCircle2 size={16} /> Recibo Confirmado
              </h4>
              <p className="text-[10px] text-slate-500">Apresente este resumo ao técnico.</p>
            </div>
            
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex justify-between border-b border-slate-800/50 pb-2">
                <span className="text-slate-500">Produto:</span>
                <strong className="text-white text-right max-w-[150px] leading-tight">{orderData.productSelected}</strong>
              </div>
              <div className="flex justify-between border-b border-slate-800/50 pb-2">
                <span className="text-slate-500">Financeiro:</span>
                <strong className="text-green-400">
                  {orderData.remainingDeliveryAmount > 0 ? \`Sinal Pago\` : 'PAGO INTEGRAL'}
                </strong>
              </div>
              {orderData.remainingDeliveryAmount > 0 && (
                <div className="flex justify-between border-slate-800/50 pb-1">
                  <span className="text-slate-500">Pagar no local:</span>
                  <strong className="text-emerald-400 text-lg font-black">R$ {orderData.remainingDeliveryAmount},00</strong>
                </div>
              )}
            </div>
          </div>

          <a href={\`https://wa.me/5561999999999?text=\${waMessage}\`} target="_blank" rel="noreferrer" className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-3xl font-bold text-sm transition-all flex items-center justify-center gap-2">
             <MessageCircle size={18} /> Ajuda via WhatsApp
          </a>

          <button onClick={onReset} className="w-full bg-slate-900/50 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-400 py-4 rounded-3xl font-medium text-xs transition block text-center mt-2">
            Voltar ao Início
          </button>
        </div>
      </div>
    </section>
  );
}`;

content = content.replace(/export function SuccessStep[\s\S]+^}$/gm, newSuccessStep);

fs.writeFileSync('src/components/CheckoutSteps.tsx', content);


import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, MessageCircle, MapPin, LocateFixed, ChevronRight, SlidersHorizontal, BatteryCharging, CheckCircle2, Star, ChevronDown, Smartphone, Phone, Search } from 'lucide-react';
import { AIAssistantSection } from './AIAssistantSection';
import { OrderData } from '../types';
import { dbPartners } from '../data';

export function HomeStep({ onNext }: { onNext: (loc: string, car: string) => void }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [locInput, setLocInput] = useState('');
  const [carInput, setCarInput] = useState('');
  
  const [showLocSuggestions, setShowLocSuggestions] = useState(false);
  const [showCarSuggestions, setShowCarSuggestions] = useState(false);
  const [showFixedPhone, setShowFixedPhone] = useState(false);

  const locSuggestions = [
    "Brasília - DF", "Taguatinga - DF", "Águas Claras - DF", "Ceilândia - DF",
    "Goiânia - GO", "Aparecida de Goiânia - GO", "Anápolis - GO"
  ];

  const carSuggestions = [
    { name: "Chevrolet Onix", icon: "https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png" },
    { name: "Hyundai HB20", icon: "https://freepngimg.com/save/webp/3964-hyundai-car-logo-png-brand-image" },
    { name: "Volkswagen Gol", icon: "https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png" },
    { name: "Fiat Uno", icon: "https://logospng.org/download/fiat/logo-fiat-256.png" },
    { name: "Fiat Palio", icon: "https://logospng.org/download/fiat/logo-fiat-256.png" },
    { name: "Toyota Corolla", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Toyota_Symbol.svg/1280px-Toyota_Symbol.svg.png" },
    { name: "Honda Civic", icon: "https://i.imgur.com/e0Qp27f.png" },
    { name: "Jeep Renegade", icon: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Jeep.svg" },
    { name: "Jeep Compass", icon: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Jeep.svg" }
  ];

  const faqs = [
    { q: "Qual o tempo médio de chegada?", a: "Nossos técnicos parceiros levam em média de 20 a 40 minutos, dependendo da sua localização exata e do trânsito na região do DF e GO." },
    { q: "A instalação é gratuita?", a: "Sim! Na compra de qualquer bateria, a instalação e o teste elétrico do alternador são gratuitos." },
    { q: "Posso pagar na hora da entrega?", a: "Com certeza. Você pode optar pelo pagamento no cartão de crédito/débito na maquininha do entregador, ou PIX no local. Também oferecemos a opção de pagamento seguro online pelo app." },
    { q: "O que é base de troca (Logística Reversa)?", a: "Os valores com desconto já consideram que você entregará a bateria velha ao técnico. Caso não tenha a bateria usada, será cobrada uma taxa ambiental adicional." }
  ];

  const containerRef = React.useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowLocSuggestions(false);
        setShowCarSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle mobile scroll for fixed phone button
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (documentHeight > 0 && (scrollY / documentHeight) > 0.15) {
        setShowFixedPhone(true);
      } else {
        setShowFixedPhone(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroImages = [
    "https://i.imgur.com/fTz2Epp.png"
  ];
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  useEffect(() => {
    // With only one image, we don't need the interval, but it's safe to keep it harmlessly.
    const timer = setInterval(() => {
      setCurrentHeroImage(0);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Mobile Fixed Phone Button */}
      {showFixedPhone && (
        <div className="md:hidden fixed bottom-4 left-4 right-4 z-50 animate-in fade-in slide-in-from-bottom-2 flex flex-col gap-2">
          <a href="tel:+5561999999999" className="bg-[#f2be17] hover:bg-yellow-500 text-black font-bold py-3.5 px-4 rounded-xl transition text-base text-center flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
            <Phone size={20} /> Ligar para Central
          </a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-black hover:bg-gray-800 text-white font-bold pt-[15px] pb-3.5 px-4 ml-0 mr-0 -mb-[70px] rounded-xl transition text-base text-center flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
            <Smartphone size={20} /> Pedir Bateria por aqui
          </button>
        </div>
      )}
      <div className="space-y-16 lg:space-y-24 pb-20">
        <div className="flex flex-col">
          {/* Hero Section - Full bleed Uber Style */}
      <div 
        className="w-full min-h-[500px] flex items-center relative overflow-hidden bg-black"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={currentHeroImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full bg-cover bg-right md:bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop')` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/20 z-0"></div>
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16 z-10 relative py-12">
          
          <div id="hero-form" className="bg-white p-6 md:p-8 rounded-xl shadow-2xl max-w-[480px] space-y-6">
            <div>
              <h1 className="text-[35px] md:text-[40px] leading-tight font-bold tracking-tight text-black mb-2">
                Bateria arriou em águas claras?
              </h1>
              <p className="text-base text-gray-600 mb-6 font-medium">
                Socorro automotivo imediato. Chegamos em minutos para resolver seu problema, de onde você estiver.
              </p>
            </div>
            
            <div className="space-y-3 relative" ref={containerRef}>
              <div className="absolute left-4 top-5 bottom-5 w-0.5 bg-black z-0"></div>
              
              <div className="relative">
                <div className="bg-gray-100 flex items-center p-3 rounded-lg relative z-10">
                  <div className="w-2 h-2 bg-black rounded-full mx-2 shrink-0"></div>
                  <input type="text" value={locInput} onChange={e => setLocInput(e.target.value)} onFocus={() => {setShowLocSuggestions(true); setShowCarSuggestions(false);}} placeholder="Onde você está?" className="bg-transparent border-none outline-none w-full text-black font-medium px-2 py-1 placeholder:text-gray-500 text-base" />
                </div>
                {showLocSuggestions && (
                  <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-100 shadow-xl rounded-xl z-50 max-h-48 overflow-y-auto">
                    {locSuggestions.filter(s => s.toLowerCase().includes(locInput.toLowerCase())).map((suggestion, idx) => (
                      <button key={idx} type="button" onClick={() => { setLocInput(suggestion); setShowLocSuggestions(false); }} className="w-full text-left px-4 py-3 hover:bg-gray-50 text-base font-medium text-black border-b border-gray-50 last:border-0 transition">
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="relative">
                <div className="bg-gray-100 flex items-center p-3 rounded-lg relative z-10">
                  <div className="w-2 h-2 bg-black mx-2 shrink-0"></div>
                  <input type="text" value={carInput} onChange={e => setCarInput(e.target.value)} onFocus={() => {setShowCarSuggestions(true); setShowLocSuggestions(false);}} placeholder="Qual bateria (carro)?" className="bg-transparent border-none outline-none w-full text-black font-medium px-2 py-1 placeholder:text-gray-500 text-base" />
                </div>
                {showCarSuggestions && (
                  <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-100 shadow-xl rounded-xl z-50 max-h-48 overflow-y-auto">
                    {carSuggestions.filter(s => s.name.toLowerCase().includes(carInput.toLowerCase())).map((suggestion, idx) => (
                      <button key={idx} type="button" onClick={() => { setCarInput(suggestion.name); setShowCarSuggestions(false); }} className="w-full text-left px-4 py-3 hover:bg-gray-50 text-base font-medium text-black border-b border-gray-50 last:border-0 transition flex items-center gap-3">
                        <img src={suggestion.icon} alt={suggestion.name} className="w-6 h-6 object-contain" />
                        {suggestion.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <button onClick={() => onNext(locInput, carInput)} className="bg-black hover:bg-gray-800 text-white font-medium py-4 px-6 rounded-xl transition text-lg w-full flex items-center justify-center gap-2">
                <Smartphone size={20} /> Pedir pelo App
              </button>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="https://wa.me/5561999999999" target="_blank" rel="noreferrer" className="bg-[#f2be17] hover:bg-yellow-500 text-black font-medium py-3 px-4 rounded-xl transition text-sm flex-1 text-center flex items-center justify-center gap-2 shadow-lg animate-[pulse_2s_ease-in-out_infinite]">
                  <MessageCircle size={18} /> Pedir pelo WhatsApp
                </a>
              </div>
            </div>
            
            <div className="pt-2 border-t border-gray-100">
               <a href="#" className="text-gray-600 hover:underline text-sm font-medium transition">
                 Faça login para ver seu histórico
               </a>
            </div>
          </div>

        </div>
      </div>

      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 space-y-8 !mt-16 lg:!mt-24 pb-8">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-black text-black tracking-tight">O que dizem os clientes</h2>
          <p className="text-sm text-gray-500 mt-1">Mais de 12.000 resgates realizados com sucesso no Centro-Oeste.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { nome: 'Carlos Mendes', local: 'Taguatinga, DF', desc: 'Fiquei enguiçado no pistão sul e em menos de 20 minutos o rapaz da Volts chegou com minha Moura. Preço justo e muito rápido.', rating: 5 },
            { nome: 'Mariana Costa', local: 'Goiânia, GO', desc: 'O sistema do app é perfeito, não precisei ligar e esperar musiquinha. O motoboy mandou mensagem no zap e resolveu.', rating: 5 },
            { nome: 'Roberto Silva', local: 'Asa Norte, DF', desc: 'Fui surpreendido com a agilidade. Fizeram o teste no meu alternador de graça, super profissionais. Recomendo muito!', rating: 5 }
          ].map((dep, i) => (
            <div key={i} className="bg-gray-100 border border-gray-200 p-6 rounded-3xl flex flex-col justify-between">
              <div>
                 <div className="flex gap-1 mb-4">
                   {[...Array(dep.rating)].map((_, i) => <Star key={i} size={16} className="text-[#f2be17] fill-[#f2be17]" />)}
                 </div>
                 <p className="text-sm text-gray-600 italic mb-6 leading-relaxed">"{dep.desc}"</p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
                  {dep.nome.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-bold text-black">{dep.nome}</p>
                  <p className="text-[10px] text-gray-500">{dep.local}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Hero Section - Baterias em Brasilia */}
      <div 
        className="w-full min-h-[400px] flex items-center relative overflow-hidden bg-black"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={currentHeroImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full bg-cover bg-right md:bg-center"
            style={{ backgroundImage: `url(${heroImages[currentHeroImage]})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16 z-10 relative py-20 text-center flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-6 drop-shadow-xl">
            Baterias Automotivas em Brasília
          </h2>
          <p className="text-lg md:text-2xl text-gray-200 font-medium max-w-4xl mx-auto drop-shadow-lg">
            Melhores preços de baterias para carro, moto e caminhão no DF. Atendimento especializado, entrega rápida e instalação grátis em toda Brasília, Plano Piloto, Águas Claras e Taguatinga.
          </p>
        </div>
        </div>
      </div>

      {/* Explore Section */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16">
        <h2 className="text-3xl font-bold text-black tracking-tight mb-8">Explore o que você pode fazer com o Baterias Express</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <button onClick={() => onNext('', '')} className="bg-gray-100 hover:bg-gray-200 transition text-left p-6 rounded-xl relative overflow-hidden group h-[200px] flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-black mb-2">Socorro</h3>
              <p className="text-sm text-gray-700">Técnicos a caminho em minutos, onde você estiver.</p>
            </div>
            <div className="self-start bg-white text-black text-xs font-bold px-4 py-2 rounded-full shadow-sm">
              Peça agora
            </div>
            <Zap className="absolute bottom-4 right-4 text-gray-300 group-hover:text-black transition-colors w-24 h-24 opacity-50" />
          </button>
          
          <div className="bg-gray-100 text-left p-6 rounded-xl relative overflow-hidden h-[200px] flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-black mb-2">Reserve</h3>
              <p className="text-sm text-gray-700">Agende sua troca com antecedência no conforto de casa.</p>
            </div>
            <div className="self-start bg-white text-black text-xs font-bold px-4 py-2 rounded-full shadow-sm">
              Informações
            </div>
            <LocateFixed className="absolute bottom-4 right-4 text-gray-300 w-24 h-24 opacity-50" />
          </div>

          <div className="bg-gray-100 text-left p-6 rounded-xl relative overflow-hidden h-[200px] flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-black mb-2">Empresas</h3>
              <p className="text-sm text-gray-700">Baterias para frota com as melhores condições.</p>
            </div>
            <div className="self-start bg-white text-black text-xs font-bold px-4 py-2 rounded-full shadow-sm">
              Informações
            </div>
            <CheckCircle2 className="absolute bottom-4 right-4 text-gray-300 w-24 h-24 opacity-50" />
          </div>
        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 !mt-4 lg:!mt-6">
        <div className="w-full rounded-2xl overflow-hidden">
          <img src="https://i.imgur.com/iLE9Jus.png" alt="As melhores marcas" className="w-full h-auto object-contain block" />
        </div>
      </section>

      {/* Parceiros Section */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 space-y-8 !mt-8 lg:!mt-12">
        <div className="text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-black tracking-tight">Lojas Parceiras Integradas</h2>
            <p className="text-sm text-gray-500 mt-1">Conectadas ao nosso sistema de roteamento inteligente.</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
             <span className="text-sm font-bold text-black bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">Rede Credenciada</span>
          </div>
        </div>
        
        {/* Horizontal scrollable carousel styling */}
        <div className="flex overflow-x-auto gap-4 pb-6 snap-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            { nome: 'Volts Baterias Ceilândia', regiao: 'Zona Oeste / Ceilândia', img: '📍' },
            { nome: 'Baterias DF Taguatinga', regiao: 'Taguatinga / Pistão', img: '📍' },
            { nome: 'Baterias Express Aparecida', regiao: 'Aparecida de Goiânia', img: '📍' },
            { nome: 'Volts Baterias Águas Claras', regiao: 'Águas Claras e Vicente Pires', img: '📍' }
          ].map((store, i) => (
             <div key={i} className="min-w-[280px] w-[280px] sm:min-w-[320px] sm:w-[320px] bg-gray-100 border border-gray-200 p-6 rounded-3xl snap-center shrink-0 flex flex-col transition-transform hover:border-gray-300">
               <div className="flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-white shadow-sm border border-gray-200 rounded-full flex items-center justify-center text-xl">{store.img}</div>
                    <div className="flex items-center gap-1.5 bg-yellow-100 text-yellow-700 px-2 py-1 rounded-md">
                      <CheckCircle2 size={12} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Verificada</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-black text-lg leading-tight">{store.nome}</h3>
                  <p className="text-xs text-gray-500 mt-2 font-medium">{store.regiao}</p>
               </div>
               <button onClick={() => onNext('', '')} className="mt-6 w-full bg-black hover:bg-gray-800 text-white font-bold py-3 rounded-2xl transition-all text-sm shadow-sm">
                 Encontrar Próximo
               </button>
             </div>
          ))}
        </div>
      </section>



      {/* FAQ Accordion Section */}
      <section className="max-w-3xl mx-auto space-y-8 pb-10">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-black text-black tracking-tight">Perguntas Frequentes</h2>
          <p className="text-sm text-gray-500 mt-1">Tire suas dúvidas antes de solicitar.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-gray-100 border border-gray-200 rounded-2xl overflow-hidden transition-all">
              <button 
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
              >
                <span className="font-bold text-black text-sm md:text-base">{faq.q}</span>
                <ChevronDown className={`text-gray-500 transition-transform duration-200 ${openFaq === index ? 'rotate-180' : ''}`} size={20} />
              </button>
              
              <div className={`px-5 pb-5 text-sm text-gray-500 leading-relaxed transition-all ${openFaq === index ? 'block' : 'hidden'}`}>
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Assistant Section */}
      <AIAssistantSection />

      {/* Download Section */}
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-16 space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black tracking-tight">É mais fácil pelo app</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 cursor-pointer group hover:bg-gray-50 transition">
              <div className="w-32 h-32 bg-gray-100 flex-shrink-0 flex items-center justify-center p-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR Code" className="w-full h-full opacity-50" />
              </div>
              <div className="flex-1 text-center sm:text-left h-full flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-black mb-2 group-hover:underline">Baixe o app Baterias Express</h3>
                <p className="text-sm text-gray-600 hidden sm:block">Aponte a câmera para baixar o app.</p>
              </div>
              <div className="hidden sm:flex items-center justify-center self-center">
                <ChevronRight size={24} className="text-gray-400 group-hover:text-black transition" />
              </div>
            </div>

            <div className="bg-white border border-gray-200 p-6 flex items-center gap-6 cursor-pointer group hover:bg-gray-50 transition">
              <div className="flex-1 text-left">
                <h3 className="text-2xl font-bold text-black mb-2 group-hover:underline">Baixe o app de parceiro</h3>
                <p className="text-sm text-gray-600">Torne-se um lojista parceiro Baterias Express.</p>
              </div>
              <div className="flex items-center justify-center self-center">
                <ChevronRight size={24} className="text-gray-400 group-hover:text-black transition" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}

export function LocationStep({ onNext, onBack }: { onNext: (loc: string) => void, onBack: () => void }) {
  const [locating, setLocating] = useState(false);
  const [located, setLocated] = useState(false);
  const [activeTab, setActiveTab] = useState<'DF' | 'GO'>('DF');
  const [searchTerm, setSearchTerm] = useState('');

  const regionsData = {
    DF: [
      "Plano Piloto (Asa Sul/Norte)",
      "Taguatinga",
      "Ceilândia",
      "Águas Claras",
      "Samambaia",
      "Guará",
      "Sobradinho",
      "Gama",
      "Sudoeste / Octogonal",
      "Vicente Pires"
    ],
    GO: [
      "Goiânia (Setor Bueno/Oeste)",
      "Goiânia (Centro)",
      "Goiânia (Jardim Goiás)",
      "Aparecida de Goiânia",
      "Anápolis",
      "Valparaíso de Goiás",
      "Senador Canedo"
    ]
  };

  const filteredRegions = regionsData[activeTab].filter(reg =>
    reg.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGPS = () => {
    setLocating(true);
    setTimeout(() => {
      setLocating(false);
      setLocated(true);
      setTimeout(() => onNext("Plano Piloto (Asa Sul/Norte) - DF"), 1000);
    }, 1500);
  };

  return (
    <section className="max-w-xl mx-auto w-full space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Progresso: Passo 1 de 2</span>
          <span className="text-black font-bold">Localização</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="bg-black h-full w-1/3 rounded-full transition-all duration-300"></div>
        </div>
      </div>

      <div className="text-center space-y-2">
        <div className="inline-flex p-3 bg-gray-100 rounded-full text-black">
          <MapPin size={28} />
        </div>
        <h2 className="text-2xl font-black text-black">Onde você e o carro estão?</h2>
        <p className="text-gray-500 text-xs">Precisamos mapear a região para conectar à loja parceira que chega mais rápido.</p>
      </div>

      <div className="space-y-4">
        <button
          onClick={handleGPS}
          disabled={locating || located}
          className={`w-full py-2.5 px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
            located 
              ? 'bg-[#f89c1d] text-black border border-[#f89c1d]' 
              : locating 
                ? 'bg-black/80 text-white opacity-80' 
                : 'bg-black hover:bg-zinc-900 border border-zinc-800 text-white active:scale-95'
          }`}
        >
          {located ? <CheckCircle2 size={16} /> : <LocateFixed size={16} className={locating ? 'animate-pulse' : ''} />}
          <span>{located ? '📍 Localizado: Asa Sul, DF' : locating ? 'Buscando satélites...' : 'Usar minha localização (GPS)'}</span>
        </button>

        <div className="bg-white border border-gray-100 rounded-[24px] p-5 shadow-xl space-y-5">
          <div className="flex items-center">
            <div className="flex-1 h-px bg-gray-100"></div>
            <span className="px-3 text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider">Ou escolha manualmente</span>
            <div className="flex-1 h-px bg-gray-100"></div>
          </div>

          {/* Tab switches */}
          <div className="flex bg-zinc-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setActiveTab('DF');
                setSearchTerm('');
              }}
              className={`flex-1 py-2 text-xs font-black rounded-lg transition duration-200 outline-none ${
                activeTab === 'DF' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-zinc-500 hover:text-black'
              }`}
            >
              Distrito Federal (DF)
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('GO');
                setSearchTerm('');
              }}
              className={`flex-1 py-2 text-xs font-black rounded-lg transition duration-200 outline-none ${
                activeTab === 'GO' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-zinc-500 hover:text-black'
              }`}
            >
              Goiás (GO)
            </button>
          </div>

          {/* Interactive Search Field */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-400">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Buscar sua quadra, setor ou cidade..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200/80 text-black py-2.5 pl-10 pr-4 rounded-xl focus:ring-2 focus:ring-[#f89c1d]/20 focus:border-[#f89c1d] focus:outline-none transition text-base font-medium placeholder-zinc-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[260px] overflow-y-auto pr-1">
            {filteredRegions.length > 0 ? (
              filteredRegions.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => onNext(`${region} - ${activeTab}`)}
                  className="group w-full bg-zinc-50/70 hover:bg-amber-50/30 hover:border-[#f89c1d]/40 transition duration-150 border border-zinc-100 rounded-xl p-3 flex items-center justify-between text-left cursor-pointer outline-none"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="bg-white border border-zinc-100 shadow-xs p-1.5 rounded-lg text-zinc-400 group-hover:text-[#f89c1d] group-hover:border-amber-100 transition-all">
                      <MapPin size={14} className="group-hover:fill-amber-50/50" />
                    </div>
                    <div>
                      <span className="font-extrabold text-xs text-black group-hover:text-amber-950 block leading-tight transition-colors">
                        {region}
                      </span>
                      <span className="text-[8px] text-zinc-400 font-bold block mt-0.5">
                        Em até 50 Minutos
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={12} className="text-zinc-300 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
                </button>
              ))
            ) : (
              <div className="col-span-full text-center py-8 text-zinc-400 text-xs font-semibold">
                Nenhuma região encontrada com "{searchTerm}".
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-2">
        <button onClick={onBack} className="w-full bg-gray-150 hover:bg-gray-200 border border-gray-200 text-gray-600 py-3 px-5 rounded-3xl font-medium text-sm transition">
          Voltar para o início
        </button>
      </div>
    </section>
  );
}

export function BatteryStep({ onNext, onBack }: { onNext: (amp: string, desc: string, car?: string) => void, onBack: () => void }) {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedBrand]);

  const carsList = [
    // Volkswagen
    { model: 'Polo', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Golf', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Gol', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Fox', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'T-Cross', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Nivus', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Saveiro', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Virtus', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Voyage', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Up!', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Amarok', brand: 'Volkswagen', amp: '70Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },
    { model: 'Jetta', brand: 'Volkswagen', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-volkswagen-icon-svg-download-png-202922.png' },

    // Chevrolet
    { model: 'Onix', brand: 'Chevrolet', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },
    { model: 'Tracker', brand: 'Chevrolet', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },
    { model: 'Prisma', brand: 'Chevrolet', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },
    { model: 'Cruze', brand: 'Chevrolet', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },
    { model: 'Spin', brand: 'Chevrolet', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },
    { model: 'S10', brand: 'Chevrolet', amp: '70Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },
    { model: 'Cobalt', brand: 'Chevrolet', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },
    { model: 'Celta', brand: 'Chevrolet', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },
    { model: 'Corsa', brand: 'Chevrolet', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },
    { model: 'Astra', brand: 'Chevrolet', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/04/Chevrolet-Logo-650x366.png' },

    // Fiat
    { model: 'Argo', brand: 'Fiat', amp: '60Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Mobi', brand: 'Fiat', amp: '45Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Pulse', brand: 'Fiat', amp: '60Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Uno', brand: 'Fiat', amp: '60Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Palio', brand: 'Fiat', amp: '60Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Strada', brand: 'Fiat', amp: '60Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Toro', brand: 'Fiat', amp: '70Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Cronos', brand: 'Fiat', amp: '60Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Fastback', brand: 'Fiat', amp: '60Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Siena', brand: 'Fiat', amp: '60Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },
    { model: 'Fiorino', brand: 'Fiat', amp: '60Ah', icon: 'https://logospng.org/download/fiat/logo-fiat-256.png' },

    // Toyota
    { model: 'Corolla', brand: 'Toyota', amp: '60Ah', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Toyota_Symbol.svg/1280px-Toyota_Symbol.svg.png' },
    { model: 'Hilux', brand: 'Toyota', amp: '70Ah', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Toyota_Symbol.svg/1280px-Toyota_Symbol.svg.png' },
    { model: 'Yaris', brand: 'Toyota', amp: '60Ah', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Toyota_Symbol.svg/1280px-Toyota_Symbol.svg.png' },
    { model: 'Etios', brand: 'Toyota', amp: '60Ah', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Toyota_Symbol.svg/1280px-Toyota_Symbol.svg.png' },
    { model: 'Corolla Cross', brand: 'Toyota', amp: '60Ah', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Toyota_Symbol.svg/1280px-Toyota_Symbol.svg.png' },
    { model: 'SW4', brand: 'Toyota', amp: '70Ah', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Toyota_Symbol.svg/1280px-Toyota_Symbol.svg.png' },

    // Hyundai
    { model: 'HB20', brand: 'Hyundai', amp: '60Ah', icon: 'https://freepngimg.com/save/webp/3964-hyundai-car-logo-png-brand-image' },
    { model: 'Creta', brand: 'Hyundai', amp: '60Ah', icon: 'https://freepngimg.com/save/webp/3964-hyundai-car-logo-png-brand-image' },
    { model: 'HB20S', brand: 'Hyundai', amp: '60Ah', icon: 'https://freepngimg.com/save/webp/3964-hyundai-car-logo-png-brand-image' },
    { model: 'Tucson', brand: 'Hyundai', amp: '60Ah', icon: 'https://freepngimg.com/save/webp/3964-hyundai-car-logo-png-brand-image' },
    { model: 'i30', brand: 'Hyundai', amp: '60Ah', icon: 'https://freepngimg.com/save/webp/3964-hyundai-car-logo-png-brand-image' },
    { model: 'Santa Fe', brand: 'Hyundai', amp: '70Ah', icon: 'https://freepngimg.com/save/webp/3964-hyundai-car-logo-png-brand-image' },

    // Honda
    { model: 'Civic', brand: 'Honda', amp: '60Ah', icon: 'https://i.imgur.com/e0Qp27f.png' },
    { model: 'HR-V', brand: 'Honda', amp: '60Ah', icon: 'https://i.imgur.com/e0Qp27f.png' },
    { model: 'Fit', brand: 'Honda', amp: '60Ah', icon: 'https://i.imgur.com/e0Qp27f.png' },
    { model: 'City', brand: 'Honda', amp: '60Ah', icon: 'https://i.imgur.com/e0Qp27f.png' },
    { model: 'WR-V', brand: 'Honda', amp: '60Ah', icon: 'https://i.imgur.com/e0Qp27f.png' },

    // Jeep
    { model: 'Compass', brand: 'Jeep', amp: '70Ah', icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Jeep.svg' },
    { model: 'Renegade', brand: 'Jeep', amp: '60Ah', icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Jeep.svg' },
    { model: 'Commander', brand: 'Jeep', amp: '70Ah', icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Jeep.svg' },

    // Ford
    { model: 'Ka', brand: 'Ford', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-ford-icon-svg-download-png-202767.png?f=webp&w=128' },
    { model: 'EcoSport', brand: 'Ford', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-ford-icon-svg-download-png-202767.png?f=webp&w=128' },
    { model: 'Fiesta', brand: 'Ford', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-ford-icon-svg-download-png-202767.png?f=webp&w=128' },
    { model: 'Focus', brand: 'Ford', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-ford-icon-svg-download-png-202767.png?f=webp&w=128' },
    { model: 'Ranger', brand: 'Ford', amp: '70Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-ford-icon-svg-download-png-202767.png?f=webp&w=128' },
    { model: 'Fusion', brand: 'Ford', amp: '60Ah', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-ford-icon-svg-download-png-202767.png?f=webp&w=128' },

    // Renault
    { model: 'Kwid', brand: 'Renault', amp: '45Ah', icon: 'https://pngimg.com/uploads/renault/renault_PNG45.png' },
    { model: 'Sandero', brand: 'Renault', amp: '60Ah', icon: 'https://pngimg.com/uploads/renault/renault_PNG45.png' },
    { model: 'Logan', brand: 'Renault', amp: '60Ah', icon: 'https://pngimg.com/uploads/renault/renault_PNG45.png' },
    { model: 'Duster', brand: 'Renault', amp: '60Ah', icon: 'https://pngimg.com/uploads/renault/renault_PNG45.png' },
    { model: 'Captur', brand: 'Renault', amp: '60Ah', icon: 'https://pngimg.com/uploads/renault/renault_PNG45.png' },
    { model: 'Oroch', brand: 'Renault', amp: '60Ah', icon: 'https://pngimg.com/uploads/renault/renault_PNG45.png' },
    { model: 'Clio', brand: 'Renault', amp: '60Ah', icon: 'https://pngimg.com/uploads/renault/renault_PNG45.png' },

    // Nissan
    { model: 'Kicks', brand: 'Nissan', amp: '60Ah', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrfWfenrbxYGSZSMrH_gcGSzVtklWaOIlFeA&s' },
    { model: 'Frontier', brand: 'Nissan', amp: '70Ah', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrfWfenrbxYGSZSMrH_gcGSzVtklWaOIlFeA&s' },
    { model: 'March', brand: 'Nissan', amp: '60Ah', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrfWfenrbxYGSZSMrH_gcGSzVtklWaOIlFeA&s' },
    { model: 'Versa', brand: 'Nissan', amp: '60Ah', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrfWfenrbxYGSZSMrH_gcGSzVtklWaOIlFeA&s' },
    { model: 'Sentra', brand: 'Nissan', amp: '60Ah', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrfWfenrbxYGSZSMrH_gcGSzVtklWaOIlFeA&s' },

    // Peugeot
    { model: '208', brand: 'Peugeot', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/10/Peugeot-Logo.png' },
    { model: '2008', brand: 'Peugeot', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/10/Peugeot-Logo.png' },
    { model: '308', brand: 'Peugeot', amp: '60Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/10/Peugeot-Logo.png' },
    { model: '3008', brand: 'Peugeot', amp: '70Ah', icon: 'https://logosmarcas.net/wp-content/uploads/2021/10/Peugeot-Logo.png' },

    // Citroen
    { model: 'C3', brand: 'Citroen', amp: '60Ah', icon: 'https://logos-world.net/wp-content/uploads/2021/08/Citroen-Emblem.png' },
    { model: 'C4 Cactus', brand: 'Citroen', amp: '60Ah', icon: 'https://logos-world.net/wp-content/uploads/2021/08/Citroen-Emblem.png' },
    { model: 'C4 Lounge', brand: 'Citroen', amp: '60Ah', icon: 'https://logos-world.net/wp-content/uploads/2021/08/Citroen-Emblem.png' },
    { model: 'Aircross', brand: 'Citroen', amp: '60Ah', icon: 'https://logos-world.net/wp-content/uploads/2021/08/Citroen-Emblem.png' },

    // Mitsubishi
    { model: 'Lancer', brand: 'Mitsubishi', amp: '60Ah', icon: 'https://i.imgur.com/zJZwAFG.png' },
    { model: 'ASX', brand: 'Mitsubishi', amp: '60Ah', icon: 'https://i.imgur.com/zJZwAFG.png' },
    { model: 'Outlander', brand: 'Mitsubishi', amp: '70Ah', icon: 'https://i.imgur.com/zJZwAFG.png' },
    { model: 'L200 Triton', brand: 'Mitsubishi', amp: '70Ah', icon: 'https://i.imgur.com/zJZwAFG.png' },

    // Chery
    { model: 'Tiggo 5x', brand: 'Chery', amp: '60Ah', icon: 'https://www.nicepng.com/png/full/71-719183_cherry-cars-logo-vector-chery.png' },
    { model: 'Tiggo 3x', brand: 'Chery', amp: '60Ah', icon: 'https://www.nicepng.com/png/full/71-719183_cherry-cars-logo-vector-chery.png' },
    { model: 'Tiggo 7', brand: 'Chery', amp: '60Ah', icon: 'https://www.nicepng.com/png/full/71-719183_cherry-cars-logo-vector-chery.png' },
    { model: 'Tiggo 8', brand: 'Chery', amp: '70Ah', icon: 'https://www.nicepng.com/png/full/71-719183_cherry-cars-logo-vector-chery.png' },
    { model: 'QQ', brand: 'Chery', amp: '45Ah', icon: 'https://www.nicepng.com/png/full/71-719183_cherry-cars-logo-vector-chery.png' }
  ];

  const uniqueBrands = Array.from(new Set(carsList.map(c => c.brand))).map(brand => {
    return { brand, icon: carsList.find(c => c.brand === brand)!.icon };
  });

  const modelsToShow = selectedBrand ? carsList.filter(c => c.brand === selectedBrand) : [];

  return (
    <section className="max-w-3xl mx-auto w-full space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Progresso: Passo 2 de 2</span>
          <span className="text-black font-bold">Tipo de Veículo</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="bg-black h-full w-2/3 rounded-full transition-all duration-300"></div>
        </div>
      </div>

      <div className="text-center space-y-2">
        <div className="inline-flex p-3 bg-gray-100 rounded-full text-black">
          <img src="https://img.icons8.com/ios-filled/50/000000/car.png" alt="Car" className="w-7 h-7 opacity-80" />
        </div>
        <h2 className="text-2xl font-black text-black">{selectedBrand ? `Modelos da ${selectedBrand}` : "Qual é a marca do seu carro?"}</h2>
        <p className="text-gray-500 text-xs">
          {selectedBrand ? "Selecione o modelo exato para a amperagem certa." : "Isso nos ajuda a encontrar a bateria com a amperagem certa para você."}
        </p>
      </div>

      {!selectedBrand ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {uniqueBrands.map((item) => (
            <button
              key={item.brand}
              onClick={() => setSelectedBrand(item.brand)}
              className="w-full bg-white border border-gray-200 p-4 rounded-3xl transition flex flex-col items-center justify-center gap-3 hover:border-black hover:shadow-md active:scale-95"
            >
              <div className="h-14 flex items-center justify-center w-full px-2">
                <img src={item.icon} alt={item.brand} className={`object-contain transition-all ${
                  ['Ford', 'Chevrolet', 'Renault'].includes(item.brand) ? 'h-12' :
                  ['Chery', 'Jeep'].includes(item.brand) ? 'h-6' :
                  'h-10'
                }`} />
              </div>
              <p className="font-bold text-black text-sm uppercase tracking-wider">{item.brand}</p>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {modelsToShow.map((item) => (
            <button
              key={item.model}
              onClick={() => onNext(item.amp, `${item.model} (${item.amp})`, `${item.brand} ${item.model}`)}
              className="w-full bg-white border border-gray-200 p-4 rounded-3xl transition flex flex-col items-center justify-center gap-3 hover:border-black hover:shadow-md active:scale-95"
            >
              <p className="font-bold text-black text-lg">{item.model}</p>
              <p className="text-xs text-gray-500 font-medium">Bateria {item.amp}</p>
            </button>
          ))}
        </div>
      )}

      <div className="text-center pt-2">
        <button onClick={() => onNext('NaoSei', 'Técnico descobre no local', 'Não Identificado (Técnico descobre no local)')} className="text-xs text-gray-500 underline hover:text-black transition-colors">
          Não sei o modelo, quero que o técnico descubra no local
        </button>
      </div>

      <div className="pt-2">
        <button onClick={() => selectedBrand ? setSelectedBrand(null) : onBack()} className="w-full bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-600 py-3.5 rounded-3xl font-medium text-sm transition">
          {selectedBrand ? "Voltar para Marcas" : "Voltar Passo anterior"}
        </button>
      </div>
    </section>
  );
}

export function PriorityStep({ onNext, onBack }: { onNext: (priority: string) => void, onBack: () => void }) {
  return (
    <section className="max-w-4xl mx-auto w-full space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Progresso: Passo 3 de 3</span>
          <span className="text-black font-bold">Suas Preferências</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="bg-black h-full w-full rounded-full transition-all duration-300"></div>
        </div>
      </div>

      <div className="text-center space-y-2">
        <div className="inline-flex p-3 bg-gray-100 rounded-full text-black">
          <SlidersHorizontal size={28} />
        </div>
        <h2 className="text-2xl font-black text-black">O que você mais precisa agora?</h2>
        <p className="text-gray-500 text-xs">A busca pela loja parceira levará essa escolha em consideração.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { key: 'Velocidade', icon: '⏱️', title: 'Mais rápido possível', desc: 'Busca técnicos a menos de 10km para saída imediata.' },
          { key: 'Preco', icon: '🏷️', title: 'Melhor Preço', desc: 'Busca produtos em promoção e marcas econômicas.' },
          { key: 'Premium', icon: '⭐', title: 'Bateria Premium', desc: 'Foca em marcas líderes originais (Heliar).' },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => onNext(item.key)}
            className="w-full bg-gray-100 hover:bg-gray-200 border border-gray-200 p-5 rounded-3xl text-left flex flex-col justify-between gap-4 transition hover:border-black active:scale-95"
          >
            <span className="text-3xl">{item.icon}</span>
            <div>
              <p className="font-extrabold text-black text-base leading-tight">{item.title}</p>
              <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="pt-2">
        <button onClick={onBack} className="w-full bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-600 py-3.5 rounded-3xl font-medium text-sm transition">
          Voltar para o Passo 1
        </button>
      </div>
    </section>
  );
}

export function LoadingStep({ orderData, onComplete }: { orderData: OrderData, onComplete: (updates: Partial<OrderData>) => void }) {
  const [stepMsg, setStepMsg] = useState(0);

  useEffect(() => {
    const s1 = setTimeout(() => setStepMsg(1), 800);
    const s2 = setTimeout(() => setStepMsg(2), 1600);
    const s3 = setTimeout(() => {
      // Calculation Logic
      const isGolas = orderData.location.includes('- GO');
      const stateKey = isGolas ? 'GO' : 'DF';
      const ampKey = orderData.batteryAmperage || '60Ah';

      const selectedSet = dbPartners[stateKey][ampKey];
      let finalProd = selectedSet.prodName;
      let finalPriceOld = selectedSet.priceOld;
      let finalPrice = selectedSet.price;

      if (orderData.priority === 'Preco') {
        finalProd = 'Bateria Heliar Eco';
        finalPriceOld = Math.round(selectedSet.priceOld * 0.85);
        finalPrice = Math.round(selectedSet.price * 0.85);
      } else if (orderData.priority === 'Premium') {
        finalProd = 'Bateria Heliar Premium';
        finalPriceOld = Math.round(selectedSet.priceOld * 1.1);
        finalPrice = Math.round(selectedSet.price * 1.1);
      }

      onComplete({
        partnerName: selectedSet.store,
        partnerETA: selectedSet.baseTime,
        productSelected: finalProd,
        priceOriginal: finalPriceOld,
        priceDiscount: finalPrice,
      });
    }, 2800);

    return () => { clearTimeout(s1); clearTimeout(s2); clearTimeout(s3); };
  }, []);

  return (
    <section className="text-center py-16 space-y-6 max-w-md mx-auto">
      <div className="relative w-24 h-24 mx-auto">
        <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-black text-2xl">
          <Zap className="animate-pulse fill-black" />
        </div>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-black tracking-tight">Buscando parceiros...</h2>
        <p className="text-gray-500 text-xs">Encontrando a melhor rota e menor preço.</p>
      </div>
      <div className="bg-gray-100 border border-gray-200 p-4 rounded-3xl text-left space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Mapeando canais logísticos...</span>
          <span className={stepMsg >= 0 ? "text-yellow-400 font-bold" : ""}>{stepMsg >= 0 ? "Feito" : "Aguarde"}</span>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Otimizando parceiro ideal...</span>
          <span className={stepMsg >= 1 ? "text-yellow-400 font-bold" : ""}>{stepMsg >= 1 ? "Feito" : "Aguarde"}</span>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Confirmando motoboy...</span>
          <span className={stepMsg >= 2 ? "text-black animate-pulse font-bold" : ""}>{stepMsg >= 2 ? "Buscando" : "Aguarde"}</span>
        </div>
      </div>
    </section>
  );
}

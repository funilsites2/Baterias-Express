import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Bot, CheckCircle2, Video, Phone, User } from 'lucide-react';
import heliarBattery from '../assets/images/heliar_battery_1780534978482.png';

const TypingIndicator = ({ isClient = false }: { isClient?: boolean; key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95, y: 10 }}
    className={`${isClient ? 'bg-white self-start origin-top-left' : 'bg-[#FFF9C4] self-end origin-bottom-right'} text-black p-3 px-4 rounded-2xl ${isClient ? 'rounded-tl-sm' : 'rounded-tr-sm'} shadow-sm max-w-[85%] relative z-10 mt-2 cursor-pointer`}
  >
    {!isClient && (
      <div className="flex items-center gap-1 mb-1">
        <Bot size={12} className="text-yellow-600" />
        <span className="text-[10px] uppercase font-bold text-yellow-700 tracking-wider">SUA IA DIGITANDO...</span>
      </div>
    )}
    <div className="flex gap-1.5 items-center mt-2 mb-1 px-1">
      <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className={`w-1.5 h-1.5 ${isClient ? 'bg-gray-400' : 'bg-yellow-600'} rounded-full`} />
      <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className={`w-1.5 h-1.5 ${isClient ? 'bg-gray-400' : 'bg-yellow-600'} rounded-full`} />
      <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className={`w-1.5 h-1.5 ${isClient ? 'bg-gray-400' : 'bg-yellow-600'} rounded-full`} />
    </div>
  </motion.div>
);

export function AIAssistantSection() {
  const [step, setStep] = useState(0);
  const chatEndRef = React.useRef<HTMLDivElement>(null);
  const chatContainerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (step === 0) timeout = setTimeout(() => setStep(1), 1500);
    else if (step === 1) timeout = setTimeout(() => setStep(2), 2500);
    else if (step === 2) timeout = setTimeout(() => setStep(3), 1500);
    else if (step === 3) timeout = setTimeout(() => setStep(4), 2500);
    else if (step === 4) timeout = setTimeout(() => setStep(5), 1800);
    else if (step === 5) timeout = setTimeout(() => setStep(6), 2500);
    else if (step === 6) timeout = setTimeout(() => setStep(7), 1800);
    else if (step === 7) timeout = setTimeout(() => setStep(8), 2800);
    else if (step === 8) timeout = setTimeout(() => setStep(9), 1500);
    else if (step === 9) timeout = setTimeout(() => setStep(10), 3000);
    else if (step === 10) timeout = setTimeout(() => setStep(11), 1800);
    else if (step === 11) timeout = setTimeout(() => setStep(12), 2500);
    else if (step === 12) timeout = setTimeout(() => setStep(13), 1500);
    else if (step === 13) timeout = setTimeout(() => setStep(14), 2500);
    else if (step === 14) timeout = setTimeout(() => setStep(15), 1800);
    else if (step === 15) timeout = setTimeout(() => setStep(16), 2500);
    else if (step === 16) timeout = setTimeout(() => setStep(17), 1500);
    else if (step === 17) timeout = setTimeout(() => setStep(18), 5000);
    else if (step === 18) timeout = setTimeout(() => setStep(0), 100);
    return () => clearTimeout(timeout);
  }, [step]);

  useEffect(() => {
    if (chatEndRef.current && chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [step]);
  return (
    <section className="w-full bg-[#1A1A1A] relative overflow-hidden py-24 border-y border-yellow-900/30">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff0f_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0f_1px,transparent_1px)] bg-[size:40px_40px] opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-yellow-900/30 border border-yellow-800/50 rounded-full px-4 py-1.5">
            <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></div>
            <span className="text-yellow-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              DELIVERY RÁPIDO 24H EM TODO O DF E GO!
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-[60px] font-black text-white leading-[1.05] tracking-tighter">
            O Maior Delivery de <br className="hidden lg:block"/>
            <span className="text-yellow-500 italic">Baterias</span> da Região <br className="hidden lg:block"/>
            <span className="text-yellow-500 italic">Centro Oeste</span>.
          </h2>

          <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-lg mt-4">
            <strong className="text-white">Entrega em 30 minutos.</strong> Nós enviamos um profissional qualificado até você e fazemos a troca da sua bateria em poucos minutos utilizando o nosso aplicativo, de forma rápida e segura.
          </p>

          <div className="hidden">
            <button className="bg-white hover:bg-gray-100 text-[#0d944d] font-bold px-8 py-4 rounded-full transition-all flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)] text-[14px] leading-[20px]">
              ACESSAR O APLICATIVO
            </button>
            <button className="bg-[#0fbb6b] text-white hover:bg-[#0d944d] font-bold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 text-[14px]">
              <MessageCircle size={20} />
              PEDIR PELO WHATSAPP
            </button>
          </div>

          {/* Logos */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 md:gap-8 pt-8 opacity-60">
            <span className="text-2xl md:text-3xl font-black text-white italic tracking-tighter">MOURA</span>
            <span className="text-xl md:text-2xl font-bold text-white tracking-widest uppercase">Heliar</span>
            <span className="text-2xl md:text-3xl font-serif font-bold text-white">Zetta</span>
          </div>
        </div>

        {/* Right side - Phone Mockup */}
        <div className="relative mx-auto w-full max-w-[340px] lg:max-w-none lg:w-[420px] lg:ml-auto">
          {/* Phone Frame */}
          <div className="bg-[#1C1C1E] border-[8px] border-[#2C2C2E] rounded-[3rem] h-[680px] relative shadow-2xl flex flex-col overflow-hidden">
            {/* Notch */}
            <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
              <div className="w-1/3 h-full bg-[#2C2C2E] rounded-b-xl"></div>
            </div>

            {/* App Header */}
            <div className="bg-white px-6 pt-10 pb-4 flex items-center justify-between border-b border-gray-100 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                  <User size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-black leading-tight text-sm">Novo lead</h3>
                  <p className="text-[10px] text-gray-500">toque para dados...</p>
                </div>
              </div>
              <div className="flex gap-4 text-gray-400">
                <Video size={20} />
                <Phone size={20} />
              </div>
            </div>

            {/* Chat Area */}
            <div ref={chatContainerRef} className="flex-1 bg-[#F4F4F6] p-4 flex flex-col gap-4 relative overflow-y-auto no-scrollbar pb-8 scroll-smooth" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {/* Fake WhatsApp Background Pattern */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '12px 12px' }}></div>

              <AnimatePresence>
                {/* Client Typing 1 */}
                {step === 0 && <TypingIndicator key="typing-1" isClient />}

                {/* Message 1 */}
                {step >= 1 && (
                  <motion.div 
                    key="msg-1"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-white text-black p-3 px-4 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] self-start z-10 relative cursor-pointer origin-top-left"
                  >
                    <p className="text-[14px]">Preciso de uma bateria urgente! Meu carro não liga.</p>
                    <div className="flex justify-end gap-1 mt-1 -mb-1">
                      <CheckCircle2 size={12} className="text-yellow-500" />
                    </div>
                  </motion.div>
                )}

                {/* AI Typing 1 */}
                {step === 2 && <TypingIndicator key="typing-2" />}

                {/* Message AI 1 */}
                {step >= 3 && (
                  <motion.div 
                    key="msg-ai-1"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-[#FFF9C4] text-black p-3 px-4 rounded-2xl rounded-tr-sm shadow-sm max-w-[85%] self-end relative z-10 mt-2 cursor-pointer origin-top-right"
                  >
                    <div className="flex items-center gap-1 mb-1">
                      <Bot size={12} className="text-yellow-600" />
                      <span className="text-[10px] uppercase font-bold text-yellow-700 tracking-wider">Atendente Baterias Express</span>
                    </div>
                    <p className="text-[14px]">Sem desespero! 😌<br/>Qual o modelo do carro?</p>
                    <div className="flex justify-end gap-1 mt-1 -mb-1">
                      <CheckCircle2 size={12} className="text-yellow-500" />
                    </div>
                  </motion.div>
                )}

                {/* Client Typing 2 */}
                {step === 4 && <TypingIndicator key="typing-3" isClient />}

                {/* Message 2 */}
                {step >= 5 && (
                  <motion.div 
                    key="msg-2"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-white text-black p-3 px-4 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] self-start relative z-10 mt-2 cursor-pointer origin-top-left"
                  >
                    <p className="text-[14px]">É um Civic 2018. Ótimo valor, podem vir já?</p>
                    <div className="flex justify-end gap-1 mt-1 -mb-1">
                      <CheckCircle2 size={12} className="text-yellow-500" />
                    </div>
                  </motion.div>
                )}

                {/* AI Typing 2 */}
                {step === 6 && <TypingIndicator key="typing-4" />}

                {/* Message AI 2 - Big Card */}
                {step >= 7 && (
                  <motion.div 
                    key="msg-ai-2"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-[#FFF9C4] text-black p-3 px-4 rounded-2xl rounded-tr-sm shadow-sm max-w-[95%] self-end relative z-10 mt-2 cursor-pointer origin-top-right"
                  >
                    <div className="flex items-center gap-1 mb-2">
                      <Bot size={12} className="text-yellow-600" />
                      <span className="text-[10px] uppercase font-bold text-yellow-700 tracking-wider">Atendente Baterias Express</span>
                    </div>
                    <p className="text-[14px] mb-3">Temos essa oferta a pronta entrega:</p>
                    
                    <div className="bg-white p-2.5 rounded-xl mb-3 flex gap-3 items-center border border-[#FFF59D] shadow-sm">
                      <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center p-1 border border-gray-100">
                        {/* Placeholder image for battery */}
                        <img src="https://comandobaterias.com.br/wp-content/uploads/2020/09/HNP60DD.png" alt="Heliar" className="w-full h-full object-contain mix-blend-multiply" />
                      </div>
                      <div>
                        <h4 className="font-black text-[15px] leading-tight text-black mb-0.5">Heliar 60Ah</h4>
                        <p className="text-[10px] text-yellow-600 font-black tracking-widest uppercase">+ INSTALAÇÃO GRÁTIS</p>
                      </div>
                    </div>

                    <p className="text-[14px] font-medium leading-tight">O motoboy já chega aí em 30 min! 🛵💨</p>
                    <div className="flex justify-end gap-1 mt-1 -mb-1">
                      <CheckCircle2 size={12} className="text-yellow-500" />
                    </div>
                  </motion.div>
                )}

                {/* AI Typing 3 - Pix Send */}
                {step === 8 && <TypingIndicator key="typing-5" />}

                {/* Message AI 3 - Pix Key */}
                {step >= 9 && (
                  <motion.div 
                    key="msg-ai-3-pix"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-[#FFF9C4] text-black p-3 px-4 rounded-2xl rounded-tr-sm shadow-sm max-w-[85%] self-end relative z-10 mt-2 cursor-pointer origin-top-right"
                  >
                    <div className="flex items-center gap-1 mb-1">
                      <Bot size={12} className="text-yellow-600" />
                      <span className="text-[10px] uppercase font-bold text-yellow-700 tracking-wider">Atendente Baterias Express</span>
                    </div>
                    <p className="text-[14px]">Pedido fechado! Valor: R$ 429,90.<br/>A chave Pix CNPJ é: <strong>41.123.456/0001-00</strong><br/>Pode me enviar o comprovante aqui mesmo.</p>
                    <div className="flex justify-end gap-1 mt-1 -mb-1">
                      <CheckCircle2 size={12} className="text-yellow-500" />
                    </div>
                  </motion.div>
                )}

                {/* Client Typing 3 */}
                {step === 10 && <TypingIndicator key="typing-6" isClient />}

                {/* Message 3 - Client Comprovante */}
                {step >= 11 && (
                  <motion.div 
                    key="msg-3"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-white text-black p-3 px-4 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] self-start relative z-10 mt-2 cursor-pointer origin-top-left"
                  >
                    <p className="text-[14px]">Perfeito. Pode mandar. Pix já enviado, segue comprovante 📄👇</p>
                    <div className="mt-2 w-full h-[60px] bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden">
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest text-center px-4">💸 Comprovante-Pix.pdf</span>
                    </div>
                    <div className="flex justify-end gap-1 mt-1 -mb-1">
                      <CheckCircle2 size={12} className="text-yellow-500" />
                    </div>
                  </motion.div>
                )}

                {/* AI Typing 4 */}
                {step === 12 && <TypingIndicator key="typing-7" />}

                {/* Message AI 4 - Order Ready */}
                {step >= 13 && (
                  <motion.div 
                    key="msg-ai-4"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-[#FFF9C4] text-black p-3 px-4 rounded-2xl rounded-tr-sm shadow-sm max-w-[95%] self-end relative z-10 mt-2 cursor-pointer origin-top-right mb-4"
                  >
                    <div className="flex items-center gap-1 mb-2">
                      <Bot size={12} className="text-yellow-600" />
                      <span className="text-[10px] uppercase font-bold text-yellow-700 tracking-wider">Atendente Baterias Express</span>
                    </div>
                    <p className="text-[14px] font-medium leading-tight">Recebido! ✅ Seu pedido foi confirmado. Clica no link abaixo para ver onde nosso entregador está:</p>
                    <div className="mt-3 bg-yellow-600 text-white text-center py-2 px-4 rounded-lg font-bold text-[12px] shadow-sm uppercase tracking-wider">
                      📍 Acompanhar Entrega
                    </div>
                    <div className="flex justify-end gap-1 mt-1 -mb-1">
                      <CheckCircle2 size={12} className="text-yellow-500" />
                    </div>
                  </motion.div>
                )}

                {/* Client Typing 4 */}
                {step === 14 && <TypingIndicator key="typing-8" isClient />}

                {/* Message 4 - Client Thank You */}
                {step >= 15 && (
                  <motion.div 
                    key="msg-4"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-white text-black p-3 px-4 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] self-start relative z-10 mt-2 cursor-pointer origin-top-left"
                  >
                    <p className="text-[14px]">Vocês são tops! Muito obrigado por salvar meu dia 🙏</p>
                    <div className="flex justify-end gap-1 mt-1 -mb-1">
                      <CheckCircle2 size={12} className="text-yellow-500" />
                    </div>
                  </motion.div>
                )}

                {/* AI Typing 5 */}
                {step === 16 && <TypingIndicator key="typing-9" />}

                {/* Message AI 5 - Company Thank You */}
                {step >= 17 && (
                  <motion.div 
                    key="msg-ai-5"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-[#FFF9C4] text-black p-3 px-4 rounded-2xl rounded-tr-sm shadow-sm max-w-[85%] self-end relative z-10 mt-2 cursor-pointer origin-top-right mb-4"
                  >
                    <div className="flex items-center gap-1 mb-1">
                      <Bot size={12} className="text-yellow-600" />
                      <span className="text-[10px] uppercase font-bold text-yellow-700 tracking-wider">Atendente Baterias Express</span>
                    </div>
                    <p className="text-[14px]">Nós que agradecemos a preferência! Conte sempre com a Baterias Express. ⚡🚀</p>
                    <div className="flex justify-end gap-1 mt-1 -mb-1">
                      <CheckCircle2 size={12} className="text-yellow-500" />
                    </div>
                  </motion.div>
                )}
                
                <div ref={chatEndRef} className="h-4 w-full flex-shrink-0" />
              </AnimatePresence>
            </div>
            
            {/* Bottom Button Action */}
            <div className="bg-[#F4F4F6] p-3 border-t border-gray-200 flex flex-col gap-2 relative z-20">
              <a href="#hero-form" className="w-full bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.23)] hover:-translate-y-0.5">
                Pedir bateria agora
              </a>
            </div>
          </div>
          
          {/* Floating Elements for 3D effect */}
          <div className="absolute -right-6 top-32 w-32 h-10 bg-white rounded-xl shadow-xl flex items-center px-3 gap-2 z-30 transform rotate-3 hidden lg:flex">
             <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
             <span className="text-xs font-bold text-black border-l pl-2">Estou a caminho!</span>
          </div>
          <div className="absolute -left-12 bottom-64 w-36 h-12 bg-yellow-500 rounded-xl shadow-xl flex items-center px-4 gap-2 z-30 transform -rotate-6 hidden lg:flex">
             <CheckCircle2 size={16} className="text-white" />
             <span className="text-xs font-bold text-white border-l border-yellow-400 pl-2">Compra Confirmada</span>
          </div>
          
        </div>
      </div>
    </section>
  );
}

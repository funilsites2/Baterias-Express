import React, { useState, useEffect, useRef } from 'react';
import { User, CreditCard, ChevronLeft, ChevronRight, MapPin, Recycle, CheckCircle2, ShieldCheck, Copy, Lock, Package, Bike, ChevronDown, MessageCircle, Zap } from 'lucide-react';
import { OrderData } from '../types';
import { MapContainer, TileLayer, Marker, ZoomControl, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, doc, onSnapshot } from 'firebase/firestore';

import mouraImg from '../assets/images/moura_battery_1780534964105.png';
import heliarImg from '../assets/images/heliar_battery_1780534978482.png';
import zettaImg from '../assets/images/zetta_battery_1780534991102.png';
import acdelcoImg from '../assets/images/acdelco_battery_1780535008238.png';

export function CheckoutStep({ orderData, onNext, onBack }: { orderData: OrderData, onNext: (updates: Partial<OrderData>) => void, onBack: () => void }) {
  const [name, setName] = useState(orderData.customerName || '');
  const [phone, setPhone] = useState(orderData.customerPhone || '');
  const [car, setCar] = useState(orderData.customerCar || '');
  const [paymentMode, setPaymentMode] = useState<'full_pix'|'full_card'|'deposit_delivery'>(orderData.paymentMode || 'full_pix');
  const [showAltBatteries, setShowAltBatteries] = useState(false);
  const [showMobileAltBatteries, setShowMobileAltBatteries] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [checkoutType, setCheckoutType] = useState<'platform' | 'whatsapp'>('platform');

  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (orderData.customerCar && !car) {
      setCar(orderData.customerCar);
    }
  }, [orderData.customerCar]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (showAltBatteries && desktopContainerRef.current && !desktopContainerRef.current.contains(event.target as Node)) {
        setShowAltBatteries(false);
      }
      if (showMobileAltBatteries && mobileContainerRef.current && !mobileContainerRef.current.contains(event.target as Node)) {
        setShowMobileAltBatteries(false);
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [showAltBatteries, showMobileAltBatteries]);

  // Determine current active battery
  // By default use orderData fields, but if they pick another, override:
  const [selectedProduct, setSelectedProduct] = useState(orderData.productSelected);
  const [basePrice, setBasePrice] = useState(orderData.priceDiscount);
  const [originalPrice, setOriginalPrice] = useState(orderData.priceOriginal);

  const batteryOptions = [
    { id: 'heliar', name: 'Heliar Original 60Ah', price: 420, priceOld: 490, img: heliarImg },
    { id: 'moura', name: 'Moura Premium 60Ah', price: 440, priceOld: 510, img: mouraImg },
    { id: 'acdelco', name: 'ACDelco 60Ah', price: 380, priceOld: 450, img: acdelcoImg },
    { id: 'zetta', name: 'Zetta 60Ah', price: 340, priceOld: 410, img: zettaImg }
  ];

  const handleSelectBattery = (opt: any) => {
    setSelectedProduct(opt.name);
    setBasePrice(opt.price);
    setOriginalPrice(opt.priceOld);
    setShowAltBatteries(false);
    setShowMobileAltBatteries(false);
  };

  const pixPrice = Math.round(basePrice * 0.95);
  const depositAmount = Math.round(basePrice * 0.20);
  const deliveryRemain = basePrice - depositAmount;

  const handleOpenModal = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (checkoutType === 'whatsapp') {
      const ptMode = paymentMode === 'full_pix' ? 'Pagar completo no PIX (com 5% de desconto à vista)' :
                     paymentMode === 'full_card' ? 'Pagar no cartão (em até 10x sem juros)' :
                     'Sinal de reserva 20% via PIX + Restante na entrega';

      const cleanLocation = orderData.location || 'Asa Sul, DF';
      const cleanCar = car || orderData.customerCar || 'Não informado';

      const message = `*Olá! Gostaria de concluir meu pedido de bateria expressa pelo WhatsApp:*

🚗 *Veículo:* ${cleanCar}
📍 *Cidade / Localização:* ${cleanLocation}
🔋 *Bateria Selecionada:* ${selectedProduct}
💰 *Valor Normal:* R$ ${basePrice},00
💳 *Forma de Pagamento:* ${ptMode}
👤 *Nome do Cliente:* ${name}
📱 *WhatsApp de Rastreio:* ${phone}

_Favor prosseguir com o envio e agendamento do técnico!_`;

      const encodedText = encodeURIComponent(message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=5561999999999&text=${encodedText}`;

      try {
        addDoc(collection(db, 'orders'), {
          ...orderData,
          customerName: name,
          customerPhone: phone,
          customerCar: cleanCar,
          paymentMode,
          productSelected: selectedProduct,
          priceDiscount: basePrice,
          priceOriginal: originalPrice,
          status: 'pending',
          viaWhatsApp: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } catch (err) {
        console.error(err);
      }

      window.open(whatsappUrl, '_blank', 'noreferrer');
      setShowModal(false);
      return;
    }

    let paidNow = 0;
    let remain = 0;
    
    if (paymentMode === 'full_pix') { paidNow = pixPrice; remain = 0; }
    else if (paymentMode === 'full_card') { paidNow = basePrice; remain = 0; }
    else if (paymentMode === 'deposit_delivery') { paidNow = depositAmount; remain = deliveryRemain; }

    onNext({
      customerName: name, 
      customerPhone: phone, 
      customerCar: car,
      paymentMode,
      paidNowAmount: paidNow,
      remainingDeliveryAmount: remain,
      productSelected: selectedProduct,
      priceDiscount: basePrice,
      priceOriginal: originalPrice
    });
  };

  return (
    <section className="space-y-6 pb-32 md:pb-0">
      {/* Modal for User Info */}
      {showModal && (
        <div className="fixed inset-0 z-[100] bg-black/60 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl animate-in slide-in-from-bottom-5">
            <h3 className="text-xl font-bold text-black flex items-center gap-2 border-b border-gray-100 pb-4 mb-4">
              <User className="text-black" size={20} /> Último Passo
            </h3>
            <p className="text-sm text-gray-600 mb-5">Preencha seus dados para prosseguirmos com o pagamento e envio da bateria.</p>
            
            <form id="finalForm" onSubmit={handleFinalSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nome Completo</label>
                <input required value={name} onChange={e => setName(e.target.value)} placeholder="Ex: João da Silva" className="w-full bg-white border border-gray-300 text-black py-3.5 px-4 rounded-xl focus:ring-2 focus:ring-black focus:border-black focus:outline-none transition text-base" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp para rastreio</label>
                <input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="(61) 99999-9999" className="w-full bg-white border border-gray-300 text-black py-3.5 px-4 rounded-xl focus:ring-2 focus:ring-black focus:border-black focus:outline-none transition text-base" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-semibold text-gray-700">Modelo do Carro e Ano</label>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2 py-0.5 rounded-full font-bold flex items-center gap-1 select-none">
                    <CheckCircle2 size={10} className="stroke-[3]" /> Veículo Identificado
                  </span>
                </div>
                <input 
                  required 
                  value={car} 
                  onChange={e => setCar(e.target.value)} 
                  placeholder="Ex: Corolla 2018" 
                  className="w-full bg-zinc-50 border border-emerald-500/30 text-black py-3.5 px-4 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none transition text-base font-semibold" 
                />
              </div>
              
              <div className="flex items-center gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-black py-3.5 rounded-xl font-bold transition cursor-pointer">
                  Voltar
                </button>
                {checkoutType === 'whatsapp' ? (
                  <button type="submit" className="flex-[2] bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md">
                    <MessageCircle size={18} className="fill-current" /> Enviar via WhatsApp
                  </button>
                ) : (
                  <button type="submit" className="flex-[2] bg-black hover:bg-gray-800 text-white py-3.5 rounded-xl font-bold transition flex items-center justify-center gap-2 cursor-pointer">
                    <CreditCard size={18} /> Ir para Pagamento
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Back button to return to battery details (pre-checkout) */}
      <div className="flex items-center">
        <button 
          onClick={onBack}
          type="button"
          className="bg-zinc-100 hover:bg-zinc-200 text-black py-2.5 px-4 rounded-full transition text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm cursor-pointer select-none"
        >
          <ChevronLeft size={14} className="stroke-[3]" /> Voltar para a Bateria
        </button>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-xl flex items-center gap-4 text-sm mt-4 shadow-sm">
        <div className="bg-yellow-100 text-yellow-600 rounded-full p-2 shrink-0">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <span className="font-bold block text-yellow-900 text-base">Técnico Encontrado & Reservado!</span>
          <span className="text-yellow-700">A bateria está separada e aguarda apenas as informações finais.</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 space-y-6">
          <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 md:p-8 space-y-6">
            <form id="checkoutForm" onSubmit={handleOpenModal} className="space-y-5">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-black mb-4">Escolha a Forma de Pagamento</h3>
                
                <label className={`flex items-start gap-4 bg-white border-2 rounded-xl p-5 cursor-pointer transition ${paymentMode === 'full_pix' ? 'border-black ring-1 ring-black/5 bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" checked={paymentMode === 'full_pix'} onChange={() => setPaymentMode('full_pix')} className="mt-1 w-4 h-4 accent-black" />
                  <div className="flex-1">
                    <span className="font-bold text-black text-base flex items-center justify-between">
                      Pagar Tudo no PIX 
                      <span className="bg-black text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">5% OFF</span>
                    </span>
                    <span className="text-gray-600 mt-1 block text-sm">Total à vista com desconto: <strong className="text-black">R$ {pixPrice},00</strong></span>
                  </div>
                </label>

                <label className={`flex items-start gap-4 bg-white border-2 rounded-xl p-5 cursor-pointer transition ${paymentMode === 'full_card' ? 'border-black ring-1 ring-black/5 bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" checked={paymentMode === 'full_card'} onChange={() => setPaymentMode('full_card')} className="mt-1 w-4 h-4 accent-black" />
                  <div className="flex-1">
                    <span className="font-bold text-black block text-base">Pagar Tudo no Cartão</span>
                    <span className="text-gray-600 mt-1 block text-sm">Parcele em até 12x seguro. (<strong className="text-black">R$ {basePrice},00</strong>)</span>
                  </div>
                </label>

                <label className={`flex items-start gap-4 bg-white border-2 rounded-xl p-5 cursor-pointer transition ${paymentMode === 'deposit_delivery' ? 'border-black ring-1 ring-black/5 bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" checked={paymentMode === 'deposit_delivery'} onChange={() => setPaymentMode('deposit_delivery')} className="mt-1 w-4 h-4 accent-black" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-black text-base">Pagar na Entrega (Sinal)</span>
                      <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">20% Sinal</span>
                    </div>
                    <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                      Pague <strong className="text-black">R$ {depositAmount},00</strong> via PIX agora para autorizar o motoboy. O restante de <strong className="text-black">R$ {deliveryRemain},00</strong> paga na maquininha (cartão).
                    </p>
                  </div>
                </label>
              </div>

              <div className="hidden md:block space-y-3 mt-8">
                <button type="submit" form="checkoutForm" onClick={() => setCheckoutType('platform')} className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-xl font-[900] text-base md:text-lg transition flex items-center justify-center gap-2 cursor-pointer shadow-md">
                  <CreditCard size={20} /> Concluir Pedido e Pagar
                </button>
                <button type="submit" form="checkoutForm" onClick={() => setCheckoutType('whatsapp')} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-[900] text-base md:text-lg transition flex items-center justify-center gap-2 cursor-pointer shadow-md">
                  <MessageCircle size={20} className="fill-current" /> Concluir pelo WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="md:col-span-5 space-y-4 hidden md:block">
          <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 space-y-5">
            <div className="space-y-4 pb-4">
              <div ref={desktopContainerRef} className="flex flex-col bg-gray-50 rounded-xl border border-gray-200 overflow-hidden text-sm">
                <div className="flex justify-between items-center p-5">
                  <div className="flex items-center gap-4">
                    <img src={batteryOptions.find(b => b.name === selectedProduct)?.img || heliarImg} alt={selectedProduct} className="w-14 h-14 object-contain rounded-lg bg-white border border-gray-200 p-1" />
                    <div>
                      <span className="text-[10px] text-gray-500 block leading-none uppercase font-bold mb-1.5">Produto Selecionado</span>
                      <span className="font-bold text-base text-black leading-tight block">{selectedProduct}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-400 line-through block mb-0.5">R$ {originalPrice},00</span>
                    <span className="text-black font-bold text-xl block">R$ {basePrice},00</span>
                  </div>
                </div>

                {/* Alternativas */}
                <button type="button" onClick={() => setShowAltBatteries(!showAltBatteries)} className="w-full bg-white hover:bg-gray-50 text-sm text-black py-3 px-5 font-medium flex items-center justify-between transition border-t border-gray-200">
                  <span>Ver outras opções de bateria</span>
                  <ChevronDown size={16} className={`transition-transform text-gray-500 ${showAltBatteries ? 'rotate-180' : ''}`} />
                </button>
                
                {showAltBatteries && (
                  <div className="p-4 border-t border-gray-200 space-y-3 bg-white">
                    <p className="text-xs text-gray-500 font-medium mb-3">Modelos compatíveis para o seu carro:</p>
                    {batteryOptions.filter(b => b.name !== selectedProduct).map((opt) => (
                      <button 
                        key={opt.id} 
                        type="button"
                        onClick={() => handleSelectBattery(opt)}
                        className="w-full text-left bg-zinc-50 border border-zinc-200 hover:border-[#f89c1d] px-4 py-3.5 rounded-2xl flex items-center justify-between group transition duration-150 active:scale-[0.98] cursor-pointer outline-none shadow-sm"
                      >
                        <div className="flex items-center gap-4">
                          <div className="bg-white border border-zinc-100 rounded-xl p-1.5 w-16 h-16 flex items-center justify-center shrink-0">
                            <img src={opt.img} alt={opt.name} className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform" />
                          </div>
                          <div>
                            <span className="font-[900] text-black text-base block mb-1 leading-tight">{opt.name}</span>
                            <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider">Clique para selecionar</span>
                          </div>
                        </div>
                        <div className="text-right flex flex-col items-end">
                          <span className="text-xs text-zinc-400 line-through">R$ {opt.priceOld},00</span>
                          <span className="text-[#f89c1d] font-[950] text-lg">R$ {opt.price},00</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-gray-100 p-3.5 rounded-3xl flex items-start gap-2.5 border border-gray-200">
                <Recycle className="text-yellow-500 shrink-0 mt-0.5" size={16} />
                <p className="text-[11px] text-gray-500 leading-normal">
                  Desconto já aplicado para <strong>Logística Reversa</strong> (entrega da sua bateria antiga). Sem troca, acréscimo de R$ 70,00.
                </p>
              </div>
            </div>
          </div>
          
          <button onClick={onBack} className="bg-gray-100 border border-gray-200 text-gray-500 py-2.5 px-6 rounded-3xl font-medium text-xs transition flex items-center gap-1">
            <ChevronLeft size={16}/> Mudar Preferências
          </button>
        </div>
      </div>

      {/* Mobile Fixed Bottom Card */}
      <div ref={mobileContainerRef} className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 p-4 shadow-[0_-5px_20px_rgba(0,0,0,0.08)] flex flex-col gap-3">
         <div className="flex justify-between items-center cursor-pointer" onClick={() => setShowMobileAltBatteries(!showMobileAltBatteries)}>
            <div className="flex items-center gap-3">
              <img src={batteryOptions.find(b => b.name === selectedProduct)?.img || heliarImg} alt={selectedProduct} className="w-12 h-12 object-contain rounded-lg bg-gray-50 border border-gray-200 p-1" />
              <div>
                <span className="text-[10px] text-gray-500 block leading-none uppercase font-bold mb-1">
                  Total ({(paymentMode === 'full_pix' ? 'Pix' : paymentMode === 'full_card' ? 'Cartão' : 'Sinal')}) <ChevronDown size={14} className={`inline transition-transform text-gray-500 ml-1 ${showMobileAltBatteries ? 'rotate-180' : ''}`} />
                </span>
                <span className="font-bold text-sm text-black leading-tight block">{selectedProduct}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-gray-400 line-through block mb-0.5">R$ {originalPrice},00</span>
              <span className="text-black font-bold text-lg block">R$ {paymentMode === 'full_pix' ? pixPrice : paymentMode === 'deposit_delivery' ? depositAmount : basePrice},00</span>
            </div>
         </div>
         
         {showMobileAltBatteries && (
           <div className="pt-3 border-t border-gray-100 space-y-2.5 animate-in fade-in slide-in-from-bottom-2">
             <p className="text-[11px] text-gray-500 font-medium mb-1">Modelos compatíveis para o seu carro:</p>
             {batteryOptions.filter(b => b.name !== selectedProduct).map((opt) => (
               <button 
                 key={opt.id} 
                 type="button"
                 onClick={() => handleSelectBattery(opt)}
                 className="w-full text-left bg-zinc-50 border border-zinc-200 hover:border-[#f89c1d]/60 px-4 py-3.5 rounded-2xl flex items-center justify-between transition duration-150 active:scale-[0.98] outline-none shadow-sm cursor-pointer"
               >
                 <div className="flex items-center gap-4">
                   <div className="bg-white border border-zinc-100 rounded-xl p-1.5 w-16 h-16 flex items-center justify-center shrink-0">
                     <img src={opt.img} alt={opt.name} className="max-w-full max-h-full object-contain" />
                   </div>
                   <div className="flex flex-col">
                     <span className="font-[900] text-black text-sm block mb-1 leading-tight">{opt.name}</span>
                     <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider">Trocar Bateria</span>
                   </div>
                 </div>
                 <div className="text-right flex flex-col items-end">
                   <span className="text-xs text-zinc-400 line-through">R$ {opt.priceOld},00</span>
                   <span className="text-[#f89c1d] font-[950] text-base">R$ {opt.price},00</span>
                 </div>
               </button>
             ))}
           </div>
         )}
         
          <div className="flex gap-2">
            <button type="submit" form="checkoutForm" onClick={() => setCheckoutType('platform')} className="flex-1 bg-black hover:bg-zinc-900 text-white py-3.5 rounded-xl font-[900] text-xs sm:text-sm uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer shadow-md focus:outline-none select-none">
              <CreditCard size={15} /> Pagar Online
            </button>
            <button type="submit" form="checkoutForm" onClick={() => setCheckoutType('whatsapp')} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-[900] text-xs sm:text-sm uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer shadow-md focus:outline-none select-none">
              <MessageCircle size={15} className="fill-current" /> WhatsApp
            </button>
          </div>
      </div>

    </section>
  );
}

export function PaymentStep({ orderData, onNext, onBack }: { orderData: OrderData, onNext: (dbOrder: OrderData) => void, onBack: () => void }) {
  const [copied, setCopied] = useState(false);
  const [processing, setProcessing] = useState(false);
  
  // Custom credit card states for dynamic, high-fidelity experience
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  const isCard = orderData.paymentMode === 'full_card';
  const pixCode = `00020101021226870014br.gov.bcb.pix2565pix.bateriasexpress.com.br/token/${orderData.paidNowAmount}`;

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.match(/.{1,4}/g)?.join(' ') || '';
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2);
    }
    setCardExpiry(value);
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    setCardCvv(value);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardName(e.target.value.toUpperCase());
  };

  const copyPix = () => {
    navigator.clipboard.writeText(pixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePay = () => {
    if (isCard) {
      if (cardNumber.replace(/\s/g, '').length < 16) {
        alert('Por favor, preencha o número do cartão completo com os 16 dígitos.');
        return;
      }
      if (cardExpiry.length < 5) {
        alert('Por favor, insira uma data de validade válida (MM/AA).');
        return;
      }
      if (cardCvv.length < 3) {
        alert('Por favor, insira um código de segurança (CVV) válido.');
        return;
      }
      if (!cardName.trim()) {
        alert('Por favor, preencha o nome impresso no cartão.');
        return;
      }
    }

    setProcessing(true);
    setTimeout(async () => {
      try {
        const orderRef = await addDoc(collection(db, 'orders'), {
          ...orderData,
          status: 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        
        // Save phone to localStorage to auto-login client
        if (orderData.customerPhone) {
          localStorage.setItem('clientPhone', orderData.customerPhone);
        }

        const dbOrder = { 
          ...orderData,
          id: orderRef.id,
          status: 'pending' as const
        };
        
        onNext(dbOrder);
      } catch (err) {
        setProcessing(false);
        console.error(err);
        alert('Erro ao salvar pedido.');
      }
    }, 2000);
  };

  return (
    <section className="space-y-6 max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 bg-gray-100 rounded-full text-black">
          <ShieldCheck size={28} />
        </div>
        <h2 className="text-2xl font-black text-black">Ambiente de Pagamento Seguro</h2>
        <p className="text-gray-500 text-xs">Confirme a transação para liberar o veículo do motoboy parceiro.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7">
          {!isCard ? (
            <div className="bg-gray-100 border border-gray-200 rounded-3xl p-6 space-y-5 text-center">
              <p className="text-xs text-gray-500">Escaneie o QR Code ou copie o código Pix de pagamento rápido.</p>
              
              <div className="bg-white p-4 rounded-3xl inline-block shadow-lg mx-auto">
                <svg className="w-44 h-44 text-black" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="5" y="5" width="25" height="25" stroke="currentColor" strokeWidth="4"/>
                  <rect x="11" y="11" width="13" height="13" fill="currentColor"/>
                  <rect x="70" y="5" width="25" height="25" stroke="currentColor" strokeWidth="4"/>
                  <rect x="76" y="11" width="13" height="13" fill="currentColor"/>
                  <rect x="5" y="70" width="25" height="25" stroke="currentColor" strokeWidth="4"/>
                  <rect x="11" y="76" width="13" height="13" fill="currentColor"/>
                  <rect x="40" y="10" width="10" height="10" fill="currentColor"/>
                  <rect x="55" y="20" width="10" height="10" fill="currentColor"/>
                  <rect x="45" y="45" width="15" height="15" fill="currentColor"/>
                  <rect x="75" y="75" width="15" height="15" fill="currentColor"/>
                  <rect x="40" y="70" width="10" height="10" fill="currentColor"/>
                  <rect x="5" y="45" width="10" height="10" fill="currentColor"/>
                </svg>
              </div>

              <div className="space-y-3 max-w-sm mx-auto">
                <input readOnly value={pixCode} className="w-full bg-gray-200 text-black text-xs py-3 px-4 rounded-3xl text-center select-all outline-none" />
                <button onClick={copyPix} className="w-full bg-gray-200 hover:bg-zinc-700 text-black py-3 rounded-3xl font-bold text-xs transition flex items-center justify-center gap-2">
                  <Copy size={14} /> Copiar Código PIX
                </button>
                <div className="h-4">
                  {copied && <p className="text-yellow-400 text-xs font-bold transition-opacity">Código copiado!</p>}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Virtual Premium Dynamic Credit Card Preview */}
              <div className="relative w-full h-48 xs:h-52 rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white p-6 flex flex-col justify-between shadow-xl overflow-hidden select-none border border-zinc-800 tracking-wider">
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#f89c1d]/10 rounded-full blur-3xl pointer-events-none"></div>
                
                {/* Header: Chip and Card Logo */}
                <div className="flex justify-between items-start">
                  <div className="relative w-11 h-8 bg-gradient-to-r from-yellow-100 via-amber-200 to-yellow-300 rounded-md overflow-hidden shadow-inner flex flex-col justify-around p-1 border border-amber-400">
                    <div className="border-b border-amber-500 opacity-30 w-full"></div>
                    <div className="border-b border-amber-500 opacity-30 w-full"></div>
                    <div className="absolute left-[35%] top-0 bottom-0 border-l border-amber-500 opacity-30"></div>
                    <div className="absolute right-[35%] top-0 bottom-0 border-l border-amber-500 opacity-30"></div>
                  </div>
                  
                  <div className="text-right">
                    <span className="font-sans font-black tracking-widest text-[10px] bg-gradient-to-r from-[#f89c1d] to-zinc-100 bg-clip-text text-transparent uppercase">BATTERY FAST</span>
                    <span className="block text-[8px] text-[#f89c1d] font-bold leading-none tracking-widest mt-0.5 uppercase">Checkout Seguro</span>
                  </div>
                </div>

                {/* Card Number on Card */}
                <div className="font-mono tracking-[0.25em] text-base sm:text-lg text-zinc-100 py-2">
                  {cardNumber || '•••• •••• •••• ••••'}
                </div>

                {/* Extra card details */}
                <div className="flex justify-between items-end">
                  <div className="max-w-[65%]">
                    <span className="text-[8px] text-zinc-500 uppercase tracking-widest block font-bold mb-0.5">Nome do Titular</span>
                    <span className="text-xs font-bold whitespace-nowrap overflow-hidden text-ellipsis block tracking-wider text-zinc-200 uppercase">
                      {cardName || 'NOME IMPRESSO'}
                    </span>
                  </div>
                  
                  <div className="flex gap-4">
                    <div>
                      <span className="text-[8px] text-zinc-500 uppercase tracking-widest block font-bold mb-0.5">Validade</span>
                      <span className="text-xs font-mono font-bold tracking-wider block text-zinc-200">
                        {cardExpiry || 'MM/AA'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[8px] text-zinc-500 uppercase tracking-widest block font-bold mb-0.5">CVV</span>
                      <span className="text-xs font-mono font-bold tracking-wider block text-zinc-200">
                        {cardCvv || '•••'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* High Contrast, Beautiful Form Fields */}
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5 pl-1">Número do Cartão</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <CreditCard size={18} />
                    </span>
                    <input 
                      required
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="0000 0000 0000 0000" 
                      className="w-full bg-zinc-50 border border-zinc-200 text-black py-3.5 pl-11 pr-4 rounded-xl focus:ring-2 focus:ring-black focus:border-black focus:outline-none transition text-base font-semibold tracking-widest placeholder:text-zinc-300 placeholder:tracking-normal placeholder:font-normal" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5 pl-1">Validade</label>
                    <input 
                      required
                      type="text"
                      inputMode="numeric"
                      placeholder="MM/AA" 
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                      className="w-full bg-zinc-50 border border-zinc-200 text-black py-3.5 px-4 rounded-xl focus:ring-2 focus:ring-black focus:border-black focus:outline-none transition text-base text-center font-bold placeholder:text-zinc-300 placeholder:font-normal" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5 pl-1">CVV</label>
                    <input 
                      required
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      placeholder="•••" 
                      value={cardCvv}
                      onChange={handleCvvChange}
                      className="w-full bg-zinc-50 border border-zinc-200 text-black py-3.5 px-4 rounded-xl focus:ring-2 focus:ring-black focus:border-black focus:outline-none transition text-base text-center font-bold placeholder:text-zinc-300 placeholder:font-normal" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5 pl-1">Nome Impresso no Cartão</label>
                  <input 
                    required
                    type="text"
                    value={cardName}
                    onChange={handleNameChange}
                    placeholder="JOAO DA SILVA" 
                    className="w-full bg-zinc-50 border border-zinc-200 text-black py-3.5 px-4 rounded-xl focus:ring-2 focus:ring-black focus:border-black focus:outline-none transition text-base uppercase font-bold placeholder:text-zinc-300 placeholder:font-normal" 
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="md:col-span-5 space-y-4">
          <div className="bg-gray-100 border border-gray-200 rounded-3xl p-5 space-y-4">
            <div className="border-b border-gray-200 pb-3">
              <span className="text-gray-500 text-xs block uppercase tracking-wider font-semibold">Valor a Pagar Agora</span>
              <h4 className="text-sm font-bold text-black mt-1">
                {orderData.paymentMode === 'full_pix' ? 'Pagamento Integral (PIX)' : 
                 orderData.paymentMode === 'full_card' ? 'Pagamento Integral (Cartão)' : 'Sinal de Reserva (PIX)'}
              </h4>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">Total Autorizado:</span>
              <span className="text-3xl font-black text-black">R$ {orderData.paidNowAmount},00</span>
            </div>

            <button onClick={handlePay} disabled={processing} className="w-full bg-yellow-500 hover:bg-yellow-400 text-black py-4 rounded-3xl font-black text-base uppercase shadow-lg transition active:scale-95 flex items-center justify-center gap-2 drop-shadow-lg">
              {processing ? <Lock className="animate-pulse" size={18} /> : <Lock size={18} />}
              <span>{processing ? 'Processando...' : 'Efetuar Pagamento'}</span>
            </button>
            <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 text-center">
              <ShieldCheck className="text-yellow-500" size={14} /> Criptografia de ponta a ponta.
            </div>
          </div>
          <button onClick={onBack} disabled={processing} className="w-full bg-gray-100 border border-gray-200 text-gray-500 py-3 rounded-3xl font-medium text-xs transition flex items-center justify-center gap-1">
            <ChevronLeft size={16} /> Corrigir Dados do Pedido
          </button>
        </div>
      </div>
    </section>
  );
}

export function SuccessStep({ orderData, onReset }: { orderData: OrderData, onReset: () => void }) {
  const [dbOrder, setDbOrder] = useState<OrderData>(orderData);
  const [motoboyPos, setMotoboyPos] = useState<[number, number]>([-15.835, -48.067]);

  useEffect(() => {
    if (!orderData.id) return;
    
    const unsub = onSnapshot(doc(db, 'orders', orderData.id), (docSnap) => {
      if (docSnap.exists()) {
        setDbOrder({ ...docSnap.data(), id: docSnap.id } as OrderData);
      }
    });
    return () => unsub();
  }, [orderData.id]);

  useEffect(() => {
    // Simulate motoboy moving along the path
    const route = [
      [-15.835, -48.067],
      [-15.833, -48.061],
      [-15.831, -48.057],
      [-15.831, -48.055]
    ];
    let currentSegment = 0;
    let progress = 0;
    
    const interval = setInterval(() => {
      progress += 0.005;
      if (progress >= 1) {
        progress = 0;
        currentSegment++;
        if (currentSegment >= route.length - 1) {
          currentSegment = 0; // loop for demo purposes
        }
      }
      
      const p1 = route[currentSegment];
      const p2 = route[currentSegment + 1];
      
      const newLat = p1[0] + (p2[0] - p1[0]) * progress;
      const newLng = p1[1] + (p2[1] - p1[1]) * progress;
      
      setMotoboyPos([newLat, newLng]);
    }, 50);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full min-h-screen bg-[#111111] flex flex-col items-center">
      
      {/* Header Container */}
      <div className="w-full flex justify-center py-6">
        <img src="https://i.imgur.com/0hKmcu5.png" alt="Baterias Express" className="w-48 object-contain" />
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md bg-[#FDFBF7] rounded-t-3xl overflow-hidden flex-1 flex flex-col shadow-2xl">
        
        {/* Card Header */}
        <div className="bg-[#FFE5B4] py-3 text-center border-b-2 border-white drop-shadow-sm z-10">
          <h2 className="text-[#333333] font-bold text-sm tracking-wider uppercase">Pedido Confirmado</h2>
        </div>

        {/* Map Area */}
        <div className="w-full h-48 relative border-b-4 border-white mb-2 z-0">
          <MapContainer 
            center={[-15.833, -48.06]} 
            zoom={15} 
            zoomControl={false}
            scrollWheelZoom={false}
            dragging={false}
            style={{ height: '100%', width: '100%', zIndex: 0 }}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png"
            />
            
            {/* Destination Point */}
            <Marker 
              position={[-15.831, -48.055]} 
              icon={L.divIcon({
                className: 'custom-icon',
                html: `<div class="relative">
                   <svg width="24" height="30" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg" class="drop-shadow-md relative z-10">
                     <path d="M12 0C5.372 0 0 5.373 0 12c0 2.228.608 4.316 1.674 6.136L12 30l10.326-11.864A11.96 11.96 0 0 0 24 12c0-6.627-5.372-12-12-12z" fill="#111"/>
                     <circle cx="12" cy="12" r="4" fill="#FFF"/>
                   </svg>
                </div>`,
                iconSize: [24, 30],
                iconAnchor: [12, 30]
              })}
            />

            {/* Motoboy */}
            <Marker 
              position={motoboyPos} 
              icon={L.divIcon({
                 className: 'custom-icon z-50',
                 html: `<div class="bg-[#F2B04E] p-1.5 rounded-full shadow-lg border-2 border-white relative z-50 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-black">
                      <path d="M16 21H6.5A2.5 2.5 0 0 1 4 18.5v-7A8.5 8.5 0 0 1 12.5 3h1A8.5 8.5 0 0 1 22 11.5v3.5a6 6 0 0 1-6 6Z" />
                      <path d="M22 13.5v-2A3.5 3.5 0 0 0 18.5 8h-3A3.5 3.5 0 0 0 12 11.5v2A3.5 3.5 0 0 0 15.5 17h5a1.5 1.5 0 0 0 1.5-1.5Z" />
                    </svg>
                 </div>`,
                 iconSize: [36, 36],
                 iconAnchor: [18, 18]
              })}
            />

            {/* Route Line */}
            <Polyline 
              positions={[
                [-15.831, -48.055],
                [-15.835, -48.067]
              ]}
              color="#333"
              weight={3}
              dashArray="6, 8"
              lineCap="round"
            />
          </MapContainer>
        </div>

        {/* Info Fields */}
        <div className="px-6 py-4 flex-1 flex flex-col justify-evenly">
          
          <div className="border-b border-gray-200 pb-3 flex items-center gap-1.5">
            <span className="text-gray-500 font-medium text-sm">VEÍCULO:</span>
            <span className="text-[#222] font-black text-sm uppercase">{dbOrder.customerCar || 'VOLKSWAGEN GOL'}</span>
          </div>

          <div className="border-b border-gray-200 py-3 flex items-center gap-1.5">
            <span className="text-gray-500 font-medium text-sm">TIPO DE BATERIA:</span>
            <span className="text-[#222] font-black text-sm uppercase">{dbOrder.productSelected || '60Ah'}</span>
          </div>

          <div className="border-b border-gray-200 py-3 flex items-center gap-1.5">
            <span className="text-gray-500 font-medium text-sm">STATUS:</span>
            <span className="text-[#222] font-black text-sm uppercase">DRIVER CHEGANDO</span>
          </div>

          <div className="py-4 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-gray-500 font-medium text-sm">ATENDENTE:</span>
              <span className="text-[#222] font-black text-sm uppercase">MARCOS</span>
            </div>
            <div className="w-14 h-14 rounded-full overflow-hidden border border-gray-200 shrink-0 shadow-sm">
              <img src="https://i.pravatar.cc/150?u=marcos_atendente" alt="Marcos" className="w-full h-full object-cover" />
            </div>
          </div>

        </div>

        {/* Buttons at Bottom */}
        <div className="p-5 flex flex-col gap-3 bg-white mt-auto rounded-t-3xl shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
           <a href="/client" className="w-full bg-[#111] hover:bg-black text-white font-bold py-3.5 rounded-xl transition-all text-sm uppercase tracking-wider text-center">
             Ver no meu painel
           </a>
           <button onClick={onReset} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3.5 rounded-xl transition-all text-sm uppercase tracking-wider text-center">
             Novo Pedido
           </button>
        </div>

      </div>
    </section>
  );
}

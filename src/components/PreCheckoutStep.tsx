import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, CreditCard, ShieldCheck, ArrowRight, Edit3, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OrderData } from '../types';

import mouraImg from '../assets/images/moura_battery_1780534964105.png';
import heliarImg from '../assets/images/heliar_battery_1780534978482.png';
import zettaImg from '../assets/images/zetta_battery_1780534991102.png';
import acdelcoImg from '../assets/images/acdelco_battery_1780535008238.png';

interface PreCheckoutStepProps {
  orderData: OrderData;
  onConfirm: () => void;
  onEditLocation: () => void;
  onEditVehicle: () => void;
  onUpdateOrder?: (updates: Partial<OrderData>) => void;
}

export function PreCheckoutStep({ 
  orderData, 
  onConfirm, 
  onEditLocation, 
  onEditVehicle,
  onUpdateOrder 
}: PreCheckoutStepProps) {
  // Extract state constraints
  const ampKey = orderData.batteryAmperage || '60Ah';
  const ampNum = parseInt(ampKey) || 60;

  // Base price anchor point calculated from orderData pricing
  const defaultBasePrice = orderData.priceDiscount || 440;

  // Build 4 premium options
  const batteryOptions = [
    {
      id: 'moura',
      brand: 'Moura',
      modelName: `Moura Inteligente M${ampNum}GD`,
      label: 'Moura Inteligente',
      warranty: '18 meses',
      price: Math.round(defaultBasePrice * 1.10), // Moura is slightly premium
      img: mouraImg,
      badge: 'Marca Líder',
      highlight: 'A preferida das montadoras, maior durabilidade'
    },
    {
      id: 'heliar',
      brand: 'Heliar',
      modelName: `Heliar Extreme HT${ampNum}DD`,
      label: 'Heliar Extreme',
      warranty: '24 meses', // Heliar highlights 24 months
      price: defaultBasePrice,
      img: heliarImg,
      badge: 'Mais Vendida',
      highlight: 'Tecnologia de chumbo-ácido com 2 anos de garantia'
    },
    {
      id: 'acdelco',
      brand: 'ACDelco',
      modelName: `ACDelco Freedom AC${ampNum}D`,
      label: 'ACDelco Freedom',
      warranty: '15 meses',
      price: Math.round(defaultBasePrice * 0.93),
      img: acdelcoImg,
      badge: 'Original GM',
      highlight: 'Segurança absoluta e custo-benefício equilibrado'
    },
    {
      id: 'zetta',
      brand: 'Zetta',
      modelName: `Zetta Premium Z${ampNum}D`,
      label: 'Zetta (por Moura)',
      warranty: '12 meses',
      price: Math.round(defaultBasePrice * 0.82), // Economic choice
      img: zettaImg,
      badge: 'Mais Econômica',
      highlight: 'Fabricada pela Moura, alto desempenho e preço baixo'
    }
  ];

  // Try to find if currently selected product matches one of these
  const currentSelLower = (orderData.productSelected || '').toLowerCase();
  let matchedIndex = batteryOptions.findIndex(opt => {
    return currentSelLower.includes(opt.brand.toLowerCase()) || currentSelLower.includes(opt.id);
  });

  // If no match, default to first option
  if (matchedIndex === -1) {
    matchedIndex = 0;
  }

  const [currentIndex, setCurrentIndex] = useState(matchedIndex);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Sync state with selected option
  const activeOption = batteryOptions[currentIndex];
  
  // Center active item in scroll container
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const wrapper = container.querySelector('.carousel-wrapper') as HTMLElement;
      if (wrapper && wrapper.children) {
        const activeElement = wrapper.children[currentIndex] as HTMLElement;
        if (activeElement) {
          const containerWidth = container.clientWidth;
          const elementOffset = activeElement.offsetLeft;
          const elementWidth = activeElement.clientWidth;
          
          container.scrollTo({
            left: elementOffset - (containerWidth / 2) + (elementWidth / 2),
            behavior: 'smooth'
          });
        }
      }
    }
  }, [currentIndex]);

  // Update order object immediately when activeOption changes so checkout state is clean
  useEffect(() => {
    if (onUpdateOrder) {
      // Prevent infinite updating loops by checking if difference actually exists
      if (orderData.productSelected !== activeOption.modelName || orderData.priceDiscount !== activeOption.price) {
        onUpdateOrder({
          productSelected: activeOption.modelName,
          priceDiscount: activeOption.price,
          priceOriginal: Math.round(activeOption.price * 1.15),
        });
      }
    }
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % batteryOptions.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + batteryOptions.length) % batteryOptions.length);
  };

  const selectOption = (idx: number) => {
    setCurrentIndex(idx);
  };

  // Touch Swipe Handlers for carousel navigation
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  // Pricing display
  const priceVista = activeOption.price;
  const parcelValue = parseFloat((priceVista / 10).toFixed(2));
  const pixDiscountPrice = Math.round(priceVista * 0.95);

  return (
    <div className="max-w-md mx-auto select-none font-sans bg-white border border-gray-100 rounded-[24px] shadow-xl overflow-hidden pb-4 animate-in fade-in zoom-in-95 duration-300">
      
      {/* Slogan Banner */}
      <div className="bg-black text-white py-2 px-3 text-center font-bold text-xs sm:text-sm flex items-center justify-center gap-1 shadow-sm leading-tight">
        <span className="text-emerald-400 text-sm">✓</span>
        <span>Agende ou receba em até 50 minutos!</span>
      </div>

      <div className="px-4 sm:px-5 space-y-3 pt-2.5">
        
        {/* Main Interactive Product Showcase */}
        <div className="bg-white border border-gray-150 rounded-[20px] p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-500 uppercase tracking-wider font-extrabold block">Baterias Compatíveis</span>
            <span className="bg-black text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider">
              {activeOption.badge}
            </span>
          </div>

          {/* Interactive Carousel of Battery Images */}
          <div className="relative flex items-center justify-between gap-1 bg-zinc-50/60 rounded-2xl py-4 px-2">
            <button 
              onClick={prevSlide}
              className="p-1.5 rounded-full bg-white border border-zinc-200 text-gray-500 hover:text-black hover:border-gray-400 focus:outline-none transition shrink-0 shadow-sm z-10 cursor-pointer active:scale-95"
            >
              <ChevronLeft size={16} className="stroke-[3]" />
            </button>

            <div 
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="flex-1 flex flex-col items-center justify-center h-28 sm:h-32 select-none relative overflow-hidden cursor-grab active:cursor-grabbing"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <img 
                    src={activeOption.img} 
                    alt={activeOption.modelName} 
                    className="max-w-full max-h-full object-contain drop-shadow-md pointer-events-none"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <button 
              onClick={nextSlide}
              className="p-1.5 rounded-full bg-white border border-zinc-200 text-gray-500 hover:text-black hover:border-gray-400 focus:outline-none transition shrink-0 shadow-sm z-10 cursor-pointer active:scale-95"
            >
              <ChevronRight size={16} className="stroke-[3]" />
            </button>
          </div>

          {/* Carousel Dots Indicators */}
          <div className="flex justify-center items-center gap-1.5 py-0.5">
            {batteryOptions.map((opt, i) => {
              const isSelected = i === currentIndex;
              return (
                <button
                  key={opt.id}
                  onClick={() => selectOption(i)}
                  title={opt.label}
                  className={`h-1.5 rounded-full transition-all duration-300 outline-none cursor-pointer ${
                    isSelected 
                      ? 'w-5 bg-[#f89c1d]' 
                      : 'w-1.5 bg-zinc-200 hover:bg-zinc-350'
                  }`}
                />
              );
            })}
          </div>

          {/* Active Option Info */}
          <div className="text-center space-y-0.5 pb-1">
            <h3 className="font-extrabold text-black text-xs sm:text-sm uppercase tracking-tight">
              {activeOption.brand} - {activeOption.warranty} de Garantia
            </h3>
            <p className="text-[10px] text-zinc-550 font-bold leading-normal max-w-xs mx-auto">
              {activeOption.highlight}
            </p>
          </div>

          {/* Pricing Details integrated into the main container */}
          <div className="border-t border-zinc-100 pt-3 flex flex-row items-center justify-between gap-4">
            <div className="text-left">
              <div className="text-[10.5px] text-zinc-600 font-bold tracking-tight leading-none mb-1">
                No Cartão (até 10x sem juros)
              </div>
              <div className="text-xl sm:text-2xl font-[900] text-black tracking-tight leading-none">
                R$ {priceVista.toLocaleString('pt-BR')},00
              </div>
              <div className="text-[10px] text-zinc-400 font-bold mt-1 leading-none">
                ou <span className="text-zinc-700">10x de R$ {parcelValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>
            <div className="text-right flex flex-col items-end justify-end">
              <div className="text-[10.5px] text-[#f89c1d] font-black tracking-tight leading-none mb-1 flex items-center gap-1">
                <span className="bg-[#f89c1d]/10 text-[#f89c1d] px-1 rounded text-[9px] font-black">5% DESC.</span>
                À vista no Pix
              </div>
              <div className="text-2xl sm:text-3xl font-[950] text-emerald-600 tracking-tight leading-none">
                R$ {pixDiscountPrice.toLocaleString('pt-BR')},00
              </div>
              <div className="text-[10px] text-zinc-400 font-bold mt-1 leading-none">
                ou no dinheiro com desconto
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specs description */}
        <div className="bg-gray-50/80 border border-gray-100 rounded-xl px-2.5 py-1.5 text-center text-[10px] font-semibold text-gray-700 leading-tight">
          <span className="text-gray-400 font-normal">Modelo:</span> {activeOption.modelName}
          <span className="text-gray-300 mx-1.5">/</span>
          <span className="text-gray-400 font-normal">Amperagem:</span> {ampKey}
        </div>

        {/* Atendimento and Veículo rows - Highly polished layout to match mockup precisely */}
        <div className="grid grid-cols-1 gap-2">
          {/* Location row */}
          <div className="bg-[#fafafa]/90 border border-gray-100/95 rounded-xl p-2 flex items-center justify-between gap-1.5 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="bg-white border border-gray-100 shadow-sm p-1.5 rounded-lg shrink-0 flex items-center justify-center w-8 h-8 text-rose-500">
                <MapPin className="w-4 h-4 fill-rose-50" />
              </div>
              <div className="text-left">
                <span className="text-[9px] text-gray-400 uppercase tracking-wider font-extrabold leading-none block mb-0.5">Local de Instalação</span>
                <span className="text-xs font-black text-black leading-tight block">{orderData.location || 'Local não definido'}</span>
              </div>
            </div>
            <button 
              onClick={onEditLocation}
              className="bg-zinc-100 hover:bg-zinc-200 text-black text-[10px] font-extrabold py-1 px-2.5 rounded-full transition shadow-sm shrink-0 uppercase tracking-wider"
            >
              Editar
            </button>
          </div>

          {/* Vehicle row */}
          <div className="bg-[#fafafa]/90 border border-gray-100/95 rounded-xl p-2 flex items-center justify-between gap-1.5 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="bg-white border border-gray-100 shadow-sm p-1.5 rounded-lg shrink-0 flex items-center justify-center w-8 h-8 text-[#f89c1d]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="text-left">
                <span className="text-[9px] text-gray-400 uppercase tracking-wider font-extrabold leading-none block mb-0.5">Veículo Mapeado</span>
                <span className="text-xs font-black text-black leading-tight block uppercase">{orderData.customerCar || 'Geral'}</span>
              </div>
            </div>
            <button 
              onClick={onEditVehicle}
              className="bg-zinc-100 hover:bg-zinc-200 text-black text-[10px] font-extrabold py-1 px-2.5 rounded-full transition shadow-sm shrink-0 uppercase tracking-wider"
            >
              Editar
            </button>
          </div>
        </div>

        {/* CTA Button with responsive typography and tight margins moved here below mapped vehicle */}
        <div className="pt-1.5">
          <button 
            onClick={onConfirm}
            className="w-full bg-[#f89c1d] hover:bg-[#e28b12] text-black font-[950] uppercase py-3 px-5 rounded-xl transition duration-200 text-xs sm:text-sm flex items-center justify-between shadow-lg active:scale-95 group cursor-pointer animate-pulse"
          >
            <span>PEÇA AGORA SUA BATERIA!</span>
            <span className="bg-black text-white p-2 rounded-full flex items-center justify-center shadow-md transform group-hover:translate-x-1 transition-transform duration-200 shrink-0">
              <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
            </span>
          </button>
        </div>

        {/* Perks list with clean thin bottom-borders */}
        <div className="pt-2 divide-y divide-gray-100/65 border-t border-gray-100/50 space-y-0 text-left">
          <div className="flex items-center gap-2.5 py-1.5">
            <div className="bg-amber-50 text-[#f89c1d] p-1 rounded-md shrink-0">
              <Calendar className="w-3.5 h-3.5" />
            </div>
            <p className="text-[10px] text-gray-600 leading-normal">
              <strong className="text-[#f89c1d] font-black">GRÁTIS</strong> entrega, teste e instalação no seu local.
            </p>
          </div>

          <div className="flex items-center gap-2.5 py-1.5">
            <div className="bg-amber-50 text-[#f89c1d] p-1 rounded-md shrink-0">
              <CreditCard className="w-3.5 h-3.5" />
            </div>
            <p className="text-[10px] text-gray-600 leading-normal">
              Pagamento na entrega: <strong className="text-[#f89c1d] font-bold">aceitamos cartão, PIX ou dinheiro</strong>.
            </p>
          </div>

          <div className="flex items-center gap-2.5 py-1.5">
            <div className="bg-amber-50 text-[#f89c1d] p-1 rounded-md shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <p className="text-[10px] text-gray-600 leading-normal text-left">
              Garantia oficial de <strong className="text-[#f89c1d] font-bold">{activeOption.warranty}</strong> diretamente do fabricante.
            </p>
          </div>
        </div>

        {/* Disclaimer footer */}
        <p className="text-[9px] text-gray-400 font-bold text-center leading-normal pt-0.5">
          Venda condicionada à devolução da bateria inservível (base de troca).
        </p>
      </div>
    </div>
  );
}

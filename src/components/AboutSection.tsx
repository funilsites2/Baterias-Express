import React from 'react';
import appServiceHero from '../assets/images/app_service_hero_v4_1780767437699.png';
import { ShieldCheck, Clock, Wrench } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="bg-white py-16 md:py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <h2 className="text-[44px] font-black text-black tracking-tight leading-tight">
                A solução mais rápida para a bateria do seu carro.
              </h2>
              <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
                Nós sabemos que ficar sem bateria é frustrante. Por isso, criamos um serviço onde você pede a bateria certa com facilidade, e nossos especialistas vão até você em minutos, realizando a instalação sem custo adicional.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-black">
                  <Clock size={24} />
                </div>
                <h3 className="font-bold text-black">Chegada Rápida</h3>
                <p className="text-sm text-gray-500">Técnicos agilizados para chegar onde você estiver em tempo recorde.</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-black">
                  <Wrench size={24} />
                </div>
                <h3 className="font-bold text-black">Instalação Grátis</h3>
                <p className="text-sm text-gray-500">Montagem e testes de alternador gratuitos em todos os pedidos.</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-black">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="font-bold text-black">Garantia Total</h3>
                <p className="text-sm text-gray-500">Marcas originais com garantia direto de fábrica para sua segurança.</p>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-transparent rounded-[2.5rem] transform rotate-3 scale-105 -z-10"></div>
            <img 
              src="https://i.imgur.com/VlTEmul.png" 
              alt="Serviço de entrega de baterias" 
              className="w-full h-auto object-cover rounded-[2.5rem] shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

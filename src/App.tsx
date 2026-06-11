import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AboutSection } from './components/AboutSection';
import { HomeStep, LocationStep, BatteryStep, PriorityStep, LoadingStep } from './components/FlowSteps';
import { CheckoutStep, PaymentStep, SuccessStep } from './components/CheckoutSteps';
import { PreCheckoutStep } from './components/PreCheckoutStep';
import { AdminDashboard } from './components/AdminDashboard';
import { OrderData } from './types';

export default function App() {
  const [step, setStep] = useState('home');
  const [orderData, setOrderData] = useState<OrderData>({} as OrderData);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [step]);

  const updateOrder = (updates: Partial<OrderData>) => {
    setOrderData(prev => ({ ...prev, ...updates }));
  };

  const resetApp = () => {
    setOrderData({} as OrderData);
    setStep('home');
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col font-sans selection:bg-black selection:text-white pb-0">
      {step !== 'success' && step !== 'pre-checkout' && <Header />}
      <main className="flex-1 w-full flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className={`w-full ${step !== 'home' && step !== 'success' ? 'max-w-5xl mx-auto px-4 md:px-8 py-8' : ''} ${step === 'success' ? 'flex-1 flex flex-col items-center justify-center bg-gray-50' : ''}`}
          >
            {step === 'home' && <HomeStep onNext={(loc, car) => { 
              const updates: Partial<OrderData> = {};
              if (loc) updates.location = loc;
              if (car) updates.customerCar = car;
              if (Object.keys(updates).length > 0) updateOrder(updates);

              if (loc && car) {
                setStep('loading');
              } else if (loc) {
                setStep('battery');
              } else if (car) {
                setStep('location');
              } else {
                setStep('location');
              }
            }} />}
            
            {step === 'location' && (
              <LocationStep 
                onNext={(loc) => { updateOrder({ location: loc }); setStep('battery'); }} 
                onBack={() => setStep('home')} 
              />
            )}
            
            {step === 'battery' && (
              <BatteryStep 
                onNext={(amp, type, car) => { 
                  const updates: Partial<OrderData> = { batteryAmperage: amp, batteryType: type };
                  if (car) updates.customerCar = car;
                  updateOrder(updates); 
                  setStep('loading'); 
                }} 
                onBack={() => setStep('location')} 
              />
            )}
            
            {step === 'priority' && (
              <PriorityStep 
                onNext={(prio) => { updateOrder({ priority: prio }); setStep('loading'); }} 
                onBack={() => setStep('battery')} 
              />
            )}

            {step === 'loading' && (
              <LoadingStep 
                orderData={orderData} 
                onComplete={(updates) => { updateOrder(updates); setStep('pre-checkout'); }} 
              />
            )}

            {step === 'pre-checkout' && (
              <PreCheckoutStep 
                orderData={orderData}
                onConfirm={() => setStep('checkout')}
                onEditLocation={() => setStep('location')}
                onEditVehicle={() => setStep('battery')}
                onUpdateOrder={updateOrder}
              />
            )}

            {step === 'checkout' && (
              <CheckoutStep 
                orderData={orderData}
                onNext={(updates) => { updateOrder(updates); setStep('payment'); }}
                onBack={() => setStep('pre-checkout')}
              />
            )}

            {step === 'payment' && (
              <PaymentStep 
                orderData={orderData}
                onNext={(finalOrder) => { updateOrder(finalOrder); setStep('success'); }}
                onBack={() => setStep('checkout')}
              />
            )}

            {step === 'success' && (
              <SuccessStep 
                orderData={orderData}
                onReset={resetApp}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      {step === 'home' && <AboutSection />}
      {step === 'home' && <Footer />}
    </div>
  );
}

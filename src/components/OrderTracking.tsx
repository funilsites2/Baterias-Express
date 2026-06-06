import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { SuccessStep } from './CheckoutSteps';
import { OrderData } from '../types';
import { Header } from './Header';

export function OrderTracking() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      if (!id) return;
      try {
        const docRef = doc(db, 'orders', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setOrder({ ...docSnap.data(), id: docSnap.id } as OrderData);
        } else {
          console.error("Order not found");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center font-sans">
        <p className="text-gray-500 font-medium">Carregando detalhes do pedido...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center font-sans p-4">
        <p className="text-gray-500 mb-4 text-center">Pedido não encontrado.</p>
        <button onClick={() => navigate('/client')} className="bg-black text-white px-6 py-2 rounded-xl">
          Voltar
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <main className="flex-1 w-full flex flex-col bg-gray-50 pb-0">
        <SuccessStep 
          orderData={order} 
          onReset={() => navigate('/client')} 
        />
      </main>
    </div>
  );
}

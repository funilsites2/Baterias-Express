import React, { useState, useEffect } from 'react';
import { ChevronLeft, LogOut, Package, Clock, BatteryCharging } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { OrderData } from '../types';

export function ClientDashboard() {
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const phone = localStorage.getItem('clientPhone');

  useEffect(() => {
    if (!phone) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const q = query(
          collection(db, 'orders'),
          where('customerPhone', '==', phone),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const fetched = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as OrderData));
        setOrders(fetched);
      } catch (err) {
        console.error("Error fetching orders: ", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [phone, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('clientPhone');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-black text-white p-4 md:px-8 flex items-center justify-between sticky top-0 z-10 shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="hover:bg-gray-800 p-2 rounded-full transition">
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-xl font-bold tracking-tight">Meu Histórico</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium hidden sm:inline-block">Olá, {phone}</span>
          <button onClick={handleLogout} className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition" title="Sair">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-4 md:p-8 space-y-6">
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-black mb-1">Seus Pedidos</h2>
          <p className="text-sm text-gray-500 mb-6">Acompanhe e visualize o histórico das suas baterias compradas.</p>
          
          {loading ? (
             <div className="text-center py-12 text-gray-500">
                <Clock className="mx-auto mb-2 opacity-50" size={32} />
                <p>Carregando histórico...</p>
             </div>
          ) : orders.length === 0 ? (
             <div className="text-center py-12 text-gray-500">
                <Package className="mx-auto mb-2 opacity-50" size={32} />
                <p>Nenhum pedido encontrado para o número {phone}.</p>
                <button onClick={() => navigate('/')} className="mt-4 bg-black text-white px-6 py-2 rounded-xl font-medium tracking-wide">
                  Pedir uma bateria agora
                </button>
             </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div 
                  key={order.id} 
                  onClick={() => navigate(`/order/${order.id}`)}
                  className="bg-gray-50 border border-gray-200 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-gray-100 hover:shadow-md transition-all active:scale-[0.99]"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-xl border border-gray-200 shrink-0">
                      <BatteryCharging size={24} className="text-black" />
                    </div>
                    <div>
                      <h3 className="font-bold text-black">{order.productSelected}</h3>
                      <p className="text-xs text-gray-500 mb-1">Pedido #{order.id?.slice(0,8) || '...'} • {order.location}</p>
                      
                      {order.status === 'completed' ? (
                        <span className="inline-flex text-[10px] uppercase font-bold bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Finalizado</span>
                      ) : (
                        <span className="inline-flex text-[10px] uppercase font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">Em Andamento</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right flex md:flex-col justify-between items-end gap-2 md:gap-0">
                     <span className="font-bold text-black block">R$ {order.priceDiscount},00</span>
                     <span className="text-xs text-gray-500 line-through">R$ {order.priceOriginal},00</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

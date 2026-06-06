import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Bike, MapPin, CheckCircle2, ChevronLeft, Navigation2, ShoppingBag, List, Plus, Trash2 } from 'lucide-react';
import { OrderData } from '../types';
import { db } from '../lib/firebase';
import { collection, query, onSnapshot, doc, updateDoc, serverTimestamp, setDoc, deleteDoc } from 'firebase/firestore';
import { auth } from '../lib/firebase';

interface Product {
  id?: string;
  brand: string;
  model: string;
  amp: string;
  grossValue: string;
  exchangeValue: string;
}

export function AdminDashboard() {
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [tracking, setTracking] = useState(false);
  const [activeTab, setActiveTab] = useState<'orders'|'products'>('orders');
  const watchId = useRef<number | null>(null);
  const navigate = useNavigate();

  // Product form
  const [newBrand, setNewBrand] = useState('');
  const [newModel, setNewModel] = useState('');
  const [newAmp, setNewAmp] = useState('');
  const [newGross, setNewGross] = useState('');
  const [newExchange, setNewExchange] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'orders'));
    const unsub = onSnapshot(q, (snapshot) => {
      const fetchedOrders = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as OrderData));
      // Local sort by createdAt descending
      fetchedOrders.sort((a, b) => ((b as any).createdAt?.toMillis?.() || 0) - ((a as any).createdAt?.toMillis?.() || 0));
      setOrders(fetchedOrders);
    });

    const qProducts = query(collection(db, 'products'));
    const unsubProducts = onSnapshot(qProducts, (snapshot) => {
      const fetchedProducts = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as Product));
      setProducts(fetchedProducts);
    });

    return () => { unsub(); unsubProducts(); };
  }, []);

  useEffect(() => {
    if (tracking) {
      if ('geolocation' in navigator) {
        watchId.current = navigator.geolocation.watchPosition(async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          
          // Update location for all "en_route" orders
          const activeOrders = orders.filter(o => o.status === 'en_route');
          for (const order of activeOrders) {
            if (order.id) {
              await updateDoc(doc(db, 'orders', order.id), {
                partnerLocation: { lat, lng }
              });
            }
          }
        }, (err) => {
          console.error('GPS error:', err);
          alert('Erro ao acessar o GPS.');
          setTracking(false);
        }, { enableHighAccuracy: true });
      } else {
        alert('Seu navegador não suporta GPS.');
        setTracking(false);
      }
    } else {
      if (watchId.current !== null) {
        navigator.geolocation.clearWatch(watchId.current);
        watchId.current = null;
      }
    }
    return () => {
      if (watchId.current !== null) {
        navigator.geolocation.clearWatch(watchId.current);
      }
    };
  }, [tracking, orders]);

  const updateStatus = async (id: string, newStatus: any) => {
    try {
      await updateDoc(doc(db, 'orders', id), {
        status: newStatus,
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      console.error(err);
      alert('Erro ao atualizar status.');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrand || !newModel || !newAmp || !newGross || !newExchange) return;
    
    try {
      const newDoc = doc(collection(db, 'products'));
      await setDoc(newDoc, {
        brand: newBrand,
        model: newModel,
        amp: newAmp,
        grossValue: newGross,
        exchangeValue: newExchange,
        partnerId: auth.currentUser?.uid || 'anonymous',
        createdAt: serverTimestamp()
      });
      setNewBrand('');
      setNewModel('');
      setNewAmp('');
      setNewGross('');
      setNewExchange('');
    } catch (err) {
      console.error(err);
      alert('Erro ao adicionar produto.');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (err) {
      console.error(err);
      alert('Erro ao excluir produto.');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-black p-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-200 pb-4 gap-4">
          <div>
            <h1 className="text-2xl font-black text-black">Painel de Entregas (Lojista)</h1>
            <p className="text-gray-500 text-sm">Gerencie os pedidos e seus produtos.</p>
          </div>
          <div className="flex items-center gap-4">
            {activeTab === 'orders' && (
              <button 
                onClick={() => setTracking(!tracking)} 
                className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full transition ${tracking ? 'bg-black text-white shadow-lg' : 'bg-gray-200 text-gray-500 hover:bg-gray-300'}`}
              >
                <Navigation2 size={16} className={tracking ? "animate-pulse" : ""} />
                {tracking ? 'GPS Ativo (Transmitindo)' : 'Ativar Meu GPS'}
              </button>
            )}
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-500 hover:text-black transition text-sm">
              <ChevronLeft size={16} /> Sair
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 border-b border-gray-800 pb-2">
          <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 font-bold text-sm rounded-xl transition ${activeTab === 'orders' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-800 hover:text-white'}`}>
            <List size={16} className="inline-block mr-2" />
            Pedidos Recebidos
          </button>
          <button onClick={() => setActiveTab('products')} className={`px-4 py-2 font-bold text-sm rounded-xl transition ${activeTab === 'products' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-800 hover:text-white'}`}>
            <ShoppingBag size={16} className="inline-block mr-2" />
            Meus Produtos
          </button>
        </div>

        {activeTab === 'orders' ? (
          orders.length === 0 ? (
            <div className="bg-gray-100 border border-gray-200 rounded-3xl p-12 text-center text-gray-500">
              Nenhum pedido recebido ainda.
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o, i) => (
                <div key={i} className="bg-gray-100 border border-gray-200 rounded-3xl p-6 flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                       <span className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                         {o.id}
                       </span>
                       <span className="text-sm font-bold text-black max-w-[200px] truncate">{o.productSelected}</span>
                    </div>
                    <div>
                       <h3 className="text-lg font-bold">{o.customerName} - {o.customerPhone}</h3>
                       <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                          <MapPin size={14} className="text-black" /> {o.location}
                       </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 pt-3 border-t border-gray-200">
                       <span>PIX Sinal: <strong className="text-black">R$ {o.paidNowAmount},00</strong></span>
                       <span>Restante: <strong className="text-black">R$ {o.remainingDeliveryAmount},00</strong></span>
                       <span>Carro: <strong>{o.customerCar}</strong></span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 shrink-0 md:w-56">
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Atualizar Status Cliente</span>
                    <button 
                      onClick={() => updateStatus(o.id!, 'preparing')}
                      className={`text-left text-xs font-bold py-3 px-4 rounded-xl flex items-center gap-3 transition ${o.status === 'preparing' ? 'bg-black text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-500'}`}
                    >
                      <Package size={16} /> Preparando Bateria
                    </button>
                    <button 
                      onClick={() => updateStatus(o.id!, 'en_route')}
                      className={`text-left text-xs font-bold py-3 px-4 rounded-xl flex items-center gap-3 transition ${o.status === 'en_route' ? 'bg-black text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-500'}`}
                    >
                      <Bike size={16} /> Técnico a Caminho
                    </button>
                    <button 
                      onClick={() => updateStatus(o.id!, 'arrived')}
                      className={`text-left text-xs font-bold py-3 px-4 rounded-xl flex items-center gap-3 transition ${o.status === 'arrived' ? 'bg-black text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-500'}`}
                    >
                      <CheckCircle2 size={16} /> Chegando no Local
                    </button>
                    <button 
                      onClick={() => updateStatus(o.id!, 'completed')}
                      className={`text-left text-xs font-bold py-3 px-4 rounded-xl flex items-center gap-3 transition ${o.status === 'completed' ? 'bg-black text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-500'}`}
                    >
                      <CheckCircle2 size={16} /> Entrega Feita
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="space-y-6">
            <div className="bg-gray-100 border border-gray-200 rounded-3xl p-6">
              <h2 className="text-xl font-bold text-black mb-4">Cadastrar Novo Produto</h2>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Marca</label>
                  <input type="text" value={newBrand} onChange={e => setNewBrand(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-sm" placeholder="ex: Moura" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Modelo</label>
                  <input type="text" value={newModel} onChange={e => setNewModel(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-sm" placeholder="ex: M60AD" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Amperagem</label>
                  <input type="text" value={newAmp} onChange={e => setNewAmp(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-sm" placeholder="ex: 60Ah" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Val. Bruto (R$)</label>
                  <input type="number" value={newGross} onChange={e => setNewGross(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-sm" placeholder="450" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Val. c/ Troca</label>
                  <input type="number" value={newExchange} onChange={e => setNewExchange(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-sm" placeholder="380" />
                </div>
                <div className="lg:col-span-5 flex justify-end mt-2">
                  <button type="submit" className="bg-black hover:bg-gray-900 text-white font-bold py-2 px-6 rounded-lg transition flex items-center gap-2">
                    <Plus size={16} /> Adicionar
                  </button>
                </div>
              </form>
            </div>

            <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-100 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Marca</th>
                    <th className="px-6 py-4">Modelo</th>
                    <th className="px-6 py-4">Amperagem</th>
                    <th className="px-6 py-4">Valor Bruto</th>
                    <th className="px-6 py-4">Valor c/ Troca</th>
                    <th className="px-6 py-4 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-gray-500">Nenhum produto cadastrado.</td>
                    </tr>
                  ) : (
                    products.map((p) => (
                      <tr key={p.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold text-black">{p.brand}</td>
                        <td className="px-6 py-4">{p.model}</td>
                        <td className="px-6 py-4">{p.amp}</td>
                        <td className="px-6 py-4">R$ {p.grossValue},00</td>
                        <td className="px-6 py-4 font-bold text-[#EFA00B]">R$ {p.exchangeValue},00</td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => handleDeleteProduct(p.id!)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


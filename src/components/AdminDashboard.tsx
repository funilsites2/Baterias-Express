import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Bike, MapPin, CheckCircle2, ChevronLeft, Navigation2, ShoppingBag, List, Plus, Trash2, BarChart3, TrendingUp } from 'lucide-react';
import { OrderData } from '../types';
import { db } from '../lib/firebase';
import { collection, query, onSnapshot, doc, updateDoc, serverTimestamp, setDoc, deleteDoc } from 'firebase/firestore';
import { auth } from '../lib/firebase';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, 
  endOfMonth, startOfYear, endOfYear, isWithinInterval, format, parseISO
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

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
  const [activeTab, setActiveTab] = useState<'orders'|'products'|'sales'>('orders');
  const [ordersStatusFilter, setOrdersStatusFilter] = useState<'all'|'preparing'|'en_route'|'completed'>('all');
  const [salesFilter, setSalesFilter] = useState<'day'|'week'|'month'|'year'|'custom'>('month');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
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

  const salesData = useMemo(() => {
    const now = new Date();
    let startDate: Date;
    let endDate: Date;

    switch (salesFilter) {
      case 'day':
        startDate = startOfDay(now);
        endDate = endOfDay(now);
        break;
      case 'week':
        startDate = startOfWeek(now, { weekStartsOn: 1 });
        endDate = endOfWeek(now, { weekStartsOn: 1 });
        break;
      case 'month':
        startDate = startOfMonth(now);
        endDate = endOfMonth(now);
        break;
      case 'year':
        startDate = startOfYear(now);
        endDate = endOfYear(now);
        break;
      case 'custom':
        if (customStartDate && customEndDate) {
          startDate = startOfDay(parseISO(customStartDate));
          endDate = endOfDay(parseISO(customEndDate));
        } else {
          // Fallback to month if custom dates not fully selected
          startDate = startOfMonth(now);
          endDate = endOfMonth(now);
        }
        break;
      default:
        startDate = startOfMonth(now);
        endDate = endOfMonth(now);
    }

    const filteredOrders = orders.filter(o => {
      // Consider only completed orders or any order? Usually sales means completed, but let's count all or just completed
      // if (o.status !== 'completed') return false; 
      // User normally expects all orders with a value, or only completed. Let's include all non-cancelled, but we don't have cancelled. Let's include all.
      
      const orderDate = (o as any).createdAt?.toDate?.();
      if (!orderDate) return false;
      return isWithinInterval(orderDate, { start: startDate, end: endDate });
    });

    // Group by day or month depending on filter
    const grouped: Record<string, number> = {};
    const groupedOrdersCount: Record<string, number> = {};

    filteredOrders.forEach(o => {
      const orderDate = (o as any).createdAt?.toDate?.() as Date;
      let formatStr = 'dd/MM';
      if (salesFilter === 'year') formatStr = 'MMM/yy';
      if (salesFilter === 'day') formatStr = 'HH:mm';
      
      const key = format(orderDate, formatStr, { locale: ptBR });
      const value = (parseInt(o.paidNowAmount || '0') || 0) + (parseInt(o.remainingDeliveryAmount || '0') || 0);
      
      if (!grouped[key]) {
        grouped[key] = 0;
        groupedOrdersCount[key] = 0;
      }
      grouped[key] += value;
      groupedOrdersCount[key] += 1;
    });

    // Create sorted array
    // Since dates might be out of order in object keys based on format, we actually should 
    // sort based on the original date... but for simplicity we can just return what we have (orders are fetched sorted backwards)
    // Actually, it's better to sort the array chronologically.
    const sortedEntries = Object.entries(grouped).sort((a,b) => {
        // We'll trust the order of filteredOrders reversed since they are descending
        return 1;
    });

    // To properly sort, let's just reverse the filteredOrders at the start or build the object chronologically
    // filteredOrders is descending
    const chronologicalOrders = [...filteredOrders].reverse();
    
    const chronoGrouped: Record<string, { total: number, count: number }> = {};
    chronologicalOrders.forEach(o => {
      const orderDate = (o as any).createdAt?.toDate?.() as Date;
      let formatStr = 'dd/MM';
      if (salesFilter === 'year') formatStr = 'MMM/yy';
      if (salesFilter === 'day') formatStr = 'HH:mm';
      
      const key = format(orderDate, formatStr, { locale: ptBR });
      const value = (parseInt(o.paidNowAmount || '0') || 0) + (parseInt(o.remainingDeliveryAmount || '0') || 0);
      
      if (!chronoGrouped[key]) {
        chronoGrouped[key] = { total: 0, count: 0 };
      }
      chronoGrouped[key].total += value;
      chronoGrouped[key].count += 1;
    });

    return {
       chartData: Object.entries(chronoGrouped).map(([date, data]) => ({ date, total: data.total, vendas: data.count })),
       totalRevenue: Object.values(chronoGrouped).reduce((sum, item) => sum + item.total, 0),
       totalOrders: filteredOrders.length
    };
  }, [orders, salesFilter, customStartDate, customEndDate]);

  const filteredOrdersForTab = useMemo(() => {
    if (ordersStatusFilter === 'all') return orders;
    return orders.filter(o => o.status === ordersStatusFilter);
  }, [orders, ordersStatusFilter]);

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
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-800 pb-4 gap-4">
          <div>
            <div className="mb-6">
              <img src="https://i.imgur.com/0hKmcu5.png" alt="Baterias Express" className="h-20 object-contain" />
            </div>
            <h1 className="text-2xl font-black text-white">Painel de Entregas (Lojista)</h1>
            <p className="text-gray-400 text-sm">Gerencie os pedidos e seus produtos.</p>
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

        <div className="flex items-center gap-2 border-b border-gray-800 pb-2 overflow-x-auto whitespace-nowrap">
          <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 font-bold text-sm rounded-xl transition ${activeTab === 'orders' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-800 hover:text-white'}`}>
            <List size={16} className="inline-block mr-2" />
            Pedidos Recebidos
          </button>
          <button onClick={() => setActiveTab('products')} className={`px-4 py-2 font-bold text-sm rounded-xl transition ${activeTab === 'products' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-800 hover:text-white'}`}>
            <ShoppingBag size={16} className="inline-block mr-2" />
            Meus Produtos
          </button>
          <button onClick={() => setActiveTab('sales')} className={`px-4 py-2 font-bold text-sm rounded-xl transition ${activeTab === 'sales' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-800 hover:text-white'}`}>
            <BarChart3 size={16} className="inline-block mr-2" />
            Gráfico de Vendas
          </button>
        </div>

        {activeTab === 'orders' ? (
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
              <h2 className="text-xl font-bold">Pedidos</h2>
              <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap w-full md:w-auto">
                <span className="text-sm text-gray-500 font-bold">Filtrar:</span>
                <select 
                  value={ordersStatusFilter}
                  onChange={e => setOrdersStatusFilter(e.target.value as any)}
                  className="bg-gray-100 border-none text-sm font-bold text-black py-2 px-4 rounded-xl focus:ring-0 cursor-pointer"
                >
                  <option value="all">Todos</option>
                  <option value="preparing">Preparando</option>
                  <option value="en_route">Técnico a Caminho</option>
                  <option value="completed">Entregues</option>
                </select>
              </div>
            </div>
            
            {filteredOrdersForTab.length === 0 ? (
              <div className="bg-gray-100 border border-gray-200 rounded-3xl p-12 text-center text-gray-500">
                Nenhum pedido encontrado.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredOrdersForTab.map((o, i) => (
                  <div key={i} className="bg-white border border-gray-200 rounded-3xl p-5 flex flex-col gap-4 shadow-sm max-w-sm">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                         <span className="bg-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                           ID: {o.id?.slice(0, 5)}
                         </span>
                         <span className="text-sm font-bold text-black max-w-[150px] truncate">{o.productSelected}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => updateStatus(o.id!, 'preparing')}
                          className={`text-[10px] font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition border ${o.status === 'preparing' ? 'bg-red-500 text-white border-red-500 shadow' : 'bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-600'}`}
                        >
                          <Package size={14} className="shrink-0" /> Preparando
                        </button>
                        <button 
                          onClick={() => updateStatus(o.id!, 'en_route')}
                          className={`text-[10px] font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition border ${o.status === 'en_route' ? 'bg-orange-500 text-white border-orange-500 shadow' : 'bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-600'}`}
                        >
                          <Bike size={14} className="shrink-0" /> Caminho
                        </button>
                        <button 
                          onClick={() => updateStatus(o.id!, 'arrived')}
                          className={`text-[10px] font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition border ${o.status === 'arrived' ? 'bg-blue-500 text-white border-blue-500 shadow' : 'bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-600'}`}
                        >
                          <Navigation2 size={14} className="shrink-0" /> Chegando
                        </button>
                        <button 
                          onClick={() => updateStatus(o.id!, 'completed')}
                          className={`text-[10px] font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition border ${o.status === 'completed' ? 'bg-green-500 text-white border-green-500 shadow' : 'bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-600'}`}
                        >
                          <CheckCircle2 size={14} className="shrink-0" /> Entregue
                        </button>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100">
                       <h3 className="text-sm font-bold text-black">{o.customerName}</h3>
                       <p className="text-xs font-medium text-gray-600 mb-2">{o.customerPhone}</p>
                       <p className="text-xs text-gray-500 flex items-start gap-1.5">
                          <MapPin size={14} className="text-gray-400 shrink-0 mt-0.5" /> 
                          <span className="leading-tight">{o.location}</span>
                       </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 pt-3 border-t border-gray-100">
                       <div className="flex flex-col">
                         <span className="text-[10px] font-bold uppercase tracking-wider mb-0.5 text-gray-400">PIX Sinal</span>
                         <strong className="text-black text-sm">R$ {o.paidNowAmount},00</strong>
                       </div>
                       <div className="flex flex-col border-l border-gray-100 pl-4">
                         <span className="text-[10px] font-bold uppercase tracking-wider mb-0.5 text-[#EFA00B]">Restante</span>
                         <strong className="text-[#EFA00B] text-sm">R$ {o.remainingDeliveryAmount},00</strong>
                       </div>
                       <div className="flex flex-col col-span-2 pt-3 border-t border-gray-50">
                         <span className="text-[10px] font-bold uppercase tracking-wider mb-1 text-gray-400">Carro do Cliente</span>
                         <strong className="text-black text-sm">{o.customerCar}</strong>
                       </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
          </div>
        ) : activeTab === 'products' ? (
          <div className="space-y-6">
            <div className="bg-gray-100 border border-gray-200 rounded-3xl p-6">
              <h2 className="text-xl font-bold text-black mb-4">Cadastrar Novo Produto</h2>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Marca</label>
                  <input type="text" value={newBrand} onChange={e => setNewBrand(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-base" placeholder="ex: Moura" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Modelo</label>
                  <input type="text" value={newModel} onChange={e => setNewModel(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-base" placeholder="ex: M60AD" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Amperagem</label>
                  <input type="text" value={newAmp} onChange={e => setNewAmp(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-base" placeholder="ex: 60Ah" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Val. Bruto (R$)</label>
                  <input type="number" value={newGross} onChange={e => setNewGross(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-base" placeholder="450" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Val. c/ Troca</label>
                  <input type="number" value={newExchange} onChange={e => setNewExchange(e.target.value)} required className="w-full bg-white border border-gray-300 text-black py-2 px-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none text-base" placeholder="380" />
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
        ) : (
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
                <div>
                  <h2 className="text-xl font-bold text-black flex items-center gap-2">
                    <TrendingUp size={20} className="text-[#EFA00B]" /> 
                    Desempenho de Vendas
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {salesData.totalOrders} pedidos • R$ {salesData.totalRevenue},00
                  </p>
                </div>
                
                <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-2 md:pb-0">
                  <select 
                    value={salesFilter}
                    onChange={e => setSalesFilter(e.target.value as any)}
                    className="bg-gray-100 border-none text-sm font-bold text-black py-2 px-4 rounded-xl focus:ring-0"
                  >
                    <option value="day">Hoje</option>
                    <option value="week">Esta Semana</option>
                    <option value="month">Este Mês</option>
                    <option value="year">Este Ano</option>
                    <option value="custom">Personalizado</option>
                  </select>

                  {salesFilter === 'custom' && (
                    <div className="flex items-center gap-2">
                       <input 
                         type="date" 
                         value={customStartDate} 
                         onChange={e => setCustomStartDate(e.target.value)}
                         className="bg-gray-100 border-none text-sm font-medium text-black py-2 px-3 rounded-xl focus:ring-0" 
                       />
                       <span className="text-gray-400">até</span>
                       <input 
                         type="date" 
                         value={customEndDate} 
                         onChange={e => setCustomEndDate(e.target.value)}
                         className="bg-gray-100 border-none text-sm font-medium text-black py-2 px-3 rounded-xl focus:ring-0" 
                       />
                    </div>
                  )}
                </div>
              </div>

              <div className="h-[400px] w-full">
                {salesData.chartData.length === 0 ? (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 font-medium">
                    Nenhum dado de venda para o período selecionado.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salesData.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} tickFormatter={(val) => `R$${val}`} />
                      <Tooltip 
                        cursor={{ fill: '#f9fafb' }}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                        formatter={(value: any, name: any) => [name === 'total' ? `R$ ${value},00` : value, name === 'total' ? 'Receita' : 'Pedidos']}
                        labelStyle={{ fontWeight: 'bold', color: '#111827', marginBottom: '4px' }}
                      />
                      <Bar dataKey="total" fill="#111827" radius={[4, 4, 0, 0]} maxBarSize={50} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


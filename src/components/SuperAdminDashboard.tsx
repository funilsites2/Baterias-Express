import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Bike, MapPin, Store, ChevronLeft, ShieldCheck, Users, Search, Plus } from 'lucide-react';
import { OrderData } from '../types';
import { db } from '../lib/firebase';
import { collection, query, onSnapshot, doc, updateDoc, serverTimestamp, getDocs, addDoc } from 'firebase/firestore';

export function SuperAdminDashboard() {
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [partners, setPartners] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'orders' | 'partners'>('orders');
  const [showAddPartner, setShowAddPartner] = useState(false);
  const [newPartner, setNewPartner] = useState({ name: '', region: '', email: '' });
  const navigate = useNavigate();

  useEffect(() => {
    // Escuta de pedidos global
    const qOrders = query(collection(db, 'orders'));
    const unsubOrders = onSnapshot(qOrders, (snapshot) => {
      const fetchedOrders = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as OrderData));
      fetchedOrders.sort((a, b) => ((b as any).createdAt?.toMillis?.() || 0) - ((a as any).createdAt?.toMillis?.() || 0));
      setOrders(fetchedOrders);
    });

    // Escuta de parceiros
    const qPartners = query(collection(db, 'partners'));
    const unsubPartners = onSnapshot(qPartners, (snapshot) => {
      const fetchedPartners = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
      setPartners(fetchedPartners);
    });

    return () => {
      unsubOrders();
      unsubPartners();
    };
  }, []);

  const handleCreatePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'partners'), {
        ...newPartner,
        status: 'active',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setShowAddPartner(false);
      setNewPartner({ name: '', region: '', email: '' });
      alert('Parceiro adicionado com sucesso!');
    } catch (err) {
      console.error(err);
      alert('Erro ao adicionar parceiro.');
    }
  };

  const togglePartnerStatus = async (id: string, currentStatus: string) => {
    try {
      await updateDoc(doc(db, 'partners', id), {
        status: currentStatus === 'active' ? 'inactive' : 'active',
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      console.error(err);
      alert('Erro ao atualizar parceiro.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black p-4 md:p-8 font-sans selection:bg-black selection:text-white pb-32">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-gray-200 pb-4 gap-4">
          <div>
            <div className="mb-6">
              <img src="https://i.imgur.com/PwL8OX4.png" alt="Baterias Express" className="h-20 object-contain" />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck size={24} className="text-black" />
              <h1 className="text-2xl font-black text-black">Painel Super Admin</h1>
            </div>
            <p className="text-gray-500 text-sm">Gestão global de pedidos e lojistas parceiros.</p>
          </div>
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-500 hover:text-black transition text-sm">
            <ChevronLeft size={16} /> Voltar ao App
          </button>
        </div>

        <div className="flex gap-4 border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`pb-3 text-sm font-bold transition ${activeTab === 'orders' ? 'border-b-2 border-black text-black' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Pedidos em Tempo Real
          </button>
          <button 
             onClick={() => setActiveTab('partners')}
             className={`pb-3 text-sm font-bold transition flex items-center gap-2 ${activeTab === 'partners' ? 'border-b-2 border-black text-black' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Lojistas Parceiros
          </button>
        </div>

        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-12 text-gray-400 bg-white rounded-3xl border border-gray-200">
                <Package size={48} className="mx-auto mb-4 opacity-50" />
                <p>Nenhum pedido recebido ainda.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {orders.map((o) => (
                  <div key={o.id} className="bg-white border border-gray-200 p-5 rounded-3xl flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 block mb-1">Pedido #{o.id?.substring(0, 6)}</span>
                          <span className="bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                            {o.status}
                          </span>
                        </div>
                        <span className="text-sm font-black text-black">R$ {o.totalAmount}</span>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin size={14} className="text-gray-400" />
                          <span className="text-black font-medium">{o.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Store size={14} className="text-gray-400" />
                          <span className="text-gray-600">Parceiro: <strong className="text-black">{o.partnerName || 'Automático'}</strong></span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                           <Bike size={14} className="text-gray-400" />
                           <span className="text-gray-600">Bateria: {o.batteryAmperage} {o.batteryType}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'partners' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-black text-lg">Parceiros Cadastrados</h2>
              <button 
                onClick={() => setShowAddPartner(!showAddPartner)}
                className="bg-black text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition hover:bg-gray-900 shadow-sm"
              >
                <Plus size={16} /> Adicionar Parceiro
              </button>
            </div>

            {showAddPartner && (
              <form onSubmit={handleCreatePartner} className="bg-white p-6 rounded-3xl border border-gray-200 space-y-4">
                <h3 className="font-bold text-black mb-4">Novo Lojista</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input required value={newPartner.name} onChange={e => setNewPartner({...newPartner, name: e.target.value})} placeholder="Nome da Loja" className="bg-gray-100 border-none text-black py-3 px-4 rounded-xl focus:ring-2 focus:ring-black outline-none" />
                  <input required value={newPartner.region} onChange={e => setNewPartner({...newPartner, region: e.target.value})} placeholder="Região (ex: Plano Piloto)" className="bg-gray-100 border-none text-black py-3 px-4 rounded-xl focus:ring-2 focus:ring-black outline-none" />
                  <input required type="email" value={newPartner.email} onChange={e => setNewPartner({...newPartner, email: e.target.value})} placeholder="E-mail de acesso" className="bg-gray-100 border-none text-black py-3 px-4 rounded-xl focus:ring-2 focus:ring-black outline-none" />
                </div>
                <button type="submit" className="bg-black text-white px-6 py-3 rounded-xl font-bold shadow-sm">Salvar Parceiro</button>
              </form>
            )}

            <div className="bg-white overflow-hidden rounded-3xl border border-gray-200">
               <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-gray-50 border-b border-gray-200">
                     <tr>
                        <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs">Loja</th>
                        <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs">Região</th>
                        <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs">Contato/Email</th>
                        <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs">Status</th>
                        <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs">Ações</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                     {partners.length === 0 ? (
                        <tr>
                           <td colSpan={5} className="px-6 py-8 text-center text-gray-400">Nenhum parceiro cadastrado.</td>
                        </tr>
                     ) : (
                        partners.map(p => (
                           <tr key={p.id}>
                              <td className="px-6 py-4 font-bold text-black">{p.name}</td>
                              <td className="px-6 py-4 text-gray-600">{p.region}</td>
                              <td className="px-6 py-4 text-gray-600">{p.email}</td>
                              <td className="px-6 py-4">
                                <span className={`px-2 py-1 object-cover rounded-md text-[10px] uppercase font-bold tracking-wider ${p.status === 'active' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                  {p.status === 'active' ? 'Ativo' : 'Inativo'}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <button 
                                  onClick={() => togglePartnerStatus(p.id, p.status)}
                                  className="text-xs font-bold text-gray-500 hover:text-black underline"
                                >
                                  {p.status === 'active' ? 'Desativar' : 'Ativar'}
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

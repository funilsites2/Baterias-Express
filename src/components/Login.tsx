import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, LogIn, UserPlus } from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [roleMode, setRoleMode] = useState<'client' | 'partner' | 'superadmin'>('client');
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const provider = new GoogleAuthProvider();
      const userCred = await signInWithPopup(auth, provider);
      
      const roleSnap = await getDoc(doc(db, 'userRoles', userCred.user.uid));
      let role = roleMode;

      // Automatically make studiokasar superadmin
      if (userCred.user.email === 'estudiokasar@gmail.com') {
        role = 'superadmin';
        await setDoc(doc(db, 'userRoles', userCred.user.uid), {
          role: 'superadmin',
          email: userCred.user.email
        });
      } else if (!roleSnap.exists()) {
        // If registering, set appropriate role, otherwise default to client/what they selected
        if (roleMode === 'partner') {
          role = 'partner';
        } else {
          role = 'client';
        }
        await setDoc(doc(db, 'userRoles', userCred.user.uid), {
          role: role,
          email: userCred.user.email
        });
      } else {
        role = roleSnap.data().role;
      }
      
      if (role === 'superadmin') {
        navigate('/superadmin');
      } else if (role === 'partner') {
        navigate('/partner');
      } else {
        navigate('/client');
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao entrar com Google.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (roleMode === 'client') {
        if (phone.length < 10) throw new Error('Telefone inválido');
        // Simulate client login storing the phone number
        localStorage.setItem('clientPhone', phone);
        navigate('/client');
        return;
      }

      if (!auth) throw new Error('Auth not initialized');

      if (isRegistering && roleMode === 'partner') {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        
        let initialRole = 'partner';
        if (userCred.user.email === 'estudiokasar@gmail.com') {
          initialRole = 'superadmin';
        }

        await setDoc(doc(db, 'userRoles', userCred.user.uid), {
          role: initialRole,
          email: userCred.user.email
        });
        
        if (initialRole === 'superadmin') {
          navigate('/superadmin');
        } else {
          navigate('/partner');
        }
      } else {
        const userCred = await signInWithEmailAndPassword(auth, email, password);
        const roleSnap = await getDoc(doc(db, 'userRoles', userCred.user.uid));
        let role = roleMode;

        if (userCred.user.email === 'estudiokasar@gmail.com') {
          role = 'superadmin';
          await setDoc(doc(db, 'userRoles', userCred.user.uid), {
            role: 'superadmin',
            email: userCred.user.email
          });
        } else if (roleSnap.exists()) {
          role = roleSnap.data().role;
        }
        
        if (role === 'superadmin') {
          navigate('/superadmin');
        } else {
          navigate('/partner');
        }
      }
    } catch (err: any) {
      setError(err.message || (isRegistering ? 'Erro ao criar conta.' : 'Erro ao fazer login.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-gray-200">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => navigate('/')} className="text-gray-500 hover:text-black transition flex items-center gap-2">
            <ChevronLeft size={16} /> Voltar
          </button>
          <div className="bg-black text-white px-3 py-1 rounded-xl font-black text-sm uppercase tracking-tighter">
            Baterias Express
          </div>
        </div>

        <h1 className="text-2xl font-black text-black mb-2">
          {roleMode === 'client' ? 'Acesse sua Conta' : (isRegistering ? 'Criar Conta de Lojista' : 'Acesso Restrito')}
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          {roleMode === 'client' 
            ? 'Acompanhe seu histórico de pedidos de baterias de forma rápida usando seu WhatsApp.' 
            : (isRegistering ? 'Cadastre-se para gerenciar seus produtos e pedidos.' : 'Seja bem-vindo. Faça login para acessar o painel de parceiro ou administrador.')}
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-200 text-red-600 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {roleMode === 'client' ? (
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 pl-1">WhatsApp</label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full bg-gray-100 border border-gray-200 text-black py-3 px-4 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition text-base" 
                placeholder="(61) 99999-9999"
              />
            </div>
          ) : (
            <>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 pl-1">E-mail</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-gray-100 border border-gray-200 text-black py-3 px-4 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition text-base" 
                  placeholder="Digite seu e-mail"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 pl-1">Senha</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-gray-100 border border-gray-200 text-black py-3 px-4 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition text-base" 
                  placeholder="Digite sua senha"
                />
              </div>
            </>
          )}

          <div className="flex flex-wrap items-center gap-4 py-2">
             <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
               <input type="radio" checked={roleMode === 'client'} onChange={() => { setRoleMode('client'); setIsRegistering(false); }} className="accent-black" /> Cliente
             </label>
             <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
               <input type="radio" checked={roleMode === 'partner'} onChange={() => setRoleMode('partner')} className="accent-black" /> Lojista
             </label>
             <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
               <input type="radio" checked={roleMode === 'superadmin'} onChange={() => { setRoleMode('superadmin'); setIsRegistering(false); }} className="accent-black" /> Super Admin
             </label>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-black hover:bg-gray-900 text-white py-4 rounded-xl font-bold transition flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-4"
          >
            {loading ? 'Aguarde...' : (isRegistering ? 'Criar Conta' : 'Acessar')} {isRegistering ? <UserPlus size={18} /> : <LogIn size={18} />}
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-400">ou</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full bg-white border border-gray-300 hover:bg-gray-50 text-black py-4 rounded-xl font-bold transition flex items-center justify-center gap-2 mb-4"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true" focusable="false">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"></path>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"></path>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"></path>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"></path>
            </svg>
            Entrar com Google
          </button>
        </form>

        {roleMode === 'partner' && (
          <div className="mt-6 text-center text-sm">
            {isRegistering ? (
              <p className="text-gray-500">
                Já tem uma conta? <button onClick={() => setIsRegistering(false)} className="text-black font-bold hover:underline">Fazer login</button>
              </p>
            ) : (
              <p className="text-gray-500">
                Ainda não é parceiro? <button onClick={() => setIsRegistering(true)} className="text-black font-bold hover:underline">Criar conta</button>
              </p>
            )}
          </div>
        )}

        <div className="mt-6 text-center text-xs text-gray-400">
          <p>Para o protótipo, insira seu telefone para acessar o histórico.</p>
        </div>
      </div>
    </div>
  );
}

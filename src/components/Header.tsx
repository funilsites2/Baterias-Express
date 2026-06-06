import { Globe, User, LogIn, Menu, X, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <header className={`sticky top-0 w-full bg-black text-white px-4 md:px-16 py-3 z-50 flex justify-center transition-transform duration-300 ${!isVisible ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
          <div className="flex items-center gap-8">
          <a href="/" className="hover:opacity-80 transition block w-32 md:w-40 shrink-0">
            <img src="https://i.imgur.com/0hKmcu5.png" alt="Baterias Express" className="w-full h-auto object-contain" />
          </a>
          <nav className="hidden lg:flex items-center gap-2 text-sm font-medium">
            <a href="/" className="hover:bg-gray-800 px-4 py-2 rounded-full transition">Início</a>
            <Link to="/login" className="hover:bg-gray-800 px-4 py-2 rounded-full transition">Área do Lojista</Link>
            <a href="tel:+5561999999999" className="hover:bg-gray-800 px-4 py-2 rounded-full transition">Contato</a>
          </nav>
        </div>
        <div className="flex items-center gap-1 md:gap-2 text-sm font-medium">
          <button className="hidden md:flex items-center gap-1.5 hover:bg-gray-800 px-3 py-2 rounded-full transition">
            <Globe size={16} /> PT-BR
          </button>
          <button className="hidden md:flex items-center hover:bg-gray-800 px-3 py-2 rounded-full transition">
            Ajuda
          </button>
          <Link to="/login" className="hover:bg-gray-800 px-3 py-2 rounded-full transition items-center gap-2 hidden md:flex">
            Fazer login
          </Link>
          
          <a href="tel:+55000000000" className="md:hidden bg-white text-black hover:bg-gray-200 px-4 py-2 rounded-full transition flex items-center gap-1.5 text-sm font-bold whitespace-nowrap">
            <Phone size={16} /> <span className="hidden xs:inline">Ligar</span>
          </a>

          <Link to="/login" className="bg-white text-black hover:bg-gray-200 px-4 py-2 rounded-full transition ml-2 hidden lg:flex">
            Cadastre-se
          </Link>
          <button 
            className="hidden md:flex lg:hidden ml-2 hover:bg-gray-800 p-2 rounded-full transition"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col w-full h-full lg:hidden">
          <div className="p-4 flex items-center justify-between border-b border-gray-100">
            <img src="https://i.imgur.com/PwL8OX4.png" alt="Baterias Express" className="w-32 object-contain" />
            <button 
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-black transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col p-6 space-y-6 flex-1 overflow-y-auto bg-white text-black text-lg font-medium">
            <a href="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gray-600 transition">Início</a>
            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gray-600 transition">Área do Lojista</Link>
            <a href="tel:+5561999999999" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gray-600 transition">Contato</a>
            <div className="h-px bg-gray-100 w-full my-2"></div>
            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gray-600 transition">
              Acesso Lojista / Admin
            </Link>
            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="bg-black text-white text-center py-4 rounded-xl font-medium mt-4">
              Faça login
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

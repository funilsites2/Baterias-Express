export function Footer() {
  return (
    <footer className="w-full bg-black text-sm text-gray-300 relative overflow-hidden">
      {/* Background Image with Black Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://newr7-r7-prod.web.arc-cdn.net/resizer/v2/3DULRC37YNGYFGVXDMIE2V5OEY.jpg?auth=10a09f51b7bbed3d934e0bba5ab328102145ad77fa5f2d6f2dabb705d69f8256&width=5000&height=3352')` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
      </div>

      <div className="relative z-10 px-4 md:px-16 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8 mb-12 border-b border-gray-800 pb-12">
        <div className="space-y-4">
          <img src="https://i.imgur.com/0hKmcu5.png" alt="Baterias Express" className="w-32 md:w-40 object-contain" />
          <a href="#" className="block hover:underline">Visite a Central de Ajuda</a>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-white">Empresa</h3>
            <div className="space-y-2 flex flex-col">
              <a href="#" className="hover:underline">Sobre nós</a>
              <a href="#" className="hover:underline">Ofertas do Baterias Express</a>
              <a href="#" className="hover:underline">Investidores</a>
              <a href="#" className="hover:underline">Blog</a>
              <a href="#" className="hover:underline">Carreiras</a>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-white">Produtos</h3>
            <div className="space-y-2 flex flex-col">
              <a href="#" className="hover:underline">Comprar Bateria</a>
              <a href="#" className="hover:underline">Seja Parceiro</a>
              <a href="#" className="hover:underline">Empresas</a>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-white">Cidadania</h3>
            <div className="space-y-2 flex flex-col">
              <a href="#" className="hover:underline">Segurança</a>
              <a href="#" className="hover:underline">Diversidade e Inclusão</a>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-white">Administrativo</h3>
            <div className="space-y-2 flex flex-col">
              <a href="/login" className="hover:underline">Acesso Lojista (Painel)</a>
              <a href="/login" className="hover:underline">Acesso Super Admin</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>© 2026 Baterias Express. Todos os direitos reservados. Patrocinadora Oficial: Heliar.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">Privacidade</a>
          <a href="#" className="hover:underline">Acessibilidade</a>
          <a href="#" className="hover:underline">Termos</a>
        </div>
      </div>
      </div>
    </footer>
  );
}

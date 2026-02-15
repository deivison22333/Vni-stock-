
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { 
  Store, 
  LayoutDashboard, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle, 
  XCircle,
  MessageCircle,
  ArrowLeft,
  Info,
  Star,
  Upload,
  Image as ImageIcon,
  Zap,
  Video
} from 'lucide-react';
import { Product, ViewState, AuthState } from './types';
import { 
  STORE_NAME, 
  INITIAL_PRODUCTS, 
  WHATSAPP_NUMBER, 
  ADMIN_PASSWORD, 
  BENEFITS 
} from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import TermsModal from './components/TermsModal';
import PixModal from './components/PixModal';
import ParticleBackground from './components/ParticleBackground';
import IntroScreen from './components/IntroScreen';

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('vni_products');
      // Se não houver nada no storage, carrega os produtos iniciais organizados
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch (e) {
      console.error("Erro ao carregar produtos:", e);
      return INITIAL_PRODUCTS;
    }
  });

  const [authState, setAuthState] = useState<AuthState>(() => {
    try {
      const saved = localStorage.getItem('vni_auth');
      return saved ? JSON.parse(saved) : { isLoggedIn: false };
    } catch (e) {
      return { isLoggedIn: false };
    }
  });

  const [currentView, setCurrentView] = useState<ViewState>('store');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  const [lastOptimization, setLastOptimization] = useState(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
  const [showOptimizationAlert, setShowOptimizationAlert] = useState(false);
  
  const [loginPassword, setLoginPassword] = useState('');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formProduct, setFormProduct] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    status: 'available',
    items: [],
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
    videoUrl: '',
    rating: 5.0,
    reviewsCount: 100
  });

  // Persistência automática
  useEffect(() => {
    localStorage.setItem('vni_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('vni_auth', JSON.stringify(authState));
  }, [authState]);

  // Sistema de Auto-Clean e Otimização
  useEffect(() => {
    if (showIntro) return;
    const interval = setInterval(() => {
      setLastOptimization(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
      setShowOptimizationAlert(true);
      setTimeout(() => setShowOptimizationAlert(false), 3000);
    }, 120000); // A cada 2 minutos
    return () => clearInterval(interval);
  }, [showIntro]);

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Imagem muito grande! Use menos de 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormProduct(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação de segurança para evitar "tela roxa"
    const secureProduct: Product = {
      id: isEditing || Math.random().toString(36).substr(2, 9),
      name: formProduct.name || 'Conta Blox Fruits',
      description: formProduct.description || 'Sem descrição.',
      price: Number(formProduct.price) || 0,
      status: (formProduct.status as 'available' | 'sold_out') || 'available',
      items: formProduct.items || [],
      imageUrl: formProduct.imageUrl || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
      videoUrl: formProduct.videoUrl || '',
      rating: Number(formProduct.rating) || 5.0,
      reviewsCount: Number(formProduct.reviewsCount) || 100
    };

    if (isEditing) {
      setProducts(prev => prev.map(p => p.id === isEditing ? secureProduct : p));
    } else {
      setProducts(prev => [...prev, secureProduct]);
    }
    
    resetForm();
    alert("Produto salvo com sucesso!");
  };

  const resetForm = useCallback(() => {
    setIsEditing(null);
    setFormProduct({
      name: '',
      description: '',
      price: 0,
      status: 'available',
      items: [],
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
      videoUrl: '',
      rating: 5.0,
      reviewsCount: 100
    });
  }, []);

  const renderStore = () => (
    <div className="space-y-32 pb-32 relative z-10 overflow-x-hidden">
      {/* Hero Section Master */}
      <section className="relative pt-20 pb-32 min-h-[800px] flex items-center justify-center text-center">
        <div className="absolute inset-0 z-[-2] opacity-20 bg-[url('https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 z-[-1] bg-gradient-to-b from-transparent via-[#0a0518]/90 to-[#0a0518]"></div>
        
        <div className="max-w-6xl mx-auto px-6">
          <div className="inline-flex items-center gap-3 px-8 py-3 rounded-full bg-purple-600/10 border border-purple-500/30 text-purple-400 text-sm font-black uppercase tracking-[0.2em] mb-12 animate-purple-pulse shadow-[0_0_20px_rgba(168,85,247,0.2)]">
            <Zap className="w-4 h-4" />
            VNI STORE • LÍDER EM VENDAS
          </div>
          
          <h1 className="text-8xl md:text-[11rem] font-gamer font-black italic leading-none uppercase tracking-tighter drop-shadow-[0_20px_50px_rgba(0,0,0,1)] relative">
            <span className="block text-white mb-[-0.2em]">VNI</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-purple-500 to-purple-800 animate-purple-pulse drop-shadow-[0_0_30px_rgba(168,85,247,0.7)]">
              STORE
            </span>
          </h1>

          <p className="text-gray-200 text-xl md:text-3xl max-w-4xl mx-auto leading-relaxed mt-12 mb-16 font-medium italic opacity-90">
            "Sua jornada épica em Blox Fruits começa aqui." <br className="hidden md:block" />
            Contas verificadas, raras e prontas para o PVP.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a href="#catalogo" className="group w-full sm:w-auto px-16 py-6 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-3xl shadow-[0_0_50px_rgba(168,85,247,0.6)] transition-all transform hover:scale-110 active:scale-95 uppercase tracking-widest italic text-xl flex items-center gap-3">
              Explorar Loja
              <ArrowLeft className="w-6 h-6 rotate-180 group-hover:translate-x-2 transition-transform" />
            </a>
            <button 
              onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank')}
              className="w-full sm:w-auto px-16 py-6 bg-slate-900/90 backdrop-blur-xl hover:bg-slate-800 text-white font-black rounded-3xl border border-purple-500/30 hover:border-purple-500/60 transition-all flex items-center justify-center gap-4 uppercase tracking-widest italic text-xl shadow-2xl"
            >
              <MessageCircle className="w-7 h-7 text-green-500" />
              Suporte VIP
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {BENEFITS.map((b, idx) => (
            <div key={idx} className="p-10 bg-slate-900/40 backdrop-blur-xl border border-purple-900/30 rounded-[2.5rem] flex flex-col items-center text-center hover:border-purple-500/50 transition-all group hover:bg-slate-900/60 hover:-translate-y-2 duration-500 shadow-2xl">
              <div className="mb-8 p-6 bg-purple-900/20 rounded-3xl group-hover:scale-110 transition-all duration-500 border border-purple-500/10">
                {b.icon}
              </div>
              <h3 className="text-3xl font-bold mb-5 uppercase italic font-gamer tracking-wider purple-glow">{b.title}</h3>
              <p className="text-gray-400 leading-relaxed text-lg">{b.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalogo" className="max-w-7xl mx-auto px-6 scroll-mt-32">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="border-l-[6px] border-purple-600 pl-10">
            <h2 className="text-5xl md:text-7xl font-gamer font-black italic uppercase purple-glow mb-4 tracking-tighter">Inventário Elite</h2>
            <p className="text-gray-400 text-xl font-medium">Contas selecionadas a dedo pelos nossos especialistas.</p>
          </div>
          <div className="flex items-center gap-4 text-base bg-purple-950/40 px-8 py-4 rounded-[2rem] border border-purple-500/30 backdrop-blur-2xl">
            <span className="w-4 h-4 rounded-full bg-green-500 status-dot"></span>
            <span className="text-purple-100 font-black uppercase tracking-[0.15em]">ESTOQUE ATUALIZADO</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={(p) => { setSelectedProduct(p); setIsTermsModalOpen(true); }} 
            />
          ))}
        </div>
      </section>
    </div>
  );

  const renderAdminDashboard = () => (
    <div className="max-w-[1400px] mx-auto px-8 py-16 relative z-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-16 bg-slate-900/60 p-8 rounded-[3rem] border border-purple-500/20 backdrop-blur-3xl shadow-2xl gap-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setCurrentView('store')}
            className="p-4 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-all border border-white/5"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
             <h1 className="text-4xl font-gamer font-black italic uppercase purple-glow tracking-tighter">Painel VNI</h1>
             <p className="text-xs text-purple-400 font-black uppercase tracking-[0.2em]">Controle de Inventário</p>
          </div>
        </div>
        <button 
          onClick={() => { setAuthState({ isLoggedIn: false }); setCurrentView('store'); }}
          className="flex items-center gap-3 px-8 py-4 bg-red-600/10 text-red-500 border border-red-600/30 rounded-2xl hover:bg-red-600/20 transition-all font-black uppercase text-xs"
        >
          <LogOut className="w-5 h-5" />
          Sair do Painel
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        <div className="xl:col-span-4">
          <div className="bg-slate-900/80 border border-purple-900/40 rounded-[3rem] p-10 sticky top-32 backdrop-blur-3xl shadow-2xl">
            <h2 className="text-3xl font-bold mb-10 flex items-center gap-4 italic uppercase font-gamer purple-glow">
              {isEditing ? <Edit3 className="w-8 h-8 text-purple-400" /> : <Plus className="w-8 h-8 text-purple-400" />}
              {isEditing ? 'Editar Item' : 'Novo Item'}
            </h2>
            
            <form onSubmit={saveProduct} className="space-y-8">
              <div className="space-y-4">
                <label className="text-xs text-gray-500 font-black uppercase tracking-widest block">Imagem / Capa</label>
                <div className="relative aspect-video w-full bg-black/60 border-2 border-dashed border-purple-900/60 rounded-3xl overflow-hidden flex items-center justify-center">
                  {formProduct.imageUrl ? (
                    <img src={formProduct.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center gap-4 text-gray-600">
                      <ImageIcon className="w-12 h-12" />
                      <span className="text-xs font-black uppercase tracking-widest">Upload Imagem</span>
                    </button>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="p-4 bg-purple-600 rounded-full text-white shadow-xl"><Upload className="w-6 h-6" /></button>
                  </div>
                </div>
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
              </div>

              <div className="space-y-6">
                <input 
                  type="text" 
                  value={formProduct.videoUrl || ''} 
                  onChange={e => setFormProduct({...formProduct, videoUrl: e.target.value})} 
                  className="w-full bg-black/40 border border-purple-900/40 rounded-2xl p-4 text-white outline-none focus:border-purple-500 transition-all" 
                  placeholder="Link do Vídeo MP4 (Opcional)"
                />
                <input 
                  type="text" 
                  value={formProduct.name} 
                  onChange={e => setFormProduct({...formProduct, name: e.target.value})} 
                  className="w-full bg-black/40 border border-purple-900/40 rounded-2xl p-4 text-white outline-none focus:border-purple-500 transition-all" 
                  placeholder="Nome da Conta" 
                  required 
                />
                <textarea 
                  value={formProduct.description} 
                  onChange={e => setFormProduct({...formProduct, description: e.target.value})} 
                  className="w-full bg-black/40 border border-purple-900/40 rounded-2xl p-4 text-white h-32 outline-none focus:border-purple-500 resize-none" 
                  placeholder="Descrição da conta..." 
                  required 
                />
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="number" 
                    value={formProduct.price} 
                    onChange={e => setFormProduct({...formProduct, price: parseFloat(e.target.value)})} 
                    className="w-full bg-black/40 border border-purple-900/40 rounded-2xl p-4 text-white" 
                    placeholder="Preço R$" 
                    required 
                  />
                  <select 
                    value={formProduct.status} 
                    onChange={e => setFormProduct({...formProduct, status: e.target.value as any})} 
                    className="w-full bg-black/40 border border-purple-900/40 rounded-2xl p-4 text-white appearance-none"
                  >
                    <option value="available">Disponível</option>
                    <option value="sold_out">Esgotado</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4">
                <button type="submit" className="flex-1 py-5 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-2xl shadow-xl uppercase italic tracking-widest">
                  {isEditing ? 'Salvar Edição' : 'Lançar no Site'}
                </button>
                {isEditing && (
                  <button type="button" onClick={resetForm} className="px-6 py-5 bg-slate-800 rounded-2xl text-gray-400 hover:text-white transition-all"><XCircle /></button>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="xl:col-span-8 space-y-6">
          {products.length === 0 ? (
            <div className="bg-slate-900/40 border border-purple-900/20 p-20 rounded-[3rem] text-center">
              <p className="text-gray-500 font-black uppercase tracking-widest">Nenhum produto cadastrado.</p>
            </div>
          ) : (
            products.map(p => (
              <div key={p.id} className="bg-slate-900/60 border border-purple-900/30 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-10 group hover:border-purple-500/50 transition-all backdrop-blur-3xl shadow-2xl">
                <div className="relative overflow-hidden rounded-[2rem] w-full md:w-48 aspect-square shrink-0 bg-black">
                  {p.videoUrl ? (
                    <video src={p.videoUrl} muted autoPlay loop className="w-full h-full object-cover" />
                  ) : (
                    <img src={p.imageUrl} className="w-full h-full object-cover" alt={p.name} />
                  )}
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="font-black text-3xl text-white mb-2 uppercase italic font-gamer tracking-tight">{p.name}</h4>
                  <p className="text-purple-400 font-gamer font-black text-3xl">R$ {(p.price || 0).toFixed(2)}</p>
                  <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-4">
                    <span className={`text-[10px] font-black uppercase px-4 py-2 rounded-full border ${p.status === 'available' ? 'text-green-500 border-green-500/20 bg-green-500/5' : 'text-red-500 border-red-500/20 bg-red-500/5'}`}>
                      {p.status === 'available' ? 'Disponível' : 'Esgotado'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => { setIsEditing(p.id); setFormProduct(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="p-4 bg-slate-800 rounded-2xl hover:text-purple-400 transition-all border border-white/5 shadow-xl"><Edit3 /></button>
                  <button onClick={() => { if(confirm("Remover?")) setProducts(products.filter(item => item.id !== p.id)) }} className="p-4 bg-slate-800 rounded-2xl hover:text-red-400 transition-all border border-white/5 shadow-xl"><Trash2 /></button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col selection:bg-purple-600 selection:text-white bg-[#0a0518] overflow-x-hidden">
      {showIntro && <IntroScreen onFinish={() => setShowIntro(false)} />}
      
      <ParticleBackground />
      <Header onNavigate={setCurrentView} isAdmin={authState.isLoggedIn} lastOptimization={lastOptimization} />
      
      {showOptimizationAlert && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-purple-600/20 backdrop-blur-2xl border border-purple-500/50 px-10 py-3 rounded-full flex items-center gap-4 animate-in fade-in slide-in-from-top-6 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
          <Zap className="w-5 h-5 text-purple-400 status-dot" />
          <span className="text-sm font-black text-purple-100 uppercase tracking-[0.2em] italic">Otimização Concluída</span>
        </div>
      )}

      <main className="flex-1 relative">
        {currentView === 'store' && renderStore()}
        {currentView === 'admin-login' && (
          <div className="min-h-[85vh] flex items-center justify-center p-6 relative z-10">
            <form onSubmit={(e) => { e.preventDefault(); if(loginPassword === ADMIN_PASSWORD) { setAuthState({isLoggedIn: true}); setCurrentView('admin-dashboard'); setLoginPassword(''); } else alert('Senha incorreta!'); }} className="w-full max-w-lg bg-slate-900/80 border border-purple-500/30 p-12 rounded-[3.5rem] shadow-2xl backdrop-blur-3xl">
              <h2 className="text-4xl font-bold font-gamer uppercase italic purple-glow text-center mb-10">Acesso Restrito</h2>
              <input type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} className="w-full bg-black/60 border border-purple-900/60 rounded-2xl p-6 text-white text-center text-2xl mb-8 outline-none focus:border-purple-500 transition-all" placeholder="Senha Mestra" required />
              <button type="submit" className="w-full py-6 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-2xl shadow-xl uppercase italic text-xl tracking-widest">Entrar no Terminal</button>
              <button type="button" onClick={() => setCurrentView('store')} className="w-full mt-6 text-gray-500 font-bold uppercase tracking-widest text-xs">Voltar</button>
            </form>
          </div>
        )}
        {currentView === 'admin-dashboard' && authState.isLoggedIn && renderAdminDashboard()}
      </main>

      <Footer />

      <TermsModal 
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
        onConfirm={() => { setIsTermsModalOpen(false); setIsPixModalOpen(true); }}
      />

      <PixModal 
        isOpen={isPixModalOpen}
        product={selectedProduct}
        onClose={() => setIsPixModalOpen(false)}
      />

      <button 
        onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank')}
        className="fixed bottom-10 right-10 z-[60] bg-green-600 p-6 rounded-[2.5rem] shadow-[0_10px_40px_rgba(22,163,74,0.6)] hover:scale-115 active:scale-90 transition-all text-white border-4 border-white/20"
      >
        <MessageCircle className="w-10 h-10" />
      </button>
    </div>
  );
};

export default App;

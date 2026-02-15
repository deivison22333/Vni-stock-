
import React from 'react';
import { ShoppingCart, User, Gamepad2, Cpu } from 'lucide-react';
import { STORE_NAME } from '../constants';

interface HeaderProps {
  onNavigate: (view: any) => void;
  isAdmin: boolean;
  lastOptimization: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, isAdmin, lastOptimization }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0a0518]/90 backdrop-blur-md border-b border-purple-900/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          onClick={() => onNavigate('store')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="p-2.5 bg-purple-600 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.5)] group-hover:scale-110 transition-transform duration-300">
            <Gamepad2 className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-gamer text-2xl md:text-3xl font-bold tracking-wider purple-glow uppercase italic leading-none">
              {STORE_NAME}
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 status-dot"></span>
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">
                SISTEMA OTIMIZADO: {lastOptimization}
              </span>
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-4 md:gap-8">
          <div className="hidden lg:flex items-center gap-6">
            <button 
              onClick={() => onNavigate('store')}
              className="text-gray-400 hover:text-white font-bold transition-all uppercase text-xs tracking-widest hover:purple-glow"
            >
              Início
            </button>
            <div className="flex items-center gap-2 bg-black/40 px-4 py-2 rounded-full border border-white/5">
              <Cpu className="w-3.5 h-3.5 text-purple-500" />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Auto-Clean: Ativo</span>
            </div>
          </div>

          <div className="h-6 w-px bg-purple-900/50 hidden md:block"></div>
          
          {isAdmin ? (
             <button 
              onClick={() => onNavigate('admin-dashboard')}
              className="flex items-center gap-2 bg-purple-600 text-white px-5 py-2.5 rounded-xl hover:bg-purple-500 transition-all text-xs font-bold shadow-[0_0_15px_rgba(168,85,247,0.3)] active:scale-95 uppercase italic"
            >
              <User className="w-4 h-4" />
              Painel Admin
            </button>
          ) : (
            <button 
              onClick={() => onNavigate('admin-login')}
              className="group p-2.5 bg-slate-900/50 hover:bg-purple-600/20 border border-white/5 rounded-xl transition-all"
              title="Acesso Administrativo"
            >
              <User className="w-6 h-6 text-gray-400 group-hover:text-purple-400" />
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

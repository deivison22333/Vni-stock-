
import React, { useEffect, useState } from 'react';
import { Gamepad2, Zap } from 'lucide-react';
import { STORE_NAME } from '../constants';

interface IntroScreenProps {
  onFinish: () => void;
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onFinish, 800); // Tempo para a animação de saída sumir
          }, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a0518] transition-all duration-700 ${isExiting ? 'opacity-0 scale-110 blur-2xl pointer-events-none' : 'opacity-100'}`}>
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full animate-pulse"></div>
      
      <div className="relative flex flex-col items-center">
        {/* Animated Logo Icon */}
        <div className="mb-8 p-6 bg-purple-600 rounded-[2rem] shadow-[0_0_50px_rgba(168,85,247,0.5)] animate-bounce-slow">
          <Gamepad2 className="w-16 h-16 text-white" />
        </div>

        {/* Brand Name with Glitch-like effect */}
        <h1 className="text-6xl md:text-8xl font-gamer font-black italic uppercase tracking-tighter purple-glow mb-4">
          {STORE_NAME}
        </h1>

        <div className="flex items-center gap-2 text-purple-400 font-bold uppercase tracking-[0.3em] text-xs mb-12 animate-pulse">
          <Zap className="w-4 h-4" />
          Sincronizando Banco de Dados...
        </div>

        {/* Modern Progress Bar */}
        <div className="w-64 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10 backdrop-blur-sm">
          <div 
            className="h-full bg-gradient-to-r from-purple-600 via-purple-400 to-purple-600 transition-all duration-300 ease-out shadow-[0_0_15px_rgba(168,85,247,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="mt-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">
          CARREGANDO SISTEMA DE OTIMIZAÇÃO: {Math.floor(progress)}%
        </div>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default IntroScreen;

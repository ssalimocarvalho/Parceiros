
import React from 'react';
import PartnerSection from './components/PartnerSection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 relative overflow-hidden">
      {/* Elementos de Fundo Decorativos (Glows) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-200/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Header Minimalista */}
      <nav className="bg-white/60 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-slate-900 rounded-lg flex items-center justify-center shadow-lg shadow-slate-200">
              <span className="text-white text-[11px] font-black">P</span>
            </div>
            <span className="text-[11px] font-bold text-slate-800 tracking-[0.4em] uppercase">Ecosystem</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-4 w-[1px] bg-slate-200"></div>
            <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">Rede de Parceiros</span>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto flex flex-col justify-center py-12 md:py-20">
        <div className="text-center mb-16 px-6">
          <div className="inline-block px-3 py-1 bg-white shadow-sm border border-slate-100 rounded-full mb-6">
             <span className="text-[10px] font-bold text-indigo-600 tracking-[0.2em] uppercase">Ecossistema de Inovação</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
            Alianças que Transformam o Mercado
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto text-xs md:text-sm font-medium leading-relaxed">
            Unimos forças com entidades públicas e empresas líderes para construir um futuro mais conectado e eficiente.
          </p>
        </div>
        
        <PartnerSection />
      </main>

      <footer className="relative z-10 py-12 border-t border-slate-200/50 bg-white/40 backdrop-blur-sm mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex flex-col items-center gap-4">
            <p className="text-[9px] tracking-[0.5em] uppercase font-black text-slate-400">
              Cabo Delgado • Moçambique
            </p>
            <div className="flex items-center gap-3 text-[8px] text-slate-300 font-medium tracking-widest uppercase">
              <span>© 2025 Strategic Alliance</span>
              <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
              <span>All Rights Reserved</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

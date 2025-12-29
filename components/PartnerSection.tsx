
import React from 'react';
import { FINAL_PARTNERS } from '../constants';
import PartnerCard from './PartnerCard';

const PartnerSection: React.FC = () => {
  const institucionais = FINAL_PARTNERS.filter(p => p.category === 'institucional');
  const privados = FINAL_PARTNERS.filter(p => p.category === 'privado');

  return (
    <div className="px-4 max-w-7xl mx-auto space-y-12">
      {/* Seção Institucional */}
      <section id="institutional-partners">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase whitespace-nowrap">Parceiros Institucionais</h2>
          <div className="h-[1px] w-full bg-slate-200/60"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3 items-stretch">
          {institucionais.map((partner, idx) => (
            <PartnerCard key={partner.id} partner={partner} index={idx} />
          ))}
        </div>
      </section>

      {/* Seção Privada */}
      <section id="private-partners">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase whitespace-nowrap">Parceiros Privados</h2>
          <div className="h-[1px] w-full bg-slate-200/60"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3 items-stretch">
          {privados.map((partner, idx) => (
            <PartnerCard key={partner.id} partner={partner} index={idx + institucionais.length} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default PartnerSection;

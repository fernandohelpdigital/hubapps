import { useState } from 'react';
import { Slider } from '@/components/ui/slider';

const AVG_PLAN_PRICE = 260; // média entre planos

const HelpERPSimulator = () => {
  const [clients, setClients] = useState(20);
  const monthlyRevenue = clients * AVG_PLAN_PRICE;
  const annualRevenue = monthlyRevenue * 12;

  const fmt = (v: number) =>
    v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 });

  return (
    <section className="py-16 sm:py-24 bg-[hsl(210 17% 96%)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[hsl(220 6% 21%)] mb-3">
            Simule o crescimento da sua receita recorrente
          </h2>
          <p className="text-base sm:text-lg text-[hsl(220 6% 21%)]/60">
            Arraste para ver como sua receita escala com mais clientes
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 sm:p-10 shadow-sm border border-gray-100">
          <label className="block text-sm font-semibold text-[hsl(220 6% 21%)] mb-4">
            Número de clientes ativos: <span className="text-[hsl(215 95% 65%)]">{clients}</span>
          </label>
          <Slider
            value={[clients]}
            onValueChange={([v]) => setClients(v)}
            min={1}
            max={100}
            step={1}
            className="mb-8"
          />

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-[hsl(220 6% 21%)] rounded-xl p-5 sm:p-6 text-center">
              <span className="block text-xs sm:text-sm text-white/60 mb-1">Receita Mensal</span>
              <span className="block text-2xl sm:text-3xl font-extrabold text-[hsl(215 95% 65%)]">
                {fmt(monthlyRevenue)}
              </span>
            </div>
            <div className="bg-[hsl(220 6% 21%)] rounded-xl p-5 sm:p-6 text-center">
              <span className="block text-xs sm:text-sm text-white/60 mb-1">Receita Anual</span>
              <span className="block text-2xl sm:text-3xl font-extrabold text-[hsl(217 84% 53%)]">
                {fmt(annualRevenue)}
              </span>
            </div>
          </div>
          <p className="text-center text-xs sm:text-sm text-[hsl(220 6% 21%)]/50 mt-4">
            Com margem de 150% em todos
          </p>
        </div>

        <p className="text-center text-sm sm:text-base text-[hsl(220 6% 21%)]/60 mt-8 leading-relaxed">
          Quanto mais clientes você ativa, mais previsível fica seu faturamento. 
          <span className="font-semibold text-[hsl(220 6% 21%)]"> Sem surpresas, só crescimento.</span>
        </p>
      </div>
    </section>
  );
};

export default HelpERPSimulator;

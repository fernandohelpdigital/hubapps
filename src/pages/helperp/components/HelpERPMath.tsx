import { ArrowRight } from 'lucide-react';

const HelpERPMath = () => (
  <section className="py-section sm:py-20 bg-card">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
          A matemática que faz sentido
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground">
          Veja como a margem de 150% funciona na prática
        </p>
      </div>

      {/* Visual flow */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 mb-10">
        <div className="bg-background rounded-xl p-6 sm:p-8 text-center shadow-sm border border-border flex-1 w-full md:w-auto">
          <span className="text-sm text-muted-foreground block mb-1">Seu custo</span>
          <span className="text-3xl sm:text-4xl font-extrabold text-foreground">X</span>
        </div>
        <ArrowRight className="w-8 h-8 text-cta rotate-90 md:rotate-0 shrink-0" />
        <div className="bg-background rounded-xl p-6 sm:p-8 text-center shadow-sm border border-border flex-1 w-full md:w-auto">
          <span className="text-sm text-muted-foreground block mb-1">Você cobra</span>
          <span className="text-3xl sm:text-4xl font-extrabold text-cta">2.5X</span>
        </div>
        <ArrowRight className="w-8 h-8 text-primary rotate-90 md:rotate-0 shrink-0" />
        <div className="bg-primary/10 rounded-xl p-6 sm:p-8 text-center shadow-sm border border-primary/20 flex-1 w-full md:w-auto">
          <span className="text-sm text-primary block mb-1">Margem</span>
          <span className="text-3xl sm:text-4xl font-extrabold text-primary">150%</span>
        </div>
      </div>

      <p className="text-center text-muted-foreground text-sm sm:text-base mb-8">
        Quanto mais clientes, mais sua margem escala — sem aumentar seu esforço
      </p>

      <div className="bg-card rounded-xl p-6 sm:p-8 text-center">
        <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed">
          "Se você já atende <span className="text-cta font-bold">10 empresas de TI</span> e adiciona o ERP como serviço, 
          são <span className="text-cta font-bold">10 novas fontes de receita recorrente</span> com margem de 150%. 
          <span className="text-foreground font-bold"> Sem prospectar ninguém novo.</span>"
        </p>
      </div>
    </div>
  </section>
);

export default HelpERPMath;

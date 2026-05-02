import { TrendingUp, RefreshCcw, Users } from 'lucide-react';

const cards = [
  {
    icon: TrendingUp,
    title: 'Margem de 150%',
    text: 'Enquanto outros ERPs oferecem 30-50% de margem, no HelpERP você multiplica por 2.5x seu custo. Mais lucro em cada venda.',
    color: 'text-cta',
    bg: 'bg-cta/15',
  },
  {
    icon: RefreshCcw,
    title: 'Receita Todo Mês',
    text: 'Diferente de venda pontual, aqui o cliente paga mensalmente. Construa um ativo que gera renda enquanto você dorme.',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: Users,
    title: 'Venda Para Quem Já Atende',
    text: 'Você já tem clientes de TI, contabilidade ou consultoria? Agregue o ERP como serviço adicional. Zero custo de aquisição.',
    color: 'text-foreground',
    bg: 'bg-card',
  },
];

const HelpERPWhy = () => (
  <section className="py-section sm:py-20 bg-background">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
          Por que revendedores escolhem o HelpERP?
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground">
          A maior margem do mercado com o menor esforço
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
        {cards.map((c) => (
          <div
            key={c.title}
            className="bg-card rounded-xl p-6 sm:p-8 hover:-translate-y-1 transition-transform duration-300 hover:shadow-lg border border-border"
          >
            <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-5`}>
              <c.icon className={`w-6 h-6 ${c.color}`} />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3">{c.title}</h3>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HelpERPWhy;

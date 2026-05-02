import { CheckCircle2 } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    subtitle: 'MEI e Autônomos',
    users: '1 usuário',
    price: 'R$ 127',
    marginBadge: '📈 Margem: 150%',
    features: ['Gestão Financeira Completa', 'Vendas e Orçamentos', 'Controle de Estoque', 'NF-e (Produto)', 'Suporte HelpDigital'],
    button: 'Começar',
    popular: false,
  },
  {
    name: 'Profissional',
    subtitle: 'Pequenas Empresas',
    users: 'Até 3 usuários',
    price: 'R$ 289',
    marginBadge: '📈 Margem: 150%',
    features: ['Tudo do Starter', 'NFS-e (Serviço)', 'Boletos Integrados', 'PDV / Frente de Caixa', 'Gestão de Compras', 'Suporte Prioritário'],
    button: 'Mais Popular',
    popular: true,
  },
  {
    name: 'Empresarial',
    subtitle: 'Empresas em Crescimento',
    users: 'Até 5 usuários',
    price: 'R$ 369',
    marginBadge: '📈 Margem: 150%',
    features: ['Tudo do Profissional', 'Múltiplos Depósitos', 'NFC-e / CF-e SAT', 'Relatórios Avançados', 'Onboarding Dedicado'],
    button: 'Escolher',
    popular: false,
  },
  {
    name: 'Enterprise',
    subtitle: 'Operações Robustas',
    users: '10+ usuários',
    price: 'Sob consulta',
    marginBadge: '📈 Margem personalizada',
    features: ['Tudo Incluído', 'CT-e / MDF-e', 'Multi-empresas', 'API e Integrações', 'Gerente de Conta'],
    button: 'Falar com Consultor',
    popular: false,
  },
];

const HelpERPPlans = () => (
  <section className="py-section sm:py-20 bg-background">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
          Planos Flexíveis para Seus Clientes
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground">
          Todos com margem de 150% para você
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative bg-background rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border ${
              plan.popular
                ? 'border-cta shadow-lg shadow-cta/10 ring-1 ring-cta/20'
                : 'border-border'
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cta text-foreground text-caption-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                ⭐ MAIS VENDIDO
              </span>
            )}
            <h3 className="text-lg sm:text-xl font-bold text-foreground">{plan.name}</h3>
            <p className="text-sm text-muted-foreground mb-1">{plan.subtitle}</p>
            <p className="text-body-sm text-muted-foreground mb-3">{plan.users}</p>
            <div className="mb-3">
              <span className="text-2xl sm:text-3xl font-extrabold text-foreground">{plan.price}</span>
              {plan.name !== 'Enterprise' && (
                <span className="text-sm text-muted-foreground">/mês</span>
              )}
            </div>
            <span className="inline-block text-body-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
              {plan.marginBadge}
            </span>
            <ul className="space-y-2.5 mb-6">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/5562985139000?text=Quero%20saber%20mais%20sobre%20o%20HelpERP"
              target="_blank"
              rel="noopener noreferrer"
              className={`block w-full text-center py-3 rounded-lg font-semibold text-sm transition-colors active:scale-[0.98] ${
                plan.popular
                  ? 'bg-cta text-foreground hover:bg-cta-hover'
                  : 'border border-border text-foreground hover:bg-card'
              }`}
            >
              {plan.button}
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HelpERPPlans;

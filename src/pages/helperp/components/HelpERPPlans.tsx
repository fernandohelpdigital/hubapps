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
  <section className="py-16 sm:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[hsl(220 6% 21%)] mb-3">
          Planos Flexíveis para Seus Clientes
        </h2>
        <p className="text-base sm:text-lg text-[hsl(220 6% 21%)]/60">
          Todos com margem de 150% para você
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative bg-white rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border ${
              plan.popular
                ? 'border-[hsl(215 95% 65%)] shadow-lg shadow-[hsl(215 95% 65%)]/10 ring-1 ring-[hsl(215 95% 65%)]/20'
                : 'border-gray-200'
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[hsl(215 95% 65%)] text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                ⭐ MAIS VENDIDO
              </span>
            )}
            <h3 className="text-lg sm:text-xl font-bold text-[hsl(220 6% 21%)]">{plan.name}</h3>
            <p className="text-sm text-[hsl(220 6% 21%)]/50 mb-1">{plan.subtitle}</p>
            <p className="text-xs text-[hsl(220 6% 21%)]/40 mb-3">{plan.users}</p>
            <div className="mb-3">
              <span className="text-2xl sm:text-3xl font-extrabold text-[hsl(220 6% 21%)]">{plan.price}</span>
              {plan.name !== 'Enterprise' && (
                <span className="text-sm text-[hsl(220 6% 21%)]/50">/mês</span>
              )}
            </div>
            <span className="inline-block text-xs font-semibold text-[hsl(217 84% 53%)] bg-[hsl(217 84% 53%)]/10 px-3 py-1 rounded-full mb-4">
              {plan.marginBadge}
            </span>
            <ul className="space-y-2.5 mb-6">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[hsl(220 6% 21%)]/80">
                  <CheckCircle2 className="w-4 h-4 text-[hsl(217 84% 53%)] mt-0.5 shrink-0" />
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
                  ? 'bg-[hsl(215 95% 65%)] text-white hover:bg-[hsl(215 87% 67%)]'
                  : 'border border-[hsl(220 6% 21%)]/20 text-[hsl(220 6% 21%)] hover:bg-[hsl(210 17% 96%)]'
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

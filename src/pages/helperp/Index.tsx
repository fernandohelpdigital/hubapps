import React from 'react';
import { 
  TrendingUp, 
  Users, 
  BarChart3, 
  CheckCircle2, 
  ArrowRight, 
  PlayCircle, 
  ShieldCheck, 
  Wallet,
  Monitor,
  Building2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HelpERPLandingPage = () => {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Starter Business",
      users: "3 a 5 usuários",
      price: "R$ 180 a R$ 250",
      features: ["Módulo Financeiro", "Módulo Fiscal", "Controle de Estoque", "Suporte HelpDigital"],
      button: "Começar Agora",
      popular: false
    },
    {
      name: "Growth Plus",
      users: "6 a 10 usuários",
      price: "R$ 380 a R$ 450",
      features: ["Tudo do Starter", "Relatórios Gerenciais", "Gestão de Vendas/Compras", "Controle de Caixa"],
      button: "Plano Mais Vendido",
      popular: true
    },
    {
      name: "Enterprise",
      users: "Acima de 10 usuários",
      price: "Sob Consulta",
      features: ["Customizações Específicas", "Múltiplos CNPJs", "Consultoria de Implantação", "Gerente de Conta"],
      button: "Falar com Consultor",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold font-mono tracking-tight">HelpERP</span>
            </div>
            <button
              onClick={() => navigate('/')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Voltar ao Hub
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Aumente seu faturamento revendendo o{' '}
                <span className="text-primary">HelpERP</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Uma solução robusta de gestão empresarial para seus clientes com margens de lucro de até 70%. Gere receita recorrente e fidelize sua base.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/5562985139000?text=Quero%20revender%20o%20HelpERP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary/90 transition-colors"
                >
                  Quero Revender <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="https://erp.helpdigitalti.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent transition-colors"
                >
                  Ver Demo <PlayCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="relative hidden md:block">
              <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <div className="w-3 h-3 rounded-full bg-success" />
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-muted rounded-full w-3/4" />
                  <div className="h-4 bg-muted rounded-full w-1/2" />
                  <div className="grid grid-cols-3 gap-3 mt-6">
                    <div className="bg-primary/10 rounded-xl p-4 text-center">
                      <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
                      <span className="text-xs font-semibold text-primary">+70%</span>
                    </div>
                    <div className="bg-success/10 rounded-xl p-4 text-center">
                      <Users className="w-6 h-6 text-success mx-auto mb-2" />
                      <span className="text-xs font-semibold text-success">Clientes</span>
                    </div>
                    <div className="bg-accent/20 rounded-xl p-4 text-center">
                      <BarChart3 className="w-6 h-6 text-accent-foreground mx-auto mb-2" />
                      <span className="text-xs font-semibold text-accent-foreground">Receita</span>
                    </div>
                  </div>
                  <div className="h-4 bg-muted rounded-full w-full mt-4" />
                  <div className="h-4 bg-muted rounded-full w-2/3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Por que o HelpERP é o melhor negócio para você?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ferramenta robusta, fácil de usar e extremamente lucrativa para o canal de TI.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300 hover:shadow-lg">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Wallet className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">70% de Margem</h3>
              <p className="text-muted-foreground leading-relaxed">
                O maior repasse do mercado para franqueados HelpDigital, garantindo escala rápida ao seu negócio.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300 hover:shadow-lg">
              <div className="w-14 h-14 bg-success/10 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-success" />
              </div>
              <h3 className="text-xl font-bold mb-3">Receita Recorrente</h3>
              <p className="text-muted-foreground leading-relaxed">
                Construa uma carteira de clientes que paga mensalmente, trazendo estabilidade financeira para sua TI.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300 hover:shadow-lg">
              <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Suporte e Treinamento</h3>
              <p className="text-muted-foreground leading-relaxed">
                Acesso completo à Central de Vendas para capacitação e materiais de marketing prontos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Planos Flexíveis para Seus Clientes
            </h2>
            <p className="text-lg text-muted-foreground">
              Preços competitivos para empresas de todos os portes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-card border rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  plan.popular
                    ? 'border-primary shadow-lg shadow-primary/10 scale-105'
                    : 'border-border'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                    Recomendado
                  </span>
                )}
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.users}</p>
                <div className="mb-6">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  {plan.name !== "Enterprise" && (
                    <span className="text-muted-foreground text-sm">/mês</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/5562985139000?text=Quero%20saber%20mais%20sobre%20o%20HelpERP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center py-3 rounded-xl font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'border border-border hover:bg-accent'
                  }`}
                >
                  {plan.button}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Teste a ferramenta agora mesmo
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Use nossas credenciais de demonstração e explore todos os módulos fiscais, de estoque e vendas.
            </p>
            <div className="bg-card border border-border rounded-xl p-6 inline-block text-left space-y-2">
              <p className="text-sm">
                <span className="font-semibold">Usuário:</span>{' '}
                <code className="bg-muted px-2 py-1 rounded text-sm">financeiro@helpdigitalti.com.br</code>
              </p>
              <p className="text-sm">
                <span className="font-semibold">Senha:</span>{' '}
                <code className="bg-muted px-2 py-1 rounded text-sm">@Demo123</code>
              </p>
            </div>
          </div>
          <div className="mt-8">
            <a
              href="https://erp.helpdigitalti.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4 rounded-xl font-semibold text-lg hover:bg-primary/90 transition-colors"
            >
              <Monitor className="w-5 h-5" />
              Acessar Demo
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold font-mono">HelpERP</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="https://ajuda.vendaerp.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                Central de Vendas
              </a>
              <a href="https://ajuda.helpdigitalti.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                Central de Ajuda
              </a>
            </div>
          </div>
          <div className="mt-6 text-center text-xs text-muted-foreground">
            © 2026 HelpDigital TI. Todos os direitos reservados. Foco em Revenda e Lucratividade.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HelpERPLandingPage;

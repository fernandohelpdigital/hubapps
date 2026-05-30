import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X, HelpCircle, Zap, Star, Crown } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import NinjaOneHeader from '@/components/ninjaone/NinjaOneHeader';
import NinjaOneFooter from '@/components/ninjaone/NinjaOneFooter';
import NinjaOneLeadModal from '@/components/ninjaone/NinjaOneLeadModal';
import BackToHub from '@/components/BackToHub';
import { motion } from 'framer-motion';
import RouteSEO from '@/components/seo/RouteSEO';

interface Plan {
  id: string;
  name: string;
  range: string;
  price: string;
  priceValue: number;
  badge: string;
  icon: typeof Zap;
  color: string;
  popular?: boolean;
  features: string[];
}

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    range: '1 a 50 licenças',
    price: 'R$ 26,90',
    priceValue: 26.90,
    badge: 'Ideal para PMEs',
    icon: Zap,
    color: 'primary',
    features: [
      'Monitoramento em tempo real 24/7',
      'Patch management automatizado',
      'Controle remoto seguro',
      'Backup de endpoints',
      '1 visita presencial mensal de especialista',
      'Dashboard centralizado',
      'Alertas e notificações inteligentes',
      'Suporte técnico por email',
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    range: '51 a 100 licenças',
    price: 'R$ 22,90',
    priceValue: 22.90,
    badge: 'Melhor Custo-Benefício',
    icon: Star,
    color: 'success',
    popular: true,
    features: [
      'Tudo do Starter, mais:',
      '3 visitas presenciais mensais de especialista',
      'Gestão de dispositivos móveis (MDM)',
      'Automação avançada com scripts',
      'Integrações PSA/ITSM',
      'Suporte prioritário 24/7',
      'Relatórios personalizados',
      'API de integração completa',
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    range: '101+ licenças',
    price: 'R$ 18,90',
    priceValue: 18.90,
    badge: 'Escalabilidade Total',
    icon: Crown,
    color: 'warning',
    features: [
      'Tudo do Professional, mais:',
      '5+ visitas presenciais mensais de especialista',
      'Patch Intelligence com IA',
      'Backup SaaS incluído (Dropsuite)',
      'Gerente de conta dedicado',
      'Onboarding personalizado',
      'SLA garantido de 99,9%',
      'Treinamento avançado para equipe',
    ]
  }
];

const comparisonFeatures = [
  { name: 'Monitoramento 24/7', starter: true, professional: true, enterprise: true },
  { name: 'Patch Management', starter: true, professional: true, enterprise: true },
  { name: 'Controle Remoto', starter: true, professional: true, enterprise: true },
  { name: 'Backup de Endpoints', starter: true, professional: true, enterprise: true },
  { name: 'Visitas Presenciais/Mês', starter: '1', professional: '3', enterprise: '5+' },
  { name: 'MDM (Mobile)', starter: false, professional: true, enterprise: true },
  { name: 'Automação com Scripts', starter: false, professional: true, enterprise: true },
  { name: 'Integrações PSA/ITSM', starter: false, professional: true, enterprise: true },
  { name: 'Patch Intelligence AI', starter: false, professional: false, enterprise: true },
  { name: 'Gerente Dedicado', starter: false, professional: false, enterprise: true },
  { name: 'SLA Garantido 99,9%', starter: false, professional: false, enterprise: true },
];

const faqs = [
  {
    question: 'Como funciona o licenciamento?',
    answer: 'O licenciamento é baseado no número de dispositivos (endpoints) que você precisa gerenciar. Cada licença cobre um dispositivo, seja desktop, notebook, servidor ou dispositivo móvel.'
  },
  {
    question: 'Posso mudar de plano depois?',
    answer: 'Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. As alterações são aplicadas no próximo ciclo de faturamento.'
  },
  {
    question: 'Há período de teste gratuito?',
    answer: 'Oferecemos um trial de 14 dias com acesso completo a todas as funcionalidades do plano Enterprise para você avaliar a plataforma.'
  },
  {
    question: 'Quais formas de pagamento?',
    answer: 'Aceitamos cartão de crédito, boleto bancário e PIX. Para contratos anuais, oferecemos desconto de 10% e parcelamento sem juros.'
  },
  {
    question: 'Como funciona o suporte?',
    answer: 'O plano Starter inclui suporte por email. O Professional tem suporte prioritário 24/7 por chat e telefone. O Enterprise conta com gerente de conta dedicado.'
  }
];

const NinjaOnePlanos = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <RouteSEO
        title="Planos NinjaOne | Monitoramento de Endpoints — HelpDigital"
        description="Compare planos NinjaOne com suporte HelpDigital: do MEI à enterprise. Visitas técnicas presenciais inclusas, atendimento em português e preço transparente."
        path="/ninjaone/planos"
        ogImage="/og-ninjaone.png"
        ogImageAlt="Planos NinjaOne com suporte HelpDigital"
      />
      <NinjaOneHeader />
      
      
      {/* Hero */}
      <section className="bg-gradient-hero text-white pt-28 pb-16">
        <div className="section-container py-0">
          <BackToHub tone="dark" className="mb-6" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Escolha o Plano Ideal para Sua Empresa
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Preços transparentes baseados no número de licenças. Sem taxas ocultas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-container -mt-8">
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`relative h-full flex flex-col ${plan.popular ? 'border-success border-2 shadow-lg' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-success text-white text-caption-xs font-semibold px-4 py-1 rounded-full">
                      Mais Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <div className={`w-12 h-12 rounded-xl bg-${plan.color}/10 flex items-center justify-center mx-auto mb-4`}>
                    <plan.icon className={`h-6 w-6 text-${plan.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.range}</CardDescription>
                  <span className="inline-block text-body-sm font-medium px-3 py-1 rounded-full bg-muted text-muted-foreground mt-2">
                    {plan.badge}
                  </span>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">/licença/mês</span>
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className={`h-5 w-5 text-${plan.color} shrink-0 mt-0.5`} />
                        <span className={`text-sm ${feature.startsWith('Tudo do') ? 'font-semibold' : ''}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button 
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full ${plan.popular 
                      ? 'bg-success hover:bg-success/90' 
                      : 'bg-primary hover:bg-primary-dark'
                    } text-white`}
                  >
                    {plan.id === 'enterprise' ? 'Falar com Especialista' : 'Começar Agora'}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-container">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
          Comparativo de Recursos
        </h2>
        <p className="md:hidden text-center text-xs text-muted-foreground mb-6">
          Deslize para o lado para comparar →
        </p>
        <div className="hidden md:block mb-8" />
        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left py-4 px-4 font-semibold">Recurso</th>
                <th className="text-center py-4 px-4 font-semibold">Starter</th>
                <th className="text-center py-4 px-4 font-semibold text-success">Professional</th>
                <th className="text-center py-4 px-4 font-semibold text-warning">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((feature, index) => (
                <tr key={feature.name} className={index % 2 === 0 ? 'bg-muted/30' : ''}>
                  <td className="py-3 px-4 text-sm">{feature.name}</td>
                  <td className="text-center py-3 px-4">
                    {typeof feature.starter === 'string' ? (
                      <span className="font-semibold text-primary">{feature.starter}</span>
                    ) : feature.starter ? (
                      <Check className="h-5 w-5 text-primary mx-auto" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                    )}
                  </td>
                  <td className="text-center py-3 px-4 bg-success/5">
                    {typeof feature.professional === 'string' ? (
                      <span className="font-semibold text-success">{feature.professional}</span>
                    ) : feature.professional ? (
                      <Check className="h-5 w-5 text-success mx-auto" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                    )}
                  </td>
                  <td className="text-center py-3 px-4 bg-warning/5">
                    {typeof feature.enterprise === 'string' ? (
                      <span className="font-semibold text-warning">{feature.enterprise}</span>
                    ) : feature.enterprise ? (
                      <Check className="h-5 w-5 text-warning mx-auto" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-container bg-muted/30">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Perguntas Frequentes
        </h2>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="h-5 w-5 text-primary shrink-0" />
                    {faq.question}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pl-8">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <NinjaOneFooter />

      <NinjaOneLeadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        selectedPlan={selectedPlan}
      />
    </div>
  );
};

export default NinjaOnePlanos;

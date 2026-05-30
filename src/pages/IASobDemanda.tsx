import { motion } from 'framer-motion';
import {
  Sparkles, Megaphone, MessageSquareHeart, TrendingUp, Cog,
  Bot, ScanText, BarChart3, ShoppingBag, Target, Brain,
  Wallet, FileSpreadsheet, ArrowRight, Download, CheckCircle2,
  Lightbulb, Rocket, Focus,
} from 'lucide-react';
import Header from '@/components/Header';
import BackToHub from '@/components/BackToHub';
import Footer from '@/components/Footer';
import RouteSEO from '@/components/seo/RouteSEO';

interface Pillar {
  id: string;
  number: string;
  title: string;
  intro: string;
  icon: React.ComponentType<{ className?: string }>;
  items: { icon: React.ComponentType<{ className?: string }>; title: string; description: string; meta: string }[];
}

const pillars: Pillar[] = [
  {
    id: 'marketing',
    number: '01',
    title: 'Marketing & Criação de Conteúdo',
    intro: 'Acelere a produção criativa e a performance de campanhas com IA generativa de baixo custo.',
    icon: Megaphone,
    items: [
      { icon: Sparkles, title: 'Geração para redes sociais', description: 'ChatGPT ou Canva criam legendas, roteiros, calendários e artes em minutos — no seu tom de voz.', meta: 'Ferramentas · ChatGPT · Canva' },
      { icon: ShoppingBag, title: 'Descrições de produtos', description: 'IA gera descrições persuasivas e otimizadas para SEO no e-commerce, aumentando a chance de conversão.', meta: 'Ganho · +conversão de vitrine' },
      { icon: Target, title: 'Criação de campanhas', description: 'Análise de público-alvo e sugestão de segmentações com melhor retorno em Meta Ads e Google Ads.', meta: 'Plataformas · Meta · Google' },
    ],
  },
  {
    id: 'cx',
    number: '02',
    title: 'Atendimento ao Cliente (CX)',
    intro: 'Atenda 24/7, leia o sentimento do cliente em escala e resolva antes da reclamação virar avaliação ruim.',
    icon: MessageSquareHeart,
    items: [
      { icon: Bot, title: 'Chatbots inteligentes', description: 'WhatsApp e site respondem dúvidas frequentes, agendam consultas e rastreiam pedidos sem fila de espera.', meta: 'Canais · WhatsApp · Site' },
      { icon: ScanText, title: 'Análise de sentimentos', description: 'IA lê avaliações no Google, Instagram e Facebook para identificar satisfação ou risco — e responder rápido.', meta: 'Fontes · Google · Instagram · Facebook' },
    ],
  },
  {
    id: 'vendas',
    number: '03',
    title: 'Vendas & Gestão Comercial',
    intro: 'Preveja demanda, entenda objeções e automatize cobranças para melhorar fluxo de caixa e taxa de fechamento.',
    icon: TrendingUp,
    items: [
      { icon: BarChart3, title: 'Previsão de demanda', description: 'Histórico de vendas alimenta IA que projeta demanda futura — evita ruptura e excesso de estoque.', meta: 'Impacto · estoque + caixa' },
      { icon: Brain, title: 'Análise de objeções', description: 'Transcrições de WhatsApp e e-mails revelam por que o cliente não fechou — e como ajustar a abordagem.', meta: 'Insumo · CRM + WhatsApp' },
      { icon: Wallet, title: 'Gestão de cobranças', description: 'Réguas automatizadas com mensagens personalizadas para inadimplentes melhoram o fluxo de caixa.', meta: 'Resultado · −inadimplência' },
    ],
  },
  {
    id: 'operacoes',
    number: '04',
    title: 'Operações & Gestão Administrativa',
    intro: 'Transforme planilhas em dashboards e elimine trabalho manual no backoffice.',
    icon: Cog,
    items: [
      { icon: BarChart3, title: 'Análise de dados & KPIs', description: 'IA transforma planilhas complexas em dashboards visuais que mostram exatamente onde se perde dinheiro.', meta: 'Output · dashboards visuais' },
      { icon: FileSpreadsheet, title: 'Automação de documentos', description: 'Digitalização de notas fiscais, extração automática de dados e organização do financeiro (ex.: Contabilizei).', meta: 'Exemplo · Contabilizei' },
    ],
  },
];

const stats = [
  { value: '4', label: 'Pilares estratégicos' },
  { value: '10', label: 'Aplicações práticas' },
  { value: '24/7', label: 'Atendimento contínuo' },
  { value: '90d', label: 'Para o primeiro resultado' },
];

const steps = [
  { icon: Lightbulb, title: 'Não é preciso ser especialista', description: 'As ferramentas atuais usam conversas em linguagem natural. Se você descreve o problema em uma frase, já sabe usar IA.' },
  { icon: Rocket, title: 'Comece pequeno', description: 'Escolha uma tarefa repetitiva (responder dúvidas, redigir descrições) e use uma ferramenta gratuita ou de baixo custo para automatizá-la.', meta: 'ChatGPT · Gemini · Claude' },
  { icon: Focus, title: 'Foque no contexto', description: 'Forneça dados claros sobre o seu negócio. Quanto mais específico o contexto, melhor o resultado.', meta: '"Tenho uma padaria e quero…"' },
];

const IASobDemanda = () => {
  const whatsappLink = 'https://wa.me/5562984401090?text=Quero%20aplicar%20IA%20na%20minha%20empresa%20com%20a%20HelpDigital';

  return (
    <div className="min-h-screen bg-background">
      <RouteSEO
        title="IA Sob Demanda para PMEs | HelpDigital"
        description="Aplicação prática de IA em Marketing, Atendimento, Vendas e Operações. Diagnóstico, implantação e acompanhamento por especialistas HelpDigital."
        path="/ia-sob-demanda"
        ogImage="/og-ia-sob-demanda.png"
        ogImageAlt="IA Sob Demanda — Marketing, Atendimento, Vendas e Operações"
      />
      <Header />


      <main className="pt-24 sm:pt-28">
        {/* Breadcrumb */}
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 pt-4">
          <BackToHub />
        </div>

        {/* Hero */}
        <section className="max-w-[900px] mx-auto px-4 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-20">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 text-caption-xs font-bold uppercase tracking-wider text-brand-orange bg-card px-2.5 py-1 rounded-md mb-5"
          >
            <Sparkles className="w-3.5 h-3.5" /> Relatório Executivo · Marketing · CX · Vendas · Operações
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl sm:text-5xl md:text-display font-extrabold text-foreground leading-[1.1] tracking-tight mb-5"
          >
            IA Operacional para{' '}
            <span className="text-brand-orange">Pequenas e Médias Empresas</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-subheading text-muted-foreground max-w-[700px] mb-8"
          >
            Um guia prático em quatro pilares para PMEs que querem ganhar produtividade com Inteligência Artificial
            sem virar especialistas — começando hoje, com ferramentas acessíveis e ROI mensurável.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-col sm:flex-row gap-3 mb-12"
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground font-semibold rounded-md px-[17px] py-[7px] transition-colors"
            >
              Falar com um consultor <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/relatorio-ia-helpdigital.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-[18px] font-semibold text-navy hover:text-brand-orange transition-colors"
            >
              <Download className="w-5 h-5" /> Baixar PDF
            </a>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-lg p-5 text-center"
              >
                <span className="block text-3xl sm:text-display font-extrabold text-brand-orange mb-1">{s.value}</span>
                <span className="block text-body-xs font-semibold text-muted-foreground">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pillars */}
        <section className="max-w-[900px] mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
          <div className="text-center mb-12">
            <span className="inline-block text-caption-xs font-bold uppercase tracking-wider text-graphite mb-2">
              Os quatro pilares
            </span>
            <h2 className="text-3xl sm:text-display font-extrabold text-foreground mb-3">
              Onde a IA gera resultado primeiro
            </h2>
            <p className="text-subheading text-muted-foreground max-w-[640px] mx-auto">
              Cada pilar mostra aplicações concretas, ferramentas conhecidas e o ganho que sua empresa percebe.
            </p>
          </div>

          <div className="space-y-12 sm:space-y-16">
            {pillars.map((pillar, idx) => (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                {/* Pillar header */}
                <header className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-sm bg-brand-orange flex items-center justify-center text-brand-orange-foreground shrink-0">
                    <pillar.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <div className="flex-1 pt-1">
                    <span className="block text-caption-xs font-bold uppercase tracking-wider text-graphite mb-1">
                      Pilar {pillar.number}
                    </span>
                    <h3 className="text-2xl sm:text-heading font-extrabold text-foreground leading-tight mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-body text-muted-foreground">{pillar.intro}</p>
                  </div>
                </header>

                {/* Pillar items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch sm:pl-[68px]">
                  {pillar.items.map((item) => (
                    <div
                      key={item.title}
                      className="bg-card rounded-lg p-5 sm:p-6 transition-shadow duration-200 hover:shadow-things h-full flex flex-col"
                    >
                      <div className="w-9 h-9 rounded-sm bg-background border border-border flex items-center justify-center mb-3">
                        <item.icon className="w-4 h-4 text-navy" />
                      </div>
                      <h4 className="text-subheading font-bold text-foreground mb-1.5">{item.title}</h4>
                      <p className="text-body text-muted-foreground mb-3 flex-1">{item.description}</p>
                      <span className="inline-block self-start text-body-xs font-semibold text-graphite bg-background border border-border px-2.5 py-1 rounded-md">
                        {item.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* How to start */}
        <section className="bg-card border-y border-border py-section sm:py-20">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <span className="inline-block text-caption-xs font-bold uppercase tracking-wider text-graphite mb-2">
                Próximos passos
              </span>
              <h2 className="text-3xl sm:text-display font-extrabold text-foreground mb-3">
                Como começar
              </h2>
              <p className="text-subheading text-muted-foreground max-w-[640px] mx-auto">
                Você não precisa de cientistas de dados nem de orçamento de multinacional. O ponto de partida é uma única tarefa repetitiva e uma ferramenta gratuita.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-background rounded-lg p-5 sm:p-6 border border-border h-full flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-sm bg-brand-orange text-brand-orange-foreground flex items-center justify-center font-extrabold text-body-xs">
                      {i + 1}
                    </span>
                    <step.icon className="w-5 h-5 text-navy" />
                  </div>
                  <h4 className="text-subheading font-bold text-foreground mb-1.5">{step.title}</h4>
                  <p className="text-body text-muted-foreground mb-3 flex-1">{step.description}</p>
                  {step.meta && (
                    <span className="inline-block self-start text-body-xs font-semibold text-graphite bg-card border border-border px-2.5 py-1 rounded-md">
                      {step.meta}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Service CTA — IA sob demanda */}
        <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-section sm:py-20">
          <div className="bg-card rounded-lg p-8 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 text-caption-xs font-bold uppercase tracking-wider text-brand-orange bg-background border border-border px-2.5 py-1 rounded-md mb-4">
                  <Sparkles className="w-3.5 h-3.5" /> Serviço sob demanda
                </span>
                <h2 className="text-3xl sm:text-heading font-extrabold text-foreground leading-tight mb-3">
                  Quer aplicar isso na sua empresa?
                </h2>
                <p className="text-body text-muted-foreground mb-6 max-w-[560px]">
                  A HelpDigital implementa IA com governança, segurança e ROI mensurável — sem você trocar de fornecedor de TI.
                  Diagnóstico, prova de conceito em 30 dias e operação assistida até a sua equipe assumir.
                </p>

                <ul className="space-y-2 mb-6">
                  {[
                    'Diagnóstico gratuito do seu fluxo atual',
                    'Prova de conceito (PoC) em até 30 dias',
                    'Integração com WhatsApp, CRM, ERP e planilhas existentes',
                    'Treinamento da sua equipe + governança e LGPD',
                  ].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-body text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-brand-orange mt-1 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground font-semibold rounded-md px-[17px] py-[7px] transition-colors"
                  >
                    Falar com um consultor <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/relatorio-ia-helpdigital.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-body-xs font-semibold text-navy hover:text-brand-orange transition-colors"
                  >
                    <Download className="w-4 h-4" /> Baixar relatório completo (PDF)
                  </a>
                </div>
                <p className="text-body-sm text-muted-foreground mt-4">
                  contato@helpdigitalti.com.br · (62) 98440-1090
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default IASobDemanda;

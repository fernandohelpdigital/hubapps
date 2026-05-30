import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Building2, MapPin, Layers, Check, MessageCircle, Sparkles, Database } from 'lucide-react';
import BackToHub from '@/components/BackToHub';
import { z } from 'zod';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { toast } from '@/hooks/use-toast';
import RouteSEO from '@/components/seo/RouteSEO';

type PackageId = 'segmento' | 'cidade' | 'porte';

const packages: Array<{
  id: PackageId;
  icon: typeof Building2;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  highlight?: boolean;
}> = [
  {
    id: 'segmento',
    icon: Layers,
    name: 'Pacote por Segmento',
    tagline: 'Foco em nicho (CNAE)',
    description: 'Leads filtrados pelo CNAE/segmento que sua equipe domina. Ideal para vertical sales.',
    features: [
      'Filtro por CNAE principal e secundário',
      'Até 3 segmentos por assinatura',
      'Atualização mensal',
      'Dados de contato + sócios',
      'Suporte por WhatsApp',
    ],
  },
  {
    id: 'cidade',
    icon: MapPin,
    name: 'Pacote por Cidade',
    tagline: 'Operação local / regional',
    description: 'Leads concentrados em cidades ou regiões específicas. Perfeito para franqueados e equipes territoriais.',
    features: [
      'Filtro por cidade, estado ou DDD',
      'Até 5 cidades por assinatura',
      'Mapa de calor da concentração',
      'Dados de contato + endereço',
      'Suporte por WhatsApp',
    ],
    highlight: true,
  },
  {
    id: 'porte',
    icon: Building2,
    name: 'Pacote por Porte',
    tagline: 'ICP por faturamento e funcionários',
    description: 'Empresas filtradas por porte, faturamento estimado e número de funcionários. Para vendas consultivas e enterprise.',
    features: [
      'Filtros: MEI, ME, EPP, Médio, Grande',
      'Faixas de faturamento estimado',
      'Faixa de número de funcionários',
      'Sinais de oportunidade (presença digital)',
      'Suporte prioritário',
    ],
  },
];

const requestSchema = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome completo').max(100),
  email: z.string().trim().email('E-mail inválido').max(255),
  whatsapp: z.string().trim().min(10, 'WhatsApp inválido').max(20),
  empresa: z.string().trim().max(120).optional().or(z.literal('')),
  detalhes: z.string().trim().max(500).optional().or(z.literal('')),
});

const WHATSAPP_NUMBER = '5562985139000';

const BuscaLeadsPage = () => {
  const [selected, setSelected] = useState<PackageId>('cidade');
  const [form, setForm] = useState({ nome: '', email: '', whatsapp: '', empresa: '', detalhes: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const selectedPkg = packages.find(p => p.id === selected)!;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const parsed = requestSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((iss) => {
        const key = iss.path[0] as string;
        if (!fieldErrors[key]) fieldErrors[key] = iss.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setSubmitting(true);

    const lines = [
      `Olá! Tenho interesse no BuscaLeads (parceria com Big Data Corp).`,
      ``,
      `📦 Pacote: ${selectedPkg.name}`,
      `👤 Nome: ${parsed.data.nome}`,
      `✉️ E-mail: ${parsed.data.email}`,
      `📱 WhatsApp: ${parsed.data.whatsapp}`,
      parsed.data.empresa ? `🏢 Empresa: ${parsed.data.empresa}` : null,
      parsed.data.detalhes ? `📝 Detalhes: ${parsed.data.detalhes}` : null,
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    toast({
      title: 'Solicitação enviada!',
      description: 'Continue a conversa com nosso consultor no WhatsApp.',
    });

    setForm({ nome: '', email: '', whatsapp: '', empresa: '', detalhes: '' });
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <RouteSEO
        title="BuscaLeads | Prospecção B2B Inteligente — HelpDigital"
        description="Listas qualificadas de leads B2B por segmento, cidade ou porte. Encontre clientes ideais em segundos e acelere sua prospecção com a HelpDigital."
        path="/buscaleads"
        ogImage="/og-buscaleads.png"
        ogImageAlt="BuscaLeads — Prospecção B2B Inteligente"
      />
      <a href="#planos" className="skip-link">Pular para os pacotes</a>
      <Header />


      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-12 sm:pt-36 sm:pb-16 bg-gradient-hero text-white overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(hsl(0 0% 100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            }}
          />

          <div className="relative max-w-[900px] mx-auto px-4 sm:px-6">
            <BackToHub tone="dark" className="mb-4" />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-[640px]"
            >
              <span className="inline-flex items-center gap-1.5 bg-white/15 border border-white/25 backdrop-blur-sm rounded-md px-2.5 py-1 text-caption-xs font-bold uppercase tracking-wider mb-4">
                <Database className="w-3.5 h-3.5" /> Parceria Big Data Corp
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-display font-extrabold text-white leading-[1.1] tracking-tight mb-4">
                Leads B2B segmentados,{' '}
                <span className="text-gradient-brand">prontos para abordagem</span>
              </h1>
              <p className="text-base sm:text-subheading text-white/95 leading-relaxed mb-6">
                Pacotes mensais de leads filtrados por segmento, cidade ou porte —
                com dados de contato, sócios e sinais de oportunidade.
                Mais de 60 milhões de empresas brasileiras na base.
              </p>
              <a
                href="#solicitar"
                className="group inline-flex items-center gap-2 bg-gradient-brand text-cta-foreground font-semibold rounded-md px-5 py-2.5 transition-all duration-300 shadow-glow-orange hover:shadow-glow-orange-lg hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
                Solicitar pacote
              </a>
            </motion.div>
          </div>
        </section>

        {/* Pacotes */}
        <section id="planos" className="max-w-[900px] mx-auto px-4 sm:px-6 py-section sm:py-20">
          <div className="text-center mb-10 sm:mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-display font-extrabold text-foreground mb-3"
            >
              Escolha o pacote ideal
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-subheading text-muted-foreground"
            >
              Selecione abaixo e use o formulário para receber uma proposta sob medida.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-20px items-stretch">
            {packages.map((pkg, index) => {
              const Icon = pkg.icon;
              const active = selected === pkg.id;
              return (
                <motion.button
                  key={pkg.id}
                  type="button"
                  onClick={() => {
                    setSelected(pkg.id);
                    document.getElementById('solicitar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  aria-pressed={active}
                  className={`card-lift text-left bg-card rounded-lg p-card flex flex-col h-full
                    border-2 transition-all
                    ${active ? 'border-brand-orange shadow-glow-orange' : 'border-transparent shadow-things hover:shadow-lift'}
                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                >
                  <div className="flex items-start justify-between mb-15px">
                    <div className="w-12 h-12 rounded-sm bg-gradient-brand flex items-center justify-center shadow-glow-orange">
                      <Icon className="w-6 h-6 text-brand-orange-foreground" />
                    </div>
                    {pkg.highlight && (
                      <span className="text-caption-xs font-bold uppercase tracking-wider bg-brand-orange/10 text-brand-orange px-2 py-0.5 rounded-md">
                        Popular
                      </span>
                    )}
                  </div>
                  <h3 className="text-subheading font-bold text-foreground mb-1">{pkg.name}</h3>
                  <p className="text-body-sm font-semibold text-graphite mb-10px">{pkg.tagline}</p>
                  <p className="text-body text-muted-foreground mb-15px flex-1">{pkg.description}</p>
                  <ul className="space-y-6px mb-15px">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-body-xs text-foreground">
                        <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <span className={`text-body-xs font-bold inline-flex items-center gap-1 ${active ? 'text-brand-orange' : 'text-navy'}`}>
                    {active ? '✓ Selecionado' : 'Selecionar este pacote →'}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Formulário */}
        <section id="solicitar" className="bg-card py-section sm:py-20">
          <div className="max-w-[640px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-heading font-extrabold text-foreground mb-2">
                Solicitar <span className="text-gradient-brand">{selectedPkg.name}</span>
              </h2>
              <p className="text-body text-muted-foreground">
                Preencha abaixo. Levamos você direto ao WhatsApp do consultor.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-background rounded-lg p-card sm:p-24px shadow-things space-y-15px"
            >
              <div>
                <label htmlFor="nome" className="block text-body-xs font-semibold text-foreground mb-1.5">
                  Nome completo *
                </label>
                <input
                  id="nome"
                  type="text"
                  maxLength={100}
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  required
                  aria-invalid={!!errors.nome}
                  aria-describedby={errors.nome ? 'err-nome' : undefined}
                />
                {errors.nome && <p id="err-nome" className="text-caption-xs text-destructive mt-1">{errors.nome}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-15px">
                <div>
                  <label htmlFor="email" className="block text-body-xs font-semibold text-foreground mb-1.5">
                    E-mail *
                  </label>
                  <input
                    id="email"
                    type="email"
                    maxLength={255}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    required
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && <p id="err-email" className="text-caption-xs text-destructive mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="whatsapp" className="block text-body-xs font-semibold text-foreground mb-1.5">
                    WhatsApp *
                  </label>
                  <input
                    id="whatsapp"
                    type="tel"
                    maxLength={20}
                    placeholder="(11) 99999-9999"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    required
                    aria-invalid={!!errors.whatsapp}
                    aria-describedby={errors.whatsapp ? 'err-whatsapp' : undefined}
                  />
                  {errors.whatsapp && <p id="err-whatsapp" className="text-caption-xs text-destructive mt-1">{errors.whatsapp}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="empresa" className="block text-body-xs font-semibold text-foreground mb-1.5">
                  Empresa
                </label>
                <input
                  id="empresa"
                  type="text"
                  maxLength={120}
                  value={form.empresa}
                  onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                />
              </div>

              <div>
                <label htmlFor="detalhes" className="block text-body-xs font-semibold text-foreground mb-1.5">
                  Conte sobre o público que você quer alcançar
                </label>
                <textarea
                  id="detalhes"
                  rows={3}
                  maxLength={500}
                  placeholder={
                    selected === 'segmento'
                      ? 'Ex.: Clínicas odontológicas em Goiânia com até 5 funcionários.'
                      : selected === 'cidade'
                      ? 'Ex.: Comércios em Aparecida de Goiânia e Senador Canedo.'
                      : 'Ex.: Indústrias com faturamento entre R$ 5M e R$ 20M.'
                  }
                  value={form.detalhes}
                  onChange={(e) => setForm({ ...form, detalhes: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-input bg-background text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring resize-none"
                />
                <p className="text-caption-xs text-muted-foreground mt-1">{form.detalhes.length}/500</p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary-gradient group justify-center gap-2 w-full hover:shadow-glow-orange-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <MessageCircle className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                Enviar para o WhatsApp do consultor
              </button>

              <p className="text-caption-xs text-muted-foreground text-center">
                Ao enviar, você abre uma conversa no WhatsApp com a HelpDigital.
              </p>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BuscaLeadsPage;

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Monitor, 
  Cog, 
  Shield, 
  Users, 
  Globe, 
  TrendingUp, 
  DollarSign,
  Server,
  Download,
  Smartphone,
  Link as LinkIcon,
  ChevronRight,
  Zap
} from 'lucide-react';
import NinjaOneHeader from '@/components/ninjaone/NinjaOneHeader';
import NinjaOneFooter from '@/components/ninjaone/NinjaOneFooter';
import BackToHub from '@/components/BackToHub';
import { motion } from 'framer-motion';
import RouteSEO from '@/components/seo/RouteSEO';

const stats = [
  { value: '35.000+', label: 'Clientes Globalmente', icon: Users },
  { value: '70%', label: 'Crescimento Anual', icon: TrendingUp },
  { value: '140+', label: 'Países Atendidos', icon: Globe },
  { value: '$500M+', label: 'ARR em 2025', icon: DollarSign },
];

const benefits = [
  {
    icon: Monitor,
    title: 'Visibilidade Completa',
    description: 'Monitore todos os dispositivos em tempo real de um único console centralizado.'
  },
  {
    icon: Cog,
    title: 'Automação Inteligente',
    description: 'Automatize tarefas repetitivas e reduza até 70% da carga de trabalho operacional.'
  },
  {
    icon: Shield,
    title: 'Segurança Avançada',
    description: 'Patch management automatizado com IA e proteção contra vulnerabilidades.'
  },
];

const features = [
  { icon: Server, title: 'Monitoramento Remoto (RMM)', description: 'Visualize status, alertas e performance de todos os endpoints em tempo real.' },
  { icon: Shield, title: 'Gerenciamento de Patches', description: 'Aplicação automática de patches com IA para priorização inteligente.' },
  { icon: Download, title: 'Backup Automatizado', description: 'Proteção de dados com backup contínuo e recuperação rápida.' },
  { icon: Monitor, title: 'Controle Remoto', description: 'Acesse e resolva problemas remotamente com conexão segura.' },
  { icon: Smartphone, title: 'Gestão de Dispositivos Móveis (MDM)', description: 'Gerencie smartphones e tablets da mesma console.' },
  { icon: LinkIcon, title: 'Integrações', description: 'Conecte com Microsoft Intune, ServiceNow e outras ferramentas.' },
];

const NinjaOneIndex = () => {
  return (
    <div className="min-h-screen bg-background">
      <RouteSEO
        title="NinjaOne | Gestão de TI Unificada — HelpDigital"
        description="Plataforma de monitoramento, segurança e controle de endpoints. NinjaOne com suporte HelpDigital: visitas técnicas presenciais e atendimento em português."
        path="/ninjaone"
        ogImage="/og-ninjaone.png"
        ogImageAlt="NinjaOne — Monitoramento, Segurança e Controle de Endpoints"
      />
      <NinjaOneHeader />


      {/* Hero Section — light theme, consistent with HelpDigital hub */}
      <section className="relative overflow-hidden bg-background border-b border-border pt-24 pb-12 sm:pt-28 sm:pb-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--navy)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--navy)) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        <div className="section-container relative">
          <BackToHub className="mb-6" />
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] text-foreground">
                Simplifique a Gestão de TI com{' '}
                <span className="text-brand-orange">NinjaOne</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl">
                Plataforma Unificada de Operações de TI para Monitoramento, Segurança e Controle de Endpoints
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-cta hover:bg-cta-hover text-cta-foreground font-semibold px-8"
                >
                  <Link to="/ninjaone/planos">
                    Conheça Nossos Planos
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-border bg-transparent text-foreground hover:bg-secondary hover:text-foreground"
                >
                  <a
                    href="https://wa.me/5562985139000?text=Ol%C3%A1!%20Quero%20agendar%20uma%20demo%20do%20NinjaOne."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Agendar Demo
                  </a>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-brand-orange/15 to-transparent rounded-2xl p-1">
                <div className="bg-card backdrop-blur-sm rounded-md p-6 border border-border shadow-lift">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border">
                      <Monitor className="h-5 w-5 text-brand-orange" />
                      <span className="text-sm text-foreground">120 Endpoints Monitorados</span>
                      <span className="ml-auto text-xs text-success font-medium">● Online</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border">
                      <Shield className="h-5 w-5 text-success" />
                      <span className="text-sm text-foreground">15 Patches Pendentes</span>
                      <span className="ml-auto text-xs text-warning font-medium">● Atenção</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border">
                      <Zap className="h-5 w-5 text-warning" />
                      <span className="text-sm text-foreground">CPU Média: 45%</span>
                      <span className="ml-auto text-xs text-success font-medium">● Normal</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Por que escolher NinjaOne?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A plataforma líder mundial em gerenciamento automatizado de endpoints
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl p-6 border border-border card-hover"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <benefit.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-navy text-white py-section sm:py-20">
        <div className="section-container py-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Funcionalidades Principais
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tudo o que você precisa para gerenciar sua infraestrutura de TI
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LATAM Expansion Section */}
      <section className="bg-gradient-to-br from-primary/10 to-transparent py-section sm:py-20">
        <div className="section-container py-0">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Expandindo na <span className="text-primary">América Latina</span>
              </h2>
              <ul className="space-y-4">
                {[
                  'Suporte em Português e Espanhol',
                  'Investimento significativo em expansão LATAM',
                  'Plataforma cloud-native adaptada ao mercado brasileiro',
                  'Conformidade com regulamentações locais'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center">
                      <ChevronRight className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 rounded-full bg-primary/20 flex items-center justify-center">
                  <Globe className="h-32 w-32 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Pronto para simplificar sua TI?
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
          Conheça nossos planos e descubra como a NinjaOne pode transformar a gestão de endpoints da sua empresa.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-cta hover:bg-cta-hover text-cta-foreground font-semibold px-10"
        >
          <Link to="/ninjaone/planos">
            Ver Planos e Preços
            <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </section>

      <NinjaOneFooter />
    </div>
  );
};

export default NinjaOneIndex;

import { App } from '@/types/app';

export const apps: App[] = [
  // ===== APPS DISPONÍVEIS =====
  {
    id: 0,
    nome: "NinjaOne",
    descricao: "Plataforma líder mundial em gerenciamento automatizado de endpoints (RMM)",
    descricaoCompleta: "NinjaOne é a plataforma unificada de operações de TI para monitoramento, segurança e controle de endpoints. Com crescimento de 70% ao ano e mais de 35.000 clientes em 140 países, oferece monitoramento remoto, patch management automatizado com IA, backup, MDM e integrações enterprise.",
    categoria: "Gestão",
    status: "disponivel",
    icone: "Server",
    url: "/ninjaone",
    paraQuemE: "Empresas de todos os portes que precisam gerenciar sua infraestrutura de TI, MSPs, prestadores de suporte técnico e equipes de TI internas que buscam automação e visibilidade completa dos endpoints.",
    oqueFaz: "Monitora todos os dispositivos em tempo real de um único console, automatiza patch management com IA, realiza backups automatizados, oferece controle remoto seguro, gerencia dispositivos móveis (MDM) e integra com ferramentas enterprise como Microsoft Intune e ServiceNow.",
    comoConseguirClientes: "Demonstre quanto tempo e dinheiro a empresa perde gerenciando TI manualmente. Mostre o ROI: redução de 70% na carga de trabalho operacional, prevenção de vulnerabilidades de segurança e visibilidade completa. Ofereça trial de 14 dias e calcule o custo por endpoint."
  },
  {
    id: 1,
    nome: "Calculadora da Improdutividade",
    descricao: "Você sabe quanto perde por uso incorreto da internet e dos computadores na sua empresa?",
    descricaoCompleta: "A Calculadora da Improdutividade mostra em números reais quanto uma empresa perde financeiramente por não ter uma TI estruturada e por manter a internet liberada sem controle. Transforma problemas invisíveis em prejuízos tangíveis que justificam o investimento em tecnologia.",
    categoria: "Vendas",
    status: "disponivel",
    icone: "Calculator",
    url: "https://calculadora.helpdigitalti.com.br",
    paraQuemE: "Profissionais de TI, empresas de suporte técnico, MSPs e franqueados HelpDigital que querem mostrar para potenciais clientes o real impacto financeiro de não investir em tecnologia de qualidade.",
    oqueFaz: "Calcula quanto uma empresa perde em dinheiro por ter uma TI deficiente: tempo perdido com computadores lentos, funcionários navegando em redes sociais, sistemas fora do ar, retrabalho por falta de backup, entre outros. Gera um relatório visual do prejuízo mensal e anual.",
    comoConseguirClientes: "Use a calculadora como ferramenta de prospecção: ofereça gratuitamente para empresários uma análise de quanto eles estão perdendo por mês. Quando virem o número real de prejuízo (geralmente milhares de reais), a contratação do serviço de TI se justifica sozinha. É a porta de entrada perfeita para fechar contratos."
  },
  {
    id: 2,
    nome: "Whats CRM",
    descricao: "Controle, gerencie e otimize o trabalho do seu time comercial com inteligência",
    descricaoCompleta: "O Whats CRM é a solução completa para gestão comercial integrada ao WhatsApp. Dashboard executiva para gestores, perfis detalhados de clientes, resumos automáticos de conversas e métricas de desempenho da equipe de vendas. Transforme conversas em dados estratégicos.",
    categoria: "Vendas",
    status: "disponivel",
    icone: "MessageSquare",
    whatsapp: "5562985139000",
    paraQuemE: "Empresas com equipe comercial que usa WhatsApp como principal canal de vendas: imobiliárias, concessionárias, clínicas, escolas, e-commerces e qualquer negócio que precisa gerenciar vendedores e acompanhar resultados.",
    oqueFaz: "Centraliza todas as conversas do WhatsApp comercial, cria perfis automáticos de clientes, gera resumos de cada atendimento, mede tempo de resposta, taxa de conversão e desempenho individual. Dashboard completa para o gestor acompanhar tudo em tempo real.",
    comoConseguirClientes: "Pergunte ao dono: 'Você sabe quantos clientes seu vendedor deixou de responder hoje?' A maioria não tem controle. Ofereça uma semana de teste mostrando métricas que ele nunca viu antes. Quando ele perceber que está perdendo vendas por falta de gestão, fecha sozinho."
  },
  {
    id: 3,
    nome: "HelpBackup",
    descricao: "Backup automático em nuvem para proteger os dados da sua empresa",
    descricaoCompleta: "HelpBackup é uma solução completa de proteção de dados com backup automático em nuvem, criptografia AES 256-bits e armazenamento em datacenters de alta segurança.",
    categoria: "Segurança",
    status: "disponivel",
    icone: "CloudUpload",
    whatsapp: "5562985139000",
    paraQuemE: "Empresas de todos os portes que precisam proteger dados críticos: escritórios de contabilidade, advocacia, clínicas, comércios.",
    oqueFaz: "Backup automático que elimina falhas humanas, criptografia de ponta, versionamento de arquivos, monitoramento contínuo e restauração rápida.",
    comoConseguirClientes: "Pergunte ao empresário: 'Se seu servidor pegasse fogo hoje, você perderia quantos anos de trabalho?' A maioria não tem backup confiável. Mostre casos reais de empresas que perderam tudo e quanto custa recuperar (ou a impossibilidade de recuperar)."
  },
  {
    id: 4,
    nome: "FinanceiroFácil",
    descricao: "Controle financeiro simplificado para pequenos negócios",
    descricaoCompleta: "Sistema completo de gestão financeira que simplifica o controle de receitas, despesas, contas a pagar e receber. Interface intuitiva desenvolvida especialmente para empreendedores que não são da área financeira.",
    categoria: "Gestão",
    status: "disponivel",
    icone: "Wallet",
    whatsapp: "5562985139000",
    paraQuemE: "Pequenos e médios empresários, profissionais liberais, clínicas, escritórios e comércios que precisam organizar suas finanças de forma simples e eficiente.",
    oqueFaz: "Controla fluxo de caixa, emite boletos, gerencia contas a pagar e receber, categoriza despesas automaticamente, gera relatórios gerenciais e permite conciliação bancária simplificada.",
    comoConseguirClientes: "Pergunte: 'Você sabe exatamente quanto lucrou no mês passado?' ou 'Tem controle real sobre todas as contas a receber?'. Ofereça um diagnóstico gratuito da saúde financeira atual e mostre o que está sendo perdido por falta de organização."
  },
  {
    id: 5,
    nome: "AgendaPro",
    descricao: "Sistema de agendamento online para prestadores de serviço",
    descricaoCompleta: "Plataforma completa de agendamento online com confirmação automática, lembretes por WhatsApp, gestão de horários e integração com Google Calendar. Elimine conflitos de agenda e reduza faltas.",
    categoria: "Produtividade",
    status: "disponivel",
    icone: "Calendar",
    whatsapp: "5562985139000",
    paraQuemE: "Clínicas médicas e odontológicas, salões de beleza, barbearias, personal trainers, psicólogos, nutricionistas e qualquer prestador de serviço que trabalhe com agendamentos.",
    oqueFaz: "Permite agendamento online 24/7, envia lembretes automáticos, gerencia múltiplos profissionais e salas, controla histórico de clientes, reduz no-shows e libera horários cancelados automaticamente.",
    comoConseguirClientes: "Mostre quanto o cliente perde com horários vazios e cancelamentos de última hora. Calcule o prejuízo de 'furos' na agenda. Ofereça período de teste mostrando a redução imediata de faltas com os lembretes automáticos."
  },
  {
    id: 6,
    nome: "LeadCapture",
    descricao: "Captação e gestão de leads via WhatsApp",
    descricaoCompleta: "Sistema inteligente de captura de leads que integra formulários, landing pages e WhatsApp. Qualifica leads automaticamente, distribui para vendedores e acompanha toda a jornada até o fechamento.",
    categoria: "Vendas",
    status: "disponivel",
    icone: "Target",
    url: "https://leadcapture.helpdigitalti.com.br",
    whatsapp: "5562985139000",
    paraQuemE: "Empresas que investem em marketing digital, corretores de imóveis, escolas, academias, clínicas e qualquer negócio que gera leads online e precisa convertê-los em vendas.",
    oqueFaz: "Captura leads de múltiplas fontes, qualifica automaticamente com pontuação, distribui inteligentemente para a equipe, integra com WhatsApp para contato imediato e rastreia toda a jornada até a conversão.",
    comoConseguirClientes: "Pergunte: 'Quantos leads você recebe por dia e quantos viram clientes?' Mostre a taxa de conversão atual e quanto dinheiro está sendo deixado na mesa. Demonstre como a resposta rápida e automática aumenta conversões."
  },
  {
    id: 7,
    nome: "EstoquePlus",
    descricao: "Gestão de estoque com alertas inteligentes",
    descricaoCompleta: "Sistema completo de controle de estoque com alertas de ruptura, curva ABC, rastreamento de movimentações, controle de validade e relatórios de giro. Evite perdas e otimize capital parado.",
    categoria: "Operações",
    status: "disponivel",
    icone: "Package",
    whatsapp: "5562985139000",
    paraQuemE: "Comércios, distribuidoras, farmácias, mercados, lojas de autopeças, restaurantes e qualquer negócio que trabalhe com produtos físicos em estoque.",
    oqueFaz: "Controla entradas e saídas, alerta quando produtos estão acabando, identifica itens parados, rastreia validade de perecíveis, gera curva ABC para decisões de compra e oferece relatórios de lucratividade por produto.",
    comoConseguirClientes: "Mostre quanto o cliente perde com: produtos vencidos no estoque, rupturas que causam vendas perdidas, capital parado em produtos que não giram. Calcule o prejuízo real e mostre como o sistema se paga rapidamente."
  },

  // ===== APPS EM DESENVOLVIMENTO =====
  {
    id: 8,
    nome: "DocSign",
    descricao: "Assinatura digital de contratos e documentos",
    descricaoCompleta: "Plataforma de assinatura eletrônica com validade jurídica para agilizar fechamento de contratos. Envie documentos, colete assinaturas digitais e armazene tudo com segurança certificada.",
    categoria: "Documentos",
    status: "desenvolvimento",
    icone: "FileSignature",
    whatsapp: "5562985139000",
    paraQuemE: "Empresas que precisam coletar assinaturas de clientes, funcionários ou parceiros: RH para admissões, vendas para contratos, jurídico para documentos legais.",
    oqueFaz: "Permite criar, enviar e coletar assinaturas digitais com validade jurídica. Rastreia status de cada documento, envia lembretes automáticos e armazena tudo com certificação digital.",
    comoConseguirClientes: "Em desenvolvimento - Lançamento previsto para Q2 2026. Cadastre-se na lista de espera para ser o primeiro a testar."
  },
  {
    id: 9,
    nome: "SuporteTech",
    descricao: "Central de tickets e suporte ao cliente",
    descricaoCompleta: "Sistema completo de help desk para gerenciar solicitações de suporte. Priorização automática, SLA configurável, base de conhecimento integrada e métricas de satisfação do cliente.",
    categoria: "Atendimento",
    status: "desenvolvimento",
    icone: "Headphones",
    whatsapp: "5562985139000",
    paraQuemE: "Empresas de TI, software houses, e-commerces e qualquer negócio que precisa gerenciar volume de solicitações de suporte de forma profissional.",
    oqueFaz: "Centraliza todos os chamados em um único lugar, prioriza automaticamente por urgência, define SLAs, permite colaboração da equipe e mede satisfação dos clientes após resolução.",
    comoConseguirClientes: "Em desenvolvimento - Lançamento previsto para Q3 2026. Entre em contato para conhecer os planos de early access."
  },
  {
    id: 10,
    nome: "CRMaster",
    descricao: "Gestão completa do relacionamento com clientes",
    descricaoCompleta: "CRM robusto e completo que unifica toda a jornada do cliente: desde o primeiro contato até pós-venda. Pipeline visual, automações de follow-up, integração com email e WhatsApp.",
    categoria: "Vendas",
    status: "desenvolvimento",
    icone: "Users",
    whatsapp: "5562985139000",
    paraQuemE: "Empresas B2B, consultorias, agências e negócios com ciclo de vendas complexo que precisam gerenciar relacionamentos de longo prazo com clientes.",
    oqueFaz: "Gerencia todo o funil de vendas, automatiza follow-ups, registra histórico completo de interações, prevê vendas futuras e identifica oportunidades de upsell e cross-sell.",
    comoConseguirClientes: "Em desenvolvimento - Beta fechado em Q2 2026. Vagas limitadas para empresas parceiras testarem antes do lançamento oficial."
  },

  // ===== APPS EM BREVE =====
  {
    id: 11,
    nome: "RelatóriosPro",
    descricao: "Dashboards e relatórios automáticos do negócio",
    descricaoCompleta: "Business Intelligence simplificado que conecta suas diferentes fontes de dados e gera dashboards visuais automáticos. KPIs em tempo real para decisões baseadas em dados.",
    categoria: "Analytics",
    status: "embreve",
    icone: "BarChart3",
    whatsapp: "5562985139000",
    paraQuemE: "Gestores e empresários que precisam ter visão consolidada do negócio sem depender de planilhas manuais ou relatórios complexos.",
    oqueFaz: "Integra dados de vendas, financeiro, estoque e marketing em dashboards visuais. Atualização automática, alertas de anomalias e relatórios prontos para apresentações.",
    comoConseguirClientes: "Em breve - Previsão de lançamento Q4 2026. Cadastre seu interesse para receber notificações de lançamento e condições especiais."
  },
  {
    id: 12,
    nome: "NotaFácil",
    descricao: "Emissão automática de notas fiscais",
    descricaoCompleta: "Emissão de NFe, NFSe e NFCe totalmente automatizada e integrada com seu sistema de vendas. Cumprimento fiscal simplificado com envio automático para contabilidade.",
    categoria: "Fiscal",
    status: "embreve",
    icone: "Receipt",
    whatsapp: "5562985139000",
    paraQuemE: "Comércios, prestadores de serviço e e-commerces que precisam emitir notas fiscais e querem automatizar esse processo integrando com vendas.",
    oqueFaz: "Emite notas automaticamente após cada venda, calcula impostos corretamente, envia XML para contabilidade, gerencia certificados digitais e mantém backup de todas as notas.",
    comoConseguirClientes: "Em breve - Previsão de lançamento Q1 2027. Entre na lista VIP para garantir desconto no primeiro ano de uso."
  }
];

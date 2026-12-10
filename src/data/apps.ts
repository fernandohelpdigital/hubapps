import { App } from '@/types/app';

export const apps: App[] = [
  // ===== APPS DISPONÍVEIS =====
  {
    id: 12,
    nome: "HelpERP",
    descricao: "Sistema de gestão empresarial completo para você revender e lucrar até 70%",
    descricaoCompleta: "O HelpERP é um sistema de gestão empresarial completo que você pode revender para seus clientes com margens de lucro de até 70%. Ofereça uma solução profissional de ERP com módulos financeiro, fiscal, estoque, vendas e muito mais. Gere receita recorrente e fidelize seus clientes com uma ferramenta robusta e fácil de usar.",
    categoria: "Gestão",
    status: "disponivel",
    icone: "Building2",
    url: "/helperp",
    // Credencial de demo NUNCA entra no bundle deste site público.
    // Incidente 2026-06-12: senha real do ERP exposta — rotacionada.
    demoUrl: "https://erp.helpdigitalti.com.br",
    paraQuemE: "Franqueados HelpDigital e profissionais de TI que querem aumentar seu faturamento revendendo um ERP completo para empresas de todos os portes.",
    oqueFaz: "Sistema completo de gestão empresarial com módulos de financeiro, fiscal, estoque, vendas, compras, controle de caixa, emissão de notas fiscais e relatórios gerenciais. Tudo o que o cliente precisa para gerenciar o negócio em um só lugar.",
    comoConseguirClientes: "Mostre ao empresário quanto tempo e dinheiro ele perde sem um sistema de gestão. Ofereça uma demonstração gratuita do HelpERP e destaque os benefícios: controle financeiro, redução de erros e visão completa do negócio. Use a Central de Vendas (ajuda.vendaerp.com.br) para se capacitar."
  },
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
    skipLeadCapture: true,
    paraQuemE: "Profissionais de TI, empresas de suporte técnico, MSPs e franqueados HelpDigital que querem mostrar para potenciais clientes o real impacto financeiro de não investir em tecnologia de qualidade.",
    oqueFaz: "Calcula quanto uma empresa perde em dinheiro por ter uma TI deficiente: tempo perdido com computadores lentos, funcionários navegando em redes sociais, sistemas fora do ar, retrabalho por falta de backup, entre outros. Gera um relatório visual do prejuízo mensal e anual.",
    comoConseguirClientes: "Use a calculadora como ferramenta de prospecção: ofereça gratuitamente para empresários uma análise de quanto eles estão perdendo por mês. Quando virem o número real de prejuízo (geralmente milhares de reais), a contratação do serviço de TI se justifica sozinha. É a porta de entrada perfeita para fechar contratos."
  },
  {
    id: 13,
    nome: "Raio X TI",
    descricao: "Diagnóstico completo da infraestrutura de TI da sua empresa",
    descricaoCompleta: "O Raio X TI analisa toda a infraestrutura tecnológica da empresa — rede, servidores, estações de trabalho e segurança — gerando um relatório detalhado com pontos críticos e recomendações de melhoria. Ferramenta essencial para prospecção e fechamento de contratos de TI.",
    categoria: "Vendas",
    status: "disponivel",
    icone: "SearchCheck",
    url: "https://diagnostico.helpdigitalti.com.br",
    skipLeadCapture: true,
    paraQuemE: "Profissionais de TI, MSPs e franqueados HelpDigital que precisam de uma ferramenta de diagnóstico para identificar problemas e oportunidades na infraestrutura de TI dos clientes.",
    oqueFaz: "Realiza uma análise completa da infraestrutura de TI da empresa: avalia rede, servidores, estações de trabalho, segurança, backup e políticas de TI. Gera um relatório visual com score de maturidade e recomendações prioritárias.",
    comoConseguirClientes: "Ofereça o diagnóstico gratuito como porta de entrada para empresários. Ao mostrar os riscos e falhas da TI atual com dados concretos, o empresário entende a urgência de investir. É a ferramenta perfeita para abrir portas e fechar contratos."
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
    status: "desenvolvimento",
    icone: "Wallet",
    whatsapp: "5562985139000",
    paraQuemE: "Pequenos e médios empresários, profissionais liberais, clínicas, escritórios e comércios que precisam organizar suas finanças de forma simples e eficiente.",
    oqueFaz: "Controla fluxo de caixa, emite boletos, gerencia contas a pagar e receber, categoriza despesas automaticamente, gera relatórios gerenciais e permite conciliação bancária simplificada.",
    comoConseguirClientes: "Em desenvolvimento - Lançamento previsto para Q2 2026. Cadastre-se na lista de espera para ser o primeiro a testar."
  },
  {
    id: 5,
    nome: "Dashboard PLUS",
    descricao: "Dashboards estratégicos para PMEs apoiarem decisões diárias",
    descricaoCompleta: "Dashboards estratégicos sob medida para PMEs, ajudando empresários e decisores nas tomadas de decisão diárias. Indicadores financeiros, comerciais e operacionais consolidados em uma única visão clara, atualizada e acionável.",
    categoria: "Gestão",
    status: "disponivel",
    icone: "BarChart3",
    whatsapp: "5562985139000",
    ctaLabel: "Sob demanda",
    paraQuemE: "Pequenos e médios empresários, gestores, diretores e decisores que precisam acompanhar indicadores em tempo real para tomar decisões mais rápidas e embasadas.",
    oqueFaz: "Consolida dados de vendas, finanças, operação e marketing em dashboards visuais sob medida. Conecta planilhas, ERPs e sistemas legados, automatiza KPIs e entrega visões executivas atualizadas.",
    comoConseguirClientes: "Mostre ao cliente quanto tempo a equipe gasta montando relatórios manuais e o custo de decidir 'no achismo'. Ofereça um diagnóstico gratuito dos indicadores atuais e proponha um piloto sob demanda."
  },
  {
    id: 6,
    nome: "BuscaLeads",
    descricao: "Pacotes de leads segmentados por nicho, porte e cidade",
    descricaoCompleta: "BuscaLeads é o motor de prospecção da HelpDigital em parceria estratégica com a Big Data Corp — referência nacional em inteligência de dados de empresas brasileiras. Você assina pacotes mensais que entregam leads B2B já filtrados por segmento (CNAE), porte, faturamento estimado, cidade, estado, regime tributário, presença digital e muito mais. Sua equipe comercial recebe listas atualizadas, com dados de contato e enriquecimento, prontas para abordagem ativa.\n\n📦 Como funcionam os pacotes:\n• Starter — leads/mês para um único segmento e cidade\n• Pro — múltiplos segmentos + filtros por porte e faturamento\n• Enterprise — volume sob medida, multi-região, com enriquecimento avançado e API\n\n🤝 Parceria Big Data Corp: acesso a base com mais de 60 milhões de empresas brasileiras, atualização contínua e profundidade de informação que prospecção fria nunca alcança.",
    categoria: "Vendas",
    status: "disponivel",
    icone: "Target",
    url: "/buscaleads",
    whatsapp: "5562985139000",
    ctaLabel: "Ver pacotes e solicitar",
    skipLeadCapture: true,
    paraQuemE: "Times comerciais B2B, agências, consultorias, franqueados HelpDigital, SDRs e empresas que dependem de prospecção ativa contínua e querem leads ricos em informação — não apenas nome e telefone.",
    oqueFaz: "Filtra a base Big Data por segmento (CNAE), porte, faturamento estimado, cidade/estado, regime tributário e presença digital. Entrega listas mensais via planilha, painel ou API, com dados cadastrais, sócios, contatos e sinais de oportunidade para abordagens mais certeiras.",
    comoConseguirClientes: "Mostre o custo real da prospecção fria sem dados (horas perdidas, baixa conversão, equipe desmotivada). Ofereça uma amostra gratuita de 20-30 leads do nicho/cidade do prospect para ele sentir a qualidade. Em seguida, proponha o pacote mensal mais aderente ao volume e segmentação dele."
  },
  {
    id: 14,
    nome: "HelpClinic",
    descricao: "Gestão completa para clínicas, com site que agenda sozinho, WhatsApp com IA e BPA do SUS",
    descricaoCompleta: "O HelpClinic junta numa assinatura só o site da clínica com agendamento e sinal no Pix, a agenda, a recepção com caixa, o prontuário com especialidades em 3D (cardiologia, odontologia e fisioterapia), o WhatsApp com IA, o CRM de recuperação, o financeiro e o BPA do SUS com auditoria anti-glosa. Cobrança por clínica, a partir de R$ 197 por mês, com teste grátis de 14 dias. Você revende e ganha 30% recorrente mais a implantação.",
    categoria: "Gestão",
    status: "disponivel",
    icone: "Stethoscope",
    url: "https://clinic.helpdigitalti.com.br",
    ctaLabel: "Conhecer o HelpClinic",
    paraQuemE: "Clínicas médicas, odontológicas, de fisioterapia e consultórios com 1 a 10 profissionais, incluindo clínicas credenciadas ao SUS que precisam gerar o BPA todo mês.",
    oqueFaz: "Site da clínica que agenda e cobra o sinal no Pix, agenda com encaixes e confirmação, recepção com fila, chamada na TV e caixa, prontuário com CID-10 e SIGTAP, WhatsApp com IA (a clínica usa a própria conta de IA), CRM de faltas e retornos, financeiro com repasse e o arquivo do BPA por prefeitura. Planos Essencial (R$ 197, até 2 profissionais), Profissional (R$ 397, até 5) e Clínica+ (R$ 697, até 10).",
    comoConseguirClientes: "Mostre ao dono da clínica quanto ele perde com cadeira vazia e falta sem aviso, e compare a conta: com 5 profissionais o iClinic Plus custa R$ 645 e o Feegow Plus R$ 995, enquanto o HelpClinic Profissional custa R$ 397 já com IA no WhatsApp. Ofereça os 14 dias grátis e cobre a implantação de R$ 490, que fica com você. Clínicas do SUS: destaque o BPA automático que segura a glosa antes de enviar."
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
  }
];

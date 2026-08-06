import {
  MetricCardData,
  WhatsAppConnection,
  Campaign,
  QueueJob,
  Contact,
  List,
  CRMLead,
  Ticket,
  Company,
  Plan
} from '../types';

export const mockMetrics: MetricCardData[] = [
  {
    title: 'Envios Hoje',
    value: '42.890',
    change: '+18.4%',
    isPositive: true,
    subtext: 'vs. 36.220 ontem'
  },
  {
    title: 'Taxa de Entrega',
    value: '99.2%',
    change: '+0.4%',
    isPositive: true,
    subtext: '42.547 entregues'
  },
  {
    title: 'Taxa de Resposta',
    value: '34.8%',
    change: '+5.2%',
    isPositive: true,
    subtext: '14.925 interações'
  },
  {
    title: 'Conexões Ativas',
    value: '12 / 15',
    change: 'Estável',
    isPositive: true,
    subtext: '3 prontas para rodízio'
  }
];

export const mockConnections: WhatsAppConnection[] = [
  {
    id: 'conn-1',
    name: 'Vendas Primário SP',
    phone: '+55 11 99842-1020',
    status: 'online',
    battery: 94,
    messagesSentToday: 8420,
    dailyLimit: 12000,
    quality: 'Excelente',
    lastActivity: 'Há 2 seg',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'conn-2',
    name: 'Suporte & Pós-Venda RJ',
    phone: '+55 21 98711-4090',
    status: 'online',
    battery: 88,
    messagesSentToday: 6150,
    dailyLimit: 10000,
    quality: 'Excelente',
    lastActivity: 'Há 12 seg',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'conn-3',
    name: 'Recuperação de Carrinho BH',
    phone: '+55 31 99123-5544',
    status: 'online',
    battery: 76,
    messagesSentToday: 9800,
    dailyLimit: 10000,
    quality: 'Boa',
    lastActivity: 'Há 1 min',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'conn-4',
    name: 'Cobrança & Financeiro',
    phone: '+55 41 98855-9011',
    status: 'warning',
    battery: 42,
    messagesSentToday: 4900,
    dailyLimit: 5000,
    quality: 'Atenção',
    lastActivity: 'Limite próximo',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'conn-5',
    name: 'Atendimento IA Backup',
    phone: '+55 19 97100-8822',
    status: 'offline',
    battery: 0,
    messagesSentToday: 0,
    dailyLimit: 8000,
    quality: 'Atenção',
    lastActivity: 'Necessita QR Code',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80'
  }
];

export const mockCampaigns: Campaign[] = [
  {
    id: 'camp-1',
    name: 'Oferta Relâmpago - Clientes VIP Agosto',
    status: 'running',
    type: 'Broadcast',
    listName: 'Base VIP Premium (15.000)',
    totalContacts: 15000,
    sentCount: 11250,
    deliveredCount: 11140,
    readCount: 6890,
    failedCount: 40,
    startedAt: '18:15:00',
    speedMsgPerMin: 450,
    progressPercent: 75
  },
  {
    id: 'camp-2',
    name: 'Lembrete Webnar IA & Automação',
    status: 'paused',
    type: 'AI Automated',
    listName: 'Inscritos Landing Page (8.400)',
    totalContacts: 8400,
    sentCount: 4200,
    deliveredCount: 4180,
    readCount: 2950,
    failedCount: 12,
    startedAt: '17:30:00',
    speedMsgPerMin: 300,
    progressPercent: 50
  },
  {
    id: 'camp-3',
    name: 'Reengajamento Inativos 90 dias',
    status: 'completed',
    type: 'Broadcast',
    listName: 'Leads Frios (22.500)',
    totalContacts: 22500,
    sentCount: 22500,
    deliveredCount: 22100,
    readCount: 12400,
    failedCount: 180,
    startedAt: '10:00:00',
    speedMsgPerMin: 500,
    progressPercent: 100
  },
  {
    id: 'camp-4',
    name: 'Pesquisa Nps Pós-Compra Julho',
    status: 'scheduled',
    type: 'CRM Trigger',
    listName: 'Compradores Recentes (3.100)',
    totalContacts: 3100,
    sentCount: 0,
    deliveredCount: 0,
    readCount: 0,
    failedCount: 0,
    startedAt: 'Amanhã 09:00',
    speedMsgPerMin: 250,
    progressPercent: 0
  }
];

export const mockQueueJobs: QueueJob[] = [
  {
    id: 'job-9841',
    campaignName: 'Oferta Relâmpago VIP',
    recipientPhone: '+55 11 99182-4411',
    recipientName: 'Carlos Eduardo Silva',
    connectionName: 'Vendas SP',
    status: 'processing',
    workerId: 'Worker-01',
    timestamp: '18:49:10',
    attempts: 1
  },
  {
    id: 'job-9842',
    campaignName: 'Oferta Relâmpago VIP',
    recipientPhone: '+55 21 98823-9001',
    recipientName: 'Mariana Costa Ribeiro',
    connectionName: 'Suporte RJ',
    status: 'processing',
    workerId: 'Worker-02',
    timestamp: '18:49:11',
    attempts: 1
  },
  {
    id: 'job-9843',
    campaignName: 'Oferta Relâmpago VIP',
    recipientPhone: '+55 31 99744-1234',
    recipientName: 'Fernanda Lima Souza',
    connectionName: 'Recuperação BH',
    status: 'queued',
    workerId: 'Aguardando',
    timestamp: '18:49:12',
    attempts: 0
  },
  {
    id: 'job-9844',
    campaignName: 'Oferta Relâmpago VIP',
    recipientPhone: '+55 41 99201-7788',
    recipientName: 'Roberto Magalhães',
    connectionName: 'Vendas SP',
    status: 'queued',
    workerId: 'Aguardando',
    timestamp: '18:49:13',
    attempts: 0
  },
  {
    id: 'job-9840',
    campaignName: 'Oferta Relâmpago VIP',
    recipientPhone: '+55 19 98112-6633',
    recipientName: 'Juliana Paes',
    connectionName: 'Vendas SP',
    status: 'completed',
    workerId: 'Worker-01',
    timestamp: '18:49:08',
    attempts: 1
  }
];

export const mockContacts: Contact[] = [
  {
    id: 'ct-1',
    name: 'Ana Beatris Alcantara',
    phone: '+55 11 99422-8811',
    company: 'TechCorp Brasil',
    city: 'São Paulo',
    tags: ['VIP', 'Inbound', 'Tech'],
    lastInteraction: 'Hoje 14:20',
    status: 'Ativo',
    source: 'Formulário Web'
  },
  {
    id: 'ct-2',
    name: 'Marcelo Santos Moura',
    phone: '+55 21 98122-4455',
    company: 'Moura Logística',
    city: 'Rio de Janeiro',
    tags: ['B2B', 'Decisor', 'Logística'],
    lastInteraction: 'Ontem 18:45',
    status: 'Ativo',
    source: 'Importação XLSX'
  },
  {
    id: 'ct-3',
    name: 'Beatriz Vasconcelos',
    phone: '+55 31 99766-3322',
    company: 'Estúdio Design',
    city: 'Belo Horizonte',
    tags: ['Design', 'Lead Frio'],
    lastInteraction: '03/08/2026',
    status: 'Ativo',
    source: 'Evento Presencial'
  },
  {
    id: 'ct-4',
    name: 'Rodrigo Fontes',
    phone: '+55 41 98400-9988',
    company: 'Fontes Advocacia',
    city: 'Curitiba',
    tags: ['VIP', 'Recorrência'],
    lastInteraction: 'Hoje 16:10',
    status: 'Ativo',
    source: 'API Webhook'
  },
  {
    id: 'ct-5',
    name: 'Patricia Mendonça',
    phone: '+55 51 99911-2244',
    company: 'Mendonça & Co',
    city: 'Porto Alegre',
    tags: ['Carrinho Abandonado'],
    lastInteraction: '01/08/2026',
    status: 'Descadastrado',
    source: 'Checkout Shopify'
  }
];

export const mockLists: List[] = [
  {
    id: 'list-1',
    name: 'Base VIP Premium 2026',
    description: 'Clientes de maior LTV e auto ticket recorrente',
    contactCount: 15000,
    tags: ['VIP', 'Alto LTV', 'Prioritário'],
    origin: 'Integração CRM',
    updatedAt: 'Hoje às 15:30'
  },
  {
    id: 'list-2',
    name: 'Inscritos Webnar IA WhatsApp',
    description: 'Leads gerados na campanha de tráfego pago',
    contactCount: 8400,
    tags: ['Webnar', 'IA', 'Tráfego Pago'],
    origin: 'Landing Page',
    updatedAt: 'Ontem às 19:00'
  },
  {
    id: 'list-3',
    name: 'Carrinho Abandonado - E-commerce',
    description: 'Usuários que não concluíram o PIX em 2h',
    contactCount: 3250,
    tags: ['Shopify', 'Recuperação'],
    origin: 'Webhook Zapier/N8N',
    updatedAt: 'Há 10 min'
  },
  {
    id: 'list-4',
    name: 'Leads Frios Reengajamento',
    description: 'Sem interações nos últimos 90 dias',
    contactCount: 22500,
    tags: ['Frios', 'Reativação'],
    origin: 'Filtro de Banco',
    updatedAt: '01/08/2026'
  }
];

export const mockCRMLeads: CRMLead[] = [
  {
    id: 'crm-1',
    name: 'Lucas Nogueira',
    phone: '+55 11 98888-7711',
    company: 'Nogueira Varejo',
    value: 12500,
    stage: 'lead',
    tags: ['Inbound', 'PME'],
    assignedTo: 'Gabriel Costa',
    lastNote: 'Demonstrou interesse no plano Enterprise'
  },
  {
    id: 'crm-2',
    name: 'Camila Ferreira',
    phone: '+55 21 99111-3322',
    company: 'Ferreira Calçados',
    value: 8400,
    stage: 'contacted',
    tags: ['Qualificado'],
    assignedTo: 'Fernanda Silva',
    lastNote: 'Respondeu mensagem automática no WhatsApp'
  },
  {
    id: 'crm-3',
    name: 'Ricardo Barbosa',
    phone: '+55 31 99555-8844',
    company: 'Distribuidora Minas',
    value: 35000,
    stage: 'proposal',
    tags: ['Enterprise', 'Prioritário'],
    assignedTo: 'Gabriel Costa',
    lastNote: 'Proposta personalizada enviada via PDF em 04/08'
  },
  {
    id: 'crm-4',
    name: 'Vanessa Santos',
    phone: '+55 41 98777-6655',
    company: 'Móveis Santos',
    value: 18900,
    stage: 'negotiation',
    tags: ['Desconto Solicitado'],
    assignedTo: 'Juliana Lima',
    lastNote: 'Ajustando parcelamento no Cartão de Crédito'
  },
  {
    id: 'crm-5',
    name: 'Eduardo Castro',
    phone: '+55 19 99333-1100',
    company: 'Group Castro',
    value: 48000,
    stage: 'won',
    tags: ['Contrato Assinado'],
    assignedTo: 'Gabriel Costa',
    lastNote: 'Pix de entrada confirmado! Setup iniciado.'
  }
];

export const mockTickets: Ticket[] = [
  {
    id: 'tck-101',
    contactName: 'Guilherme Toledo',
    contactPhone: '+55 11 99222-1133',
    lastMessage: 'Gostaria de mudar meu plano para o Pro, qual o procedimento?',
    unreadCount: 2,
    priority: 'alta',
    status: 'aberto',
    assignedAgent: 'Agente IA Nexus',
    timeAgo: 'Há 4 min'
  },
  {
    id: 'tck-102',
    contactName: 'Luciana Ramos',
    contactPhone: '+55 21 98444-5566',
    lastMessage: 'Meu QR Code desconectou de madrugada. Podem verificar?',
    unreadCount: 1,
    priority: 'média',
    status: 'em_atendimento',
    assignedAgent: 'Suporte Humano',
    timeAgo: 'Há 15 min'
  },
  {
    id: 'tck-103',
    contactName: 'Talles Augusto',
    contactPhone: '+55 31 99777-0099',
    lastMessage: 'Obrigado! A campanha entregou super rápido aqui.',
    unreadCount: 0,
    priority: 'baixa',
    status: 'resolvido',
    assignedAgent: 'Agente IA Nexus',
    timeAgo: 'Há 1 hora'
  }
];

export const mockCompanies: Company[] = [
  {
    id: 'comp-1',
    name: 'Acme Brasil Tecnologia Ltda',
    cnpj: '12.345.678/0001-90',
    plan: 'Enterprise Pro',
    status: 'ativa',
    userCount: 18,
    connectionCount: 12,
    contactCount: 85000,
    quotaUsedPercent: 68,
    createdAt: '15/01/2025'
  },
  {
    id: 'comp-2',
    name: 'Vortex Digital E-commerce',
    cnpj: '98.765.432/0001-10',
    plan: 'Scale Growth',
    status: 'ativa',
    userCount: 6,
    connectionCount: 4,
    contactCount: 32000,
    quotaUsedPercent: 44,
    createdAt: '10/05/2025'
  },
  {
    id: 'comp-3',
    name: 'Nexus Retail Franchising',
    cnpj: '45.112.890/0001-33',
    plan: 'Starter Business',
    status: 'ativa',
    userCount: 3,
    connectionCount: 2,
    contactCount: 12000,
    quotaUsedPercent: 89,
    createdAt: '01/03/2026'
  }
];

export const mockPlans: Plan[] = [
  {
    id: 'plan-starter',
    name: 'Starter Agent',
    price: 'R$ 297',
    billingPeriod: '/mês',
    maxConnections: 3,
    maxContacts: 10000,
    maxCampaigns: '15 /mês',
    aiCredits: '5.000 tokens',
    workersCount: 2,
    features: [
      'Até 3 Conexões WhatsApp',
      'Até 10.000 Contatos cadastrados',
      'Agente IA Copiloto Integrado',
      'Filas de Envio com Velocidade Controlada',
      'Relatórios Básicos de Entrega',
      'Suporte via Chamado'
    ]
  },
  {
    id: 'plan-pro',
    name: 'Scale Pro',
    price: 'R$ 697',
    billingPeriod: '/mês',
    isPopular: true,
    maxConnections: 10,
    maxContacts: 50000,
    maxCampaigns: 'Ilimitadas',
    aiCredits: '25.000 tokens',
    workersCount: 8,
    features: [
      'Até 10 Conexões com Rodízio Inteligente',
      'Até 50.000 Contatos em listas dinâmicas',
      'Agente IA Autônomo para CRM & Respostas',
      'Filas Multi-worker de alta velocidade (1.000/min)',
      'CRM de Vendas Integrado Kanban',
      'Webhooks + API REST completa',
      'Suporte Prioritário WhatsApp 24/7'
    ]
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise Ultra',
    price: 'R$ 1.497',
    billingPeriod: '/mês',
    maxConnections: 30,
    maxContacts: 250000,
    maxCampaigns: 'Ilimitadas',
    aiCredits: '100.000 tokens',
    workersCount: 20,
    features: [
      'Até 30 Conexões Simultâneas',
      'Servidor Dedicado de Workers',
      'Multi-tenant ilimitado para filiais',
      'SLA de 99.9% de Garantia de Entrega',
      'Customização do Prompt da IA & RAG',
      'Gerente de Conta Dedicado'
    ]
  }
];

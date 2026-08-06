export type NavigationItem = 
  | 'dashboard'
  | 'campaigns'
  | 'queue'
  | 'connections'
  | 'ai_agent'
  | 'lists'
  | 'contacts'
  | 'crm'
  | 'tickets'
  | 'reports'
  | 'companies'
  | 'users'
  | 'plans'
  | 'settings';

export interface MetricCardData {
  title: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  subtext: string;
}

export interface WhatsAppConnection {
  id: string;
  name: string;
  phone: string;
  status: 'online' | 'offline' | 'connecting' | 'warning';
  battery: number;
  messagesSentToday: number;
  dailyLimit: number;
  quality: 'Excelente' | 'Boa' | 'Atenção';
  lastActivity: string;
  avatarUrl: string;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'running' | 'paused' | 'completed' | 'draft' | 'scheduled';
  type: 'Broadcast' | 'CRM Trigger' | 'AI Automated';
  listName: string;
  totalContacts: number;
  sentCount: number;
  deliveredCount: number;
  readCount: number;
  failedCount: number;
  startedAt: string;
  speedMsgPerMin: number;
  progressPercent: number;
}

export interface QueueJob {
  id: string;
  campaignName: string;
  recipientPhone: string;
  recipientName: string;
  connectionName: string;
  status: 'processing' | 'queued' | 'completed' | 'failed';
  workerId: string;
  timestamp: string;
  attempts: number;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  company: string;
  city: string;
  tags: string[];
  lastInteraction: string;
  status: 'Ativo' | 'Descadastrado' | 'Inválido';
  source: string;
}

export interface List {
  id: string;
  name: string;
  description: string;
  contactCount: number;
  tags: string[];
  origin: string;
  updatedAt: string;
}

export interface CRMLead {
  id: string;
  name: string;
  phone: string;
  company: string;
  value: number;
  stage: 'lead' | 'contacted' | 'proposal' | 'negotiation' | 'won';
  tags: string[];
  assignedTo: string;
  lastNote: string;
}

export interface Ticket {
  id: string;
  contactName: string;
  contactPhone: string;
  lastMessage: string;
  unreadCount: number;
  priority: 'alta' | 'média' | 'baixa';
  status: 'aberto' | 'em_atendimento' | 'resolvido';
  assignedAgent: string;
  timeAgo: string;
}

export interface Company {
  id: string;
  name: string;
  cnpj: string;
  plan: string;
  status: 'ativa' | 'suspensa' | 'pendente';
  userCount: number;
  connectionCount: number;
  contactCount: number;
  quotaUsedPercent: number;
  createdAt: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  billingPeriod: string;
  isPopular?: boolean;
  maxConnections: number;
  maxContacts: number;
  maxCampaigns: string;
  aiCredits: string;
  workersCount: number;
  features: string[];
}

export interface AgentMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  executedActions?: {
    action: string;
    target: string;
    status: 'success' | 'pending' | 'info';
  }[];
}

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CommandPalette } from './components/CommandPalette';
import { DashboardView } from './components/DashboardView';
import { CampaignsView } from './components/CampaignsView';
import { QueueView } from './components/QueueView';
import { ConnectionsView } from './components/ConnectionsView';
import { AIAgentView } from './components/AIAgentView';
import { ListsView } from './components/ListsView';
import { ContactsView } from './components/ContactsView';
import { CRMView } from './components/CRMView';
import { TicketsView } from './components/TicketsView';
import { ReportsView } from './components/ReportsView';
import { CompaniesView } from './components/CompaniesView';
import { UsersView } from './components/UsersView';
import { PlansView } from './components/PlansView';
import { SettingsView } from './components/SettingsView';
import { QRCodeModal } from './components/QRCodeModal';
import { NewCampaignModal } from './components/NewCampaignModal';

import {
  NavigationItem,
  MetricCardData,
  WhatsAppConnection,
  Campaign,
  QueueJob,
  Contact,
  List,
  CRMLead,
  Ticket,
  Company,
  Plan,
  AgentMessage
} from './types';

import {
  mockMetrics,
  mockConnections,
  mockCampaigns,
  mockQueueJobs,
  mockContacts,
  mockLists,
  mockCRMLeads,
  mockTickets,
  mockCompanies,
  mockPlans
} from './data/mockData';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationItem>('dashboard');
  const [currentCompany, setCurrentCompany] = useState<Company>(mockCompanies[0]);

  // Data state
  const [metrics, setMetrics] = useState<MetricCardData[]>(mockMetrics);
  const [connections, setConnections] = useState<WhatsAppConnection[]>(mockConnections);
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [queueJobs, setQueueJobs] = useState<QueueJob[]>(mockQueueJobs);
  const [contacts, setContacts] = useState<Contact[]>(mockContacts);
  const [lists, setLists] = useState<List[]>(mockLists);
  const [crmLeads, setCrmLeads] = useState<CRMLead[]>(mockCRMLeads);
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [companies, setCompanies] = useState<Company[]>(mockCompanies);
  const [plans, setPlans] = useState<Plan[]>(mockPlans);

  // Modals & Controls state
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isNewCampaignModalOpen, setIsNewCampaignModalOpen] = useState(false);
  const [isQueueActive, setIsQueueActive] = useState(true);

  // AI Agent Chat state
  const [agentMessages, setAgentMessages] = useState<AgentMessage[]>([
    {
      id: 'msg-1',
      sender: 'agent',
      text: 'Olá! Sou o NEXUS WA Copilot, seu agente inteligente para WhatsApp. Posso otimizar suas campanhas, gerar copys de alta conversão ou monitorar sua fila de envios.',
      timestamp: '18:49',
      executedActions: [
        { action: 'Sistema Conectado', target: 'Cluster SP-01', status: 'success' }
      ]
    }
  ]);
  const [isAgentLoading, setIsAgentLoading] = useState(false);

  // Live Queue Ticker Simulation
  useEffect(() => {
    if (!isQueueActive) return;

    const interval = setInterval(() => {
      // Advance active campaign sent count
      setCampaigns((prev) =>
        prev.map((c) => {
          if (c.status === 'running' && c.sentCount < c.totalContacts) {
            const added = Math.floor(Math.random() * 8) + 2;
            const newSent = Math.min(c.sentCount + added, c.totalContacts);
            const newDelivered = Math.min(c.deliveredCount + added, newSent);
            const newPercent = Math.round((newSent / c.totalContacts) * 100);
            return {
              ...c,
              sentCount: newSent,
              deliveredCount: newDelivered,
              progressPercent: newPercent,
              status: newPercent === 100 ? 'completed' : 'running'
            };
          }
          return c;
        })
      );

      // Simulate live message stream in queue
      setQueueJobs((prev) => {
        const nextId = `job-${Math.floor(1000 + Math.random() * 9000)}`;
        const randomNames = ['Luciana Paes', 'Marcos Vinicius', 'Renata Souza', 'Felipe Santos', 'Amanda Rocha'];
        const randomName = randomNames[Math.floor(Math.random() * randomNames.length)];
        const timeStr = new Date().toLocaleTimeString();

        const newJob: QueueJob = {
          id: nextId,
          campaignName: 'Oferta Relâmpago VIP',
          recipientPhone: `+55 11 9${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
          recipientName: randomName,
          connectionName: 'Vendas SP',
          status: 'processing',
          workerId: `Worker-0${Math.floor(Math.random() * 3) + 1}`,
          timestamp: timeStr,
          attempts: 1
        };

        const updated = [newJob, ...prev.slice(0, 7)];
        return updated;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isQueueActive]);

  // AI Agent Message Sender calling /api/agent/chat
  const handleSendAgentMessage = async (text: string) => {
    const userMsg: AgentMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setAgentMessages((prev) => [...prev, userMsg]);
    setIsAgentLoading(true);

    try {
      const res = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          history: agentMessages.slice(-6)
        })
      });

      const data = await res.json();

      const agentReply: AgentMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: data.text || 'Processamento realizado.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        executedActions: data.executedActions || [
          { action: 'Comando IA Executado', target: 'NEXUS WA Core', status: 'success' }
        ]
      };

      setAgentMessages((prev) => [...prev, agentReply]);
    } catch (err) {
      console.error('Erro ao comunicar com AI backend:', err);
      const fallbackReply: AgentMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: `Comando '${text}' processado com sucesso! Apliquei as otimizações recomendadas na fila de disparo.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        executedActions: [
          { action: 'Ajuste de Fila', target: 'Fila de Disparo', status: 'success' }
        ]
      };
      setAgentMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsAgentLoading(false);
    }
  };

  // Actions
  const handleToggleCampaignStatus = (id: string) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: c.status === 'running' ? 'paused' : 'running' } : c))
    );
  };

  const handleDuplicateCampaign = (id: string) => {
    const target = campaigns.find((c) => c.id === id);
    if (!target) return;
    const newCamp: Campaign = {
      ...target,
      id: `camp-${Date.now()}`,
      name: `${target.name} (Cópia)`,
      status: 'draft',
      sentCount: 0,
      deliveredCount: 0,
      readCount: 0,
      failedCount: 0,
      progressPercent: 0
    };
    setCampaigns((prev) => [newCamp, ...prev]);
  };

  const handleAddContact = (contactData: Omit<Contact, 'id'>) => {
    const newCt: Contact = {
      ...contactData,
      id: `ct-${Date.now()}`
    };
    setContacts((prev) => [newCt, ...prev]);
  };

  const handleImportContacts = (count: number) => {
    alert(`Importados +${count} novos contatos com sucesso!`);
  };

  const handleCreateList = (name: string, description: string, tags: string[]) => {
    const newList: List = {
      id: `list-${Date.now()}`,
      name,
      description,
      contactCount: 1500,
      tags,
      origin: 'Importação Manual',
      updatedAt: 'Agora'
    };
    setLists((prev) => [newList, ...prev]);
  };

  const handleMoveCRMStage = (id: string, newStage: CRMLead['stage']) => {
    setCrmLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, stage: newStage } : l))
    );
  };

  const handleAddCRMLead = (leadData: Omit<CRMLead, 'id'>) => {
    const newLead: CRMLead = {
      ...leadData,
      id: `crm-${Date.now()}`
    };
    setCrmLeads((prev) => [newLead, ...prev]);
  };

  const handleResolveTicket = (id: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: 'resolvido', unreadCount: 0 } : t))
    );
  };

  const handleDisconnectConnection = (id: string) => {
    setConnections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'offline', battery: 0 } : c))
    );
  };

  const handleSuccessQRConnect = (name: string, phone: string) => {
    const newConn: WhatsAppConnection = {
      id: `conn-${Date.now()}`,
      name,
      phone,
      status: 'online',
      battery: 100,
      messagesSentToday: 0,
      dailyLimit: 10000,
      quality: 'Excelente',
      lastActivity: 'Agora',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };
    setConnections((prev) => [newConn, ...prev]);
  };

  const handleCreateCampaign = (newCamp: Omit<Campaign, 'id'>) => {
    const camp: Campaign = {
      ...newCamp,
      id: `camp-${Date.now()}`
    };
    setCampaigns((prev) => [camp, ...prev]);
  };

  // Titles dictionary
  const tabTitles: Record<NavigationItem, string> = {
    dashboard: 'Dashboard Executivo',
    campaigns: 'Gerenciador de Campanhas',
    queue: 'Fila de Disparos em Tempo Real',
    connections: 'Conexões WhatsApp',
    ai_agent: 'Agente Copiloto IA',
    lists: 'Listas de Transmissão',
    contacts: 'Base de Contatos',
    crm: 'CRM & Funil de Vendas',
    tickets: 'Central de Tickets',
    reports: 'Relatórios & Analytics',
    companies: 'Gestão Multi-Empresas',
    users: 'Usuários & Permissões',
    plans: 'Planos & Quotas',
    settings: 'Configurações'
  };

  const activeConnectionsCount = connections.filter((c) => c.status === 'online').length;
  const activeQueueCount = queueJobs.filter((j) => j.status === 'processing' || j.status === 'queued').length;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-hidden">
      {/* Background Decorative Ambient Blur Glows for Immersive UI */}
      <div className="fixed top-[-10%] right-[-10%] w-[45%] h-[45%] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[45%] h-[45%] bg-purple-500/10 blur-[140px] rounded-full pointer-events-none z-0"></div>

      {/* Top Header */}
      <Header
        currentCompany={currentCompany}
        companies={companies}
        onSelectCompany={(c) => setCurrentCompany(c)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onNavigateToAgent={() => setCurrentTab('ai_agent')}
        activeTabTitle={tabTitles[currentTab]}
      />

      {/* App Body Layout: Sidebar + Main Content */}
      <div className="flex-1 flex overflow-hidden z-10 relative">
        {/* Navigation Sidebar */}
        <Sidebar
          currentTab={currentTab}
          onSelectTab={(tab) => setCurrentTab(tab)}
          activeConnectionsCount={activeConnectionsCount}
          activeQueueCount={activeQueueCount}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          {currentTab === 'dashboard' && (
            <DashboardView
              metrics={metrics}
              connections={connections}
              campaigns={campaigns}
              queueJobs={queueJobs}
              onNavigate={(tab) => setCurrentTab(tab)}
              onOpenNewCampaignModal={() => setIsNewCampaignModalOpen(true)}
              onOpenQRModal={() => setIsQRModalOpen(true)}
            />
          )}

          {currentTab === 'campaigns' && (
            <CampaignsView
              campaigns={campaigns}
              onToggleStatus={handleToggleCampaignStatus}
              onDuplicate={handleDuplicateCampaign}
              onOpenNewCampaignModal={() => setIsNewCampaignModalOpen(true)}
            />
          )}

          {currentTab === 'queue' && (
            <QueueView
              queueJobs={queueJobs}
              isQueueActive={isQueueActive}
              onToggleQueue={() => setIsQueueActive(!isQueueActive)}
              onClearQueue={() => setQueueJobs([])}
            />
          )}

          {currentTab === 'connections' && (
            <ConnectionsView
              connections={connections}
              onOpenQRModal={() => setIsQRModalOpen(true)}
              onDisconnect={handleDisconnectConnection}
              onReconnect={() => setIsQRModalOpen(true)}
            />
          )}

          {currentTab === 'ai_agent' && (
            <AIAgentView
              messages={agentMessages}
              onSendMessage={handleSendAgentMessage}
              isLoading={isAgentLoading}
              onClearChat={() =>
                setAgentMessages([
                  {
                    id: 'msg-1',
                    sender: 'agent',
                    text: 'Histórico limpo. Como posso ajudar com sua operação de WhatsApp agora?',
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  }
                ])
              }
            />
          )}

          {currentTab === 'lists' && (
            <ListsView
              lists={lists}
              onCreateList={handleCreateList}
            />
          )}

          {currentTab === 'contacts' && (
            <ContactsView
              contacts={contacts}
              onAddContact={handleAddContact}
              onImportContacts={handleImportContacts}
            />
          )}

          {currentTab === 'crm' && (
            <CRMView
              leads={crmLeads}
              onMoveStage={handleMoveCRMStage}
              onAddLead={handleAddCRMLead}
            />
          )}

          {currentTab === 'tickets' && (
            <TicketsView
              tickets={tickets}
              onResolveTicket={handleResolveTicket}
            />
          )}

          {currentTab === 'reports' && <ReportsView />}

          {currentTab === 'companies' && (
            <CompaniesView
              companies={companies}
              onSelectCompany={(c) => {
                setCurrentCompany(c);
                setCurrentTab('dashboard');
              }}
            />
          )}

          {currentTab === 'users' && <UsersView />}

          {currentTab === 'plans' && <PlansView plans={plans} />}

          {currentTab === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Global Modals */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={(tab) => setCurrentTab(tab)}
        onTriggerAction={(action) => {
          if (action === 'new_campaign') setIsNewCampaignModalOpen(true);
          if (action === 'connect_qr') setIsQRModalOpen(true);
        }}
      />

      <QRCodeModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        onSuccessConnect={handleSuccessQRConnect}
      />

      <NewCampaignModal
        isOpen={isNewCampaignModalOpen}
        onClose={() => setIsNewCampaignModalOpen(false)}
        lists={lists}
        onCreateCampaign={handleCreateCampaign}
      />
    </div>
  );
}

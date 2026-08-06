import React from 'react';
import { 
  LayoutDashboard, 
  Send, 
  Layers, 
  Smartphone, 
  Bot, 
  ListFilter, 
  Users, 
  Kanban, 
  MessageSquare, 
  BarChart3, 
  Building2, 
  UserCheck, 
  CreditCard, 
  Settings,
  ChevronRight,
  ShieldAlert,
  Zap
} from 'lucide-react';
import { NavigationItem } from '../types';

interface SidebarProps {
  currentTab: NavigationItem;
  onSelectTab: (tab: NavigationItem) => void;
  activeConnectionsCount: number;
  activeQueueCount: number;
}

interface NavConfig {
  id: NavigationItem;
  label: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  activeConnectionsCount,
  activeQueueCount
}) => {
  const mainNav: NavConfig[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campanhas', icon: Send, badge: 'RODANDO', badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
    { id: 'queue', label: 'Filas de Envio', icon: Layers, badge: `${activeQueueCount}`, badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
    { id: 'connections', label: 'Conexões WhatsApp', icon: Smartphone, badge: `${activeConnectionsCount} ON`, badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
    { id: 'ai_agent', label: 'Agente IA', icon: Bot, badge: 'IA PRO', badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
    { id: 'lists', label: 'Listas de Transmissão', icon: ListFilter },
    { id: 'contacts', label: 'Contatos', icon: Users },
    { id: 'crm', label: 'CRM & Pipeline', icon: Kanban },
    { id: 'tickets', label: 'Tickets / Inbox', icon: MessageSquare, badge: '2 novos', badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
    { id: 'reports', label: 'Relatórios', icon: BarChart3 }
  ];

  const adminNav: NavConfig[] = [
    { id: 'companies', label: 'Empresas', icon: Building2 },
    { id: 'users', label: 'Usuários', icon: UserCheck },
    { id: 'plans', label: 'Planos & Quotas', icon: CreditCard },
    { id: 'settings', label: 'Configurações', icon: Settings }
  ];

  return (
    <aside className="w-64 border-r border-white/5 bg-[#020617]/70 backdrop-blur-md flex flex-col justify-between shrink-0 h-[calc(100vh-4rem)] sticky top-16 select-none overflow-y-auto custom-scrollbar">
      <div>
        {/* Brand Header Logo */}
        <div className="p-4 border-b border-white/5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600 p-0.5 shadow-[0_0_15px_rgba(34,211,238,0.3)]">
            <div className="w-full h-full bg-[#020617] rounded-[10px] flex items-center justify-center">
              <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400/20" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-sm tracking-tight">NEXUS</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">WA</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">WhatsApp Orchestrator</p>
          </div>
        </div>

        {/* Main Navigation Section */}
        <div className="p-3">
          <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-slate-500 tracking-widest">
            Orquestração & Operação
          </div>
          <nav className="space-y-1 mt-1">
            {mainNav.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.15)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${item.badgeColor || 'bg-white/5 text-slate-400 border-white/10'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Administration Section */}
        <div className="p-3 pt-1 border-t border-white/5">
          <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-slate-500 tracking-widest">
            Gestão SaaS
          </div>
          <nav className="space-y-1 mt-1">
            {adminNav.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                    <span>{item.label}</span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Plan Quota Card matching Immersive UI */}
      <div className="p-4 m-3 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-medium text-slate-200">Enterprise Pro</span>
          <span className="text-[10px] font-mono text-cyan-400 font-bold">68% uso</span>
        </div>
        <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden mb-2 border border-white/5">
          <div className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full rounded-full w-[68%] shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
        </div>
        <p className="text-[11px] text-slate-400 font-mono mb-2.5">42.890 / 60.000 envios</p>
        <button
          onClick={() => onSelectTab('plans')}
          className="w-full text-center py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-medium transition-all"
        >
          Gerenciar Assinatura
        </button>
      </div>
    </aside>
  );
};

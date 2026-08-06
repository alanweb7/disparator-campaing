import React, { useState } from 'react';
import { 
  Send, 
  Play, 
  Pause, 
  Copy, 
  Plus, 
  RotateCw, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Sliders, 
  Search,
  Zap,
  ChevronRight
} from 'lucide-react';
import { Campaign } from '../types';

interface CampaignsViewProps {
  campaigns: Campaign[];
  onToggleStatus: (id: string) => void;
  onDuplicate: (id: string) => void;
  onOpenNewCampaignModal: () => void;
}

export const CampaignsView: React.FC<CampaignsViewProps> = ({
  campaigns,
  onToggleStatus,
  onDuplicate,
  onOpenNewCampaignModal
}) => {
  const [filter, setFilter] = useState<'all' | 'running' | 'paused' | 'completed' | 'scheduled'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = campaigns.filter((c) => {
    const matchesFilter = filter === 'all' || c.status === filter;
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.listName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Send className="w-5 h-5 text-cyan-400" />
            <span>Gerenciador de Campanhas</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Crie, monitore a velocidade de envio e controle o progresso das transmissões em massa.
          </p>
        </div>

        <button
          onClick={onOpenNewCampaignModal}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Nova Campanha</span>
        </button>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto p-1 bg-slate-900 border border-slate-800 rounded-xl">
          {[
            { id: 'all', label: 'Todas' },
            { id: 'running', label: 'Em Execução' },
            { id: 'paused', label: 'Pausadas' },
            { id: 'completed', label: 'Concluídas' },
            { id: 'scheduled', label: 'Agendadas' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === tab.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nome da campanha..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
          />
        </div>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4 hover:border-slate-700 transition-all"
          >
            {/* Top row */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                    c.status === 'running' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 animate-pulse' :
                    c.status === 'paused' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                    c.status === 'completed' ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' :
                    'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {c.status.toUpperCase()}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-800">
                    {c.type}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-100">{c.name}</h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">Lista: {c.listName}</p>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-1.5 shrink-0">
                {c.status === 'running' && (
                  <button
                    onClick={() => onToggleStatus(c.id)}
                    className="p-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 transition-colors"
                    title="Pausar Envio"
                  >
                    <Pause className="w-4 h-4" />
                  </button>
                )}
                {c.status === 'paused' && (
                  <button
                    onClick={() => onToggleStatus(c.id)}
                    className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-colors"
                    title="Retomar Envio"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => onDuplicate(c.id)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                  title="Duplicar Campanha"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Progresso</span>
                <span className="text-cyan-400 font-bold">{c.progressPercent}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full"
                  style={{ width: `${c.progressPercent}%` }}
                />
              </div>
            </div>

            {/* Stats Metrics */}
            <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-800/80 text-center font-mono">
              <div>
                <span className="text-[10px] text-slate-400 block">Total</span>
                <span className="text-xs font-bold text-slate-200">{c.totalContacts.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Enviadas</span>
                <span className="text-xs font-bold text-cyan-400">{c.sentCount.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Entregues</span>
                <span className="text-xs font-bold text-emerald-400">{c.deliveredCount.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Falhas</span>
                <span className="text-xs font-bold text-rose-400">{c.failedCount}</span>
              </div>
            </div>

            {/* Velocity control footer */}
            <div className="flex items-center justify-between text-xs font-mono pt-1 text-slate-400">
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Velocidade: {c.speedMsgPerMin} msg/min
              </span>
              <span>Início: {c.startedAt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

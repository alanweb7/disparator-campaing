import React from 'react';
import { 
  Send, 
  Smartphone, 
  Layers, 
  TrendingUp, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Activity, 
  AlertCircle,
  Play,
  Pause,
  Plus,
  QrCode
} from 'lucide-react';
import { MetricCardData, WhatsAppConnection, Campaign, QueueJob, NavigationItem } from '../types';

interface DashboardViewProps {
  metrics: MetricCardData[];
  connections: WhatsAppConnection[];
  campaigns: Campaign[];
  queueJobs: QueueJob[];
  onNavigate: (tab: NavigationItem) => void;
  onOpenNewCampaignModal: () => void;
  onOpenQRModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  metrics,
  connections,
  campaigns,
  queueJobs,
  onNavigate,
  onOpenNewCampaignModal,
  onOpenQRModal
}) => {
  const activeCampaign = campaigns.find(c => c.status === 'running') || campaigns[0];
  const onlineConnectionsCount = connections.filter(c => c.status === 'online').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner Hero Header with Immersive UI Vibe */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-2xl relative overflow-hidden">
        {/* Glow ambient background effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium uppercase tracking-widest">
                PAINEL EXECUTIVO MULTIEMPRESA
              </span>
              <span className="text-xs text-slate-500 font-mono">ID: WSP-SAAS-SP2</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-white">
              Orquestração em <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Tempo Real</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              Monitore disparos, rodízio inteligente de conexões, workers de fila e o desempenho do seu Copiloto IA.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenNewCampaignModal}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs shadow-[0_0_20px_rgba(34,211,238,0.3)] flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4" />
              <span>Nova Campanha</span>
            </button>
            <button
              onClick={onOpenQRModal}
              className="px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 font-medium text-xs flex items-center gap-2 transition-all"
            >
              <QrCode className="w-4 h-4 text-cyan-400" />
              <span>Conectar WhatsApp</span>
            </button>
            <button
              onClick={() => onNavigate('ai_agent')}
              className="px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 text-purple-300 font-medium text-xs flex items-center gap-2 transition-all"
            >
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              <span>Agente Copiloto</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => (
          <div
            key={idx}
            className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-lg hover:border-cyan-500/30 transition-all group"
          >
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono mb-2">
              <span className="uppercase tracking-wider">{m.title}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                m.isPositive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400'
              }`}>
                {m.change}
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight font-mono mb-1">
              {m.value}
            </div>
            <p className="text-[11px] text-slate-500">{m.subtext}</p>
          </div>
        ))}
      </div>

      {/* Main Operational Grid: Active Campaign Runner & Queue Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Active Running Campaign Progress */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
              <div>
                <span className="text-xs font-mono uppercase text-emerald-400 font-bold tracking-widest">
                  CAMPANHA EM DISPARO ATIVO
                </span>
                <h3 className="text-lg font-bold text-white">{activeCampaign.name}</h3>
              </div>
            </div>
            <button
              onClick={() => onNavigate('campaigns')}
              className="text-xs text-cyan-400 hover:underline font-mono flex items-center gap-1"
            >
              Ver todas <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {/* Progress Bar & Stats */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Progresso do Envio ({activeCampaign.sentCount} / {activeCampaign.totalContacts})</span>
              <span className="text-cyan-400 font-bold">{activeCampaign.progressPercent}% Concluído</span>
            </div>
            <div className="w-full h-3 bg-[#020617] rounded-full overflow-hidden p-0.5 border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-emerald-400 rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(34,211,238,0.5)]"
                style={{ width: `${activeCampaign.progressPercent}%` }}
              />
            </div>
          </div>

          {/* Detailed Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="text-[10px] text-slate-500 uppercase font-mono">Enviadas</span>
              <div className="text-base font-bold font-mono text-slate-200">{activeCampaign.sentCount.toLocaleString()}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="text-[10px] text-slate-500 uppercase font-mono">Entregues</span>
              <div className="text-base font-bold font-mono text-emerald-400">{activeCampaign.deliveredCount.toLocaleString()}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="text-[10px] text-slate-500 uppercase font-mono">Lidas / Respostas</span>
              <div className="text-base font-bold font-mono text-cyan-400">{activeCampaign.readCount.toLocaleString()}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="text-[10px] text-slate-500 uppercase font-mono">Falhas</span>
              <div className="text-base font-bold font-mono text-rose-400">{activeCampaign.failedCount}</div>
            </div>
          </div>

          {/* Velocity Control Indicator */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-xs font-medium text-slate-200">Vazão de Disparo dos Workers</p>
                <p className="text-[11px] text-slate-400 font-mono">Rodízio em 3 conexões ativas com delays aleatórios (2 a 5s)</p>
              </div>
            </div>
            <div className="text-right font-mono">
              <span className="text-lg font-extrabold text-cyan-400">{activeCampaign.speedMsgPerMin}</span>
              <span className="text-xs text-slate-500"> msg/min</span>
            </div>
          </div>
        </div>

        {/* Right Col: Live WhatsApp Connections Summary Widget */}
        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Conexões WhatsApp</h3>
            </div>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {onlineConnectionsCount} On-line
            </span>
          </div>

          <div className="space-y-2.5">
            {connections.slice(0, 4).map((conn) => (
              <div
                key={conn.id}
                className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between hover:border-white/20 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={conn.avatarUrl}
                      alt={conn.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-[#020617] ${
                      conn.status === 'online' ? 'bg-emerald-500 shadow-[0_0_6px_rgba(34,197,94,0.8)]' : conn.status === 'warning' ? 'bg-amber-500' : 'bg-rose-500'
                    }`} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-200 truncate max-w-[120px]">{conn.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{conn.phone}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-mono text-slate-300 font-bold">
                    {(conn.messagesSentToday / 1000).toFixed(1)}k
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono"> / {conn.dailyLimit / 1000}k</span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate('connections')}
            className="w-full text-center py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-medium transition-all"
          >
            Ver Todas as Conexões
          </button>
        </div>
      </div>

      {/* Bottom Live Queue Activity Log Table */}
      <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white">Fila de Transmissão em Tempo Real</h3>
          </div>
          <button
            onClick={() => onNavigate('queue')}
            className="text-xs text-cyan-400 hover:underline font-mono"
          >
            Abrir Monitor de Filas →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-[10px] font-mono text-slate-500 uppercase border-b border-white/5">
              <tr>
                <th className="pb-3 font-medium">Job ID</th>
                <th className="pb-3 font-medium">Destinatário</th>
                <th className="pb-3 font-medium">Campanha</th>
                <th className="pb-3 font-medium">Conexão Usada</th>
                <th className="pb-3 font-medium">Worker</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Horário</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              {queueJobs.map((job) => (
                <tr key={job.id} className="hover:bg-white/5 text-slate-300 transition-colors">
                  <td className="py-2.5 font-bold text-cyan-400">{job.id}</td>
                  <td className="py-2.5 font-sans font-medium text-slate-200">
                    {job.recipientName}
                    <span className="block text-[10px] text-slate-500 font-mono">{job.recipientPhone}</span>
                  </td>
                  <td className="py-2.5 text-slate-400">{job.campaignName}</td>
                  <td className="py-2.5 text-slate-300">{job.connectionName}</td>
                  <td className="py-2.5 text-indigo-400">{job.workerId}</td>
                  <td className="py-2.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      job.status === 'processing' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' :
                      job.status === 'queued' ? 'bg-white/5 text-slate-400 border border-white/10' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {job.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-2.5 text-slate-500 text-[11px]">{job.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { 
  Layers, 
  Activity, 
  Play, 
  Pause, 
  Trash2, 
  Cpu, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { QueueJob } from '../types';

interface QueueViewProps {
  queueJobs: QueueJob[];
  isQueueActive: boolean;
  onToggleQueue: () => void;
  onClearQueue: () => void;
}

export const QueueView: React.FC<QueueViewProps> = ({
  queueJobs,
  isQueueActive,
  onToggleQueue,
  onClearQueue
}) => {
  const processingCount = queueJobs.filter(j => j.status === 'processing').length;
  const queuedCount = queueJobs.filter(j => j.status === 'queued').length;
  const completedCount = queueJobs.filter(j => j.status === 'completed').length;
  const failedCount = queueJobs.filter(j => j.status === 'failed').length;

  const workers = [
    { id: 'Worker-01', status: isQueueActive ? 'Ativo' : 'Pausado', speed: '240 msg/min', load: '78%' },
    { id: 'Worker-02', status: isQueueActive ? 'Ativo' : 'Pausado', speed: '210 msg/min', load: '65%' },
    { id: 'Worker-03', status: isQueueActive ? 'Ativo' : 'Pausado', speed: '190 msg/min', load: '52%' },
    { id: 'Worker-04', status: 'Standby', speed: '0 msg/min', load: '0%' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            <span>Monitoramento de Filas & Workers em Tempo Real</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Supervisione os processos assíncronos de transmissão, latência e carga dos workers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleQueue}
            className={`px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-all ${
              isQueueActive
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
            }`}
          >
            {isQueueActive ? (
              <>
                <Pause className="w-4 h-4" />
                <span>Pausar Processamento</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Retomar Processamento</span>
              </>
            )}
          </button>
          <button
            onClick={onClearQueue}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 text-xs font-medium flex items-center gap-1.5 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>Limpar Fila</span>
          </button>
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] text-slate-500 font-mono uppercase block">Em Processamento</span>
          <div className="text-2xl font-bold text-cyan-400 font-mono mt-1 flex items-center gap-2">
            <span>{processingCount}</span>
            <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] text-slate-500 font-mono uppercase block">Aguardando na Fila</span>
          <div className="text-2xl font-bold text-amber-400 font-mono mt-1">{queuedCount}</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] text-slate-500 font-mono uppercase block">Concluídos com Sucesso</span>
          <div className="text-2xl font-bold text-emerald-400 font-mono mt-1">{completedCount}</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] text-slate-500 font-mono uppercase block">Erros de Disparo</span>
          <div className="text-2xl font-bold text-rose-400 font-mono mt-1">{failedCount}</div>
        </div>
      </div>

      {/* Workers Grid */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-slate-100">Instâncias de Workers Ativas (Node.js Cluster)</h3>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Status global: {isQueueActive ? 'DISPARANDO' : 'EM PAUSA'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {workers.map((w) => (
            <div
              key={w.id}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold font-mono text-slate-200">{w.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                  w.status === 'Ativo' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'
                }`}>
                  {w.status}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Carga de CPU</span>
                  <span>{w.load}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-500 rounded-full"
                    style={{ width: w.load }}
                  />
                </div>
              </div>

              <p className="text-[10px] text-slate-500 font-mono">Vazão: {w.speed}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Live Jobs Stream Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-100">Stream de Jobs na Fila</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="text-[10px] text-slate-500 uppercase border-b border-slate-800">
              <tr>
                <th className="pb-3">ID do Job</th>
                <th className="pb-3">Destinatário</th>
                <th className="pb-3">Campanha</th>
                <th className="pb-3">Conexão</th>
                <th className="pb-3">Worker</th>
                <th className="pb-3">Tentativas</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {queueJobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-800/40 text-slate-300">
                  <td className="py-3 font-bold text-cyan-400">{job.id}</td>
                  <td className="py-3 font-sans font-medium text-slate-200">
                    {job.recipientName}
                    <span className="block text-[10px] font-mono text-slate-500">{job.recipientPhone}</span>
                  </td>
                  <td className="py-3 text-slate-400">{job.campaignName}</td>
                  <td className="py-3 text-slate-300">{job.connectionName}</td>
                  <td className="py-3 text-indigo-400">{job.workerId}</td>
                  <td className="py-3 text-slate-400">{job.attempts}/3</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      job.status === 'processing' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse' :
                      job.status === 'queued' ? 'bg-slate-800 text-slate-400' : 'bg-emerald-500/10 text-emerald-400'
                    }`}>
                      {job.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 text-slate-500 text-[11px]">{job.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

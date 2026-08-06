import React from 'react';
import { 
  Smartphone, 
  QrCode, 
  Battery, 
  BatteryCharging, 
  Signal, 
  RefreshCw, 
  Unlink, 
  ShieldCheck, 
  AlertTriangle,
  Plus,
  CheckCircle2
} from 'lucide-react';
import { WhatsAppConnection } from '../types';

interface ConnectionsViewProps {
  connections: WhatsAppConnection[];
  onOpenQRModal: () => void;
  onDisconnect: (id: string) => void;
  onReconnect: (id: string) => void;
}

export const ConnectionsView: React.FC<ConnectionsViewProps> = ({
  connections,
  onOpenQRModal,
  onDisconnect,
  onReconnect
}) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-cyan-400" />
            <span>Conexões WhatsApp & Rodízio de Números</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Gerencie instâncias conectadas via WhatsApp Web/Baileys, distribuição de carga e limite de envios.
          </p>
        </div>

        <button
          onClick={onOpenQRModal}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all hover:scale-[1.02]"
        >
          <QrCode className="w-4 h-4" />
          <span>Conectar Novo Número</span>
        </button>
      </div>

      {/* Grid of Connection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {connections.map((conn) => {
          const limitPercent = Math.min(Math.round((conn.messagesSentToday / conn.dailyLimit) * 100), 100);

          return (
            <div
              key={conn.id}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header info */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={conn.avatarUrl}
                        alt={conn.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-700"
                      />
                      <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-slate-900 ${
                        conn.status === 'online' ? 'bg-emerald-500' : conn.status === 'warning' ? 'bg-amber-500' : 'bg-rose-500'
                      }`} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-100">{conn.name}</h3>
                      <p className="text-xs text-slate-400 font-mono">{conn.phone}</p>
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                    conn.status === 'online' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                    conn.status === 'warning' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                    'bg-rose-500/10 text-rose-400 border-rose-500/30'
                  }`}>
                    {conn.status.toUpperCase()}
                  </span>
                </div>

                {/* Meter Stats */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">Envios Hoje / Limite Diário</span>
                    <span className="text-slate-200 font-bold">{conn.messagesSentToday.toLocaleString()} / {conn.dailyLimit.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        limitPercent > 90 ? 'bg-rose-500' : limitPercent > 70 ? 'bg-amber-500' : 'bg-cyan-500'
                      }`}
                      style={{ width: `${limitPercent}%` }}
                    />
                  </div>
                </div>

                {/* Additional Info Badges */}
                <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-500">Bateria:</span>
                    <span className="text-slate-300 font-bold flex items-center gap-1">
                      <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                      {conn.battery}%
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-500">Qualidade:</span>
                    <span className="text-emerald-400 font-bold">{conn.quality}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2">
                {conn.status === 'offline' ? (
                  <button
                    onClick={() => onReconnect(conn.id)}
                    className="w-full py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs font-medium flex items-center justify-center gap-2 transition-all"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Escanear QR Code</span>
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => onReconnect(conn.id)}
                      className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Reconectar</span>
                    </button>
                    <button
                      onClick={() => onDisconnect(conn.id)}
                      className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-slate-700 hover:border-rose-500/30 text-xs font-medium transition-colors"
                      title="Desconectar Chip"
                    >
                      <Unlink className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

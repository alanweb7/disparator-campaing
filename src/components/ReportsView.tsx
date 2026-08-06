import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  PieChart, 
  Calendar, 
  CheckCircle2, 
  Zap,
  Clock
} from 'lucide-react';

export const ReportsView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-cyan-400" />
            <span>Relatórios & Performance de Transmissão</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Análise detalhada de entrega, leitura, horários de pico e saúde das conexões.
          </p>
        </div>

        <button
          onClick={() => alert('Gerando e baixando relatório executivo PDF...')}
          className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-medium text-xs flex items-center gap-2 transition-all"
        >
          <Download className="w-4 h-4 text-cyan-400" />
          <span>Exportar PDF Completo</span>
        </button>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-[10px] text-slate-500 font-mono uppercase">Total Enviado (Mês)</span>
          <div className="text-3xl font-extrabold text-slate-100 font-mono">1.284.900</div>
          <p className="text-xs text-emerald-400 font-mono">+14.2% em relação ao mês anterior</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-[10px] text-slate-500 font-mono uppercase">Taxa Média de Leitura</span>
          <div className="text-3xl font-extrabold text-cyan-400 font-mono">68.4%</div>
          <p className="text-xs text-slate-400 font-mono">878.870 leituras confirmadas</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-[10px] text-slate-500 font-mono uppercase">Tempo Médio de Resposta</span>
          <div className="text-3xl font-extrabold text-purple-400 font-mono">4.2 min</div>
          <p className="text-xs text-purple-300 font-mono">Automação com IA Copiloto</p>
        </div>
      </div>

      {/* Graphic Visualization Placeholder / Heatmap Sim */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-100">Distribuição de Disparos por Horário do Dia (Horário de Brasília)</h3>
        
        {/* Simple Bar Chart Visualizer */}
        <div className="h-48 flex items-end gap-2 pt-6 pb-2 px-2 border-b border-slate-800">
          {[20, 35, 60, 95, 80, 45, 90, 100, 85, 70, 50, 30].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
              <div
                className="w-full bg-gradient-to-t from-cyan-600 to-indigo-500 rounded-t-lg transition-all group-hover:from-cyan-400 group-hover:to-indigo-400"
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] font-mono text-slate-500">{i * 2}h</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 font-mono text-center">
          Pico de maior conversão detectado entre 14h e 16h com taxa de resposta de 42.1%.
        </p>
      </div>
    </div>
  );
};

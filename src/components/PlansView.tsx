import React from 'react';
import { 
  CreditCard, 
  Check, 
  Zap, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight
} from 'lucide-react';
import { Plan } from '../types';

interface PlansViewProps {
  plans: Plan[];
}

export const PlansView: React.FC<PlansViewProps> = ({ plans }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2 pb-4 border-b border-slate-800">
        <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium">
          PLANOS & ESCALABILIDADE DE WORKERS
        </span>
        <h2 className="text-2xl font-extrabold text-slate-100">
          Escolha a Potência Certa para sua Operação WhatsApp
        </h2>
        <p className="text-xs text-slate-400">
          Sem contratos de fidelidade. Alterne entre planos ou adicione conexões conforme suas campanhas crescem.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`p-6 rounded-3xl bg-slate-900 border shadow-2xl space-y-6 flex flex-col justify-between relative overflow-hidden transition-all ${
              plan.isPopular
                ? 'border-cyan-500/50 ring-1 ring-cyan-500/30 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950'
                : 'border-slate-800'
            }`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 right-0">
                <span className="px-4 py-1 rounded-bl-2xl bg-cyan-500 text-slate-950 text-[10px] font-mono font-bold uppercase tracking-wider">
                  Mais Recomendado
                </span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-slate-100">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-extrabold font-mono text-slate-100">{plan.price}</span>
                  <span className="text-xs text-slate-500 font-mono">{plan.billingPeriod}</span>
                </div>
              </div>

              {/* Specs */}
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Conexões WhatsApp:</span>
                  <span className="text-cyan-400 font-bold">{plan.maxConnections} chips</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Contatos na Base:</span>
                  <span className="text-slate-200 font-bold">{plan.maxContacts.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Workers de Fila:</span>
                  <span className="text-purple-400 font-bold">{plan.workersCount} instâncias</span>
                </div>
              </div>

              {/* Feature Checklist */}
              <div className="space-y-2.5 pt-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Recursos Incluídos:</span>
                {plan.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => alert(`Iniciando upgrade para o plano ${plan.name}...`)}
              className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                plan.isPopular
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
              }`}
            >
              <span>Contratar {plan.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

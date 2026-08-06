import React from 'react';
import { 
  Building2, 
  Plus, 
  Users, 
  Smartphone, 
  CreditCard, 
  CheckCircle2, 
  Lock, 
  Edit3,
  ExternalLink
} from 'lucide-react';
import { Company } from '../types';

interface CompaniesViewProps {
  companies: Company[];
  onSelectCompany: (company: Company) => void;
}

export const CompaniesView: React.FC<CompaniesViewProps> = ({ companies, onSelectCompany }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-cyan-400" />
            <span>Gestão Multi-Empresas (Tenants)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Administre contas de clientes, filiais, planos contratados e limites de uso.
          </p>
        </div>

        <button
          onClick={() => alert('Abrir cadastro de nova empresa cliente...')}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Cadastrar Nova Empresa</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {companies.map((comp) => (
          <div
            key={comp.id}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-100">{comp.name}</h3>
                  <p className="text-xs text-slate-400 font-mono">CNPJ: {comp.cnpj}</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  {comp.status.toUpperCase()}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Plano: {comp.plan}</span>
                  <span className="text-cyan-400 font-bold">{comp.quotaUsedPercent}% consumo</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-500 rounded-full"
                    style={{ width: `${comp.quotaUsedPercent}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono text-[11px] text-slate-400 text-center">
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-850">
                  <span className="block text-[10px] text-slate-500">Usuários</span>
                  <span className="font-bold text-slate-200">{comp.userCount}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-850">
                  <span className="block text-[10px] text-slate-500">Conexões</span>
                  <span className="font-bold text-cyan-400">{comp.connectionCount}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-850">
                  <span className="block text-[10px] text-slate-500">Contatos</span>
                  <span className="font-bold text-slate-200">{(comp.contactCount / 1000).toFixed(0)}k</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
              <button
                onClick={() => onSelectCompany(comp)}
                className="w-full py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs font-medium flex items-center justify-center gap-1.5 transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Acessar Painel desta Empresa</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

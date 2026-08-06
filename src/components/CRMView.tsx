import React, { useState } from 'react';
import { 
  Kanban, 
  Plus, 
  DollarSign, 
  Phone, 
  Building, 
  User, 
  ChevronRight, 
  Tag,
  ArrowRight
} from 'lucide-react';
import { CRMLead } from '../types';

interface CRMViewProps {
  leads: CRMLead[];
  onMoveStage: (id: string, newStage: CRMLead['stage']) => void;
  onAddLead: (lead: Omit<CRMLead, 'id'>) => void;
}

export const CRMView: React.FC<CRMViewProps> = ({
  leads,
  onMoveStage,
  onAddLead
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [value, setValue] = useState(15000);

  const stages: { id: CRMLead['stage']; title: string; color: string }[] = [
    { id: 'lead', title: 'Lead Recebido', color: 'border-slate-700 text-slate-400' },
    { id: 'contacted', title: 'Contato Inicial', color: 'border-cyan-500/40 text-cyan-400' },
    { id: 'proposal', title: 'Proposta Enviada', color: 'border-indigo-500/40 text-indigo-400' },
    { id: 'negotiation', title: 'Negociação', color: 'border-amber-500/40 text-amber-400' },
    { id: 'won', title: 'Fechado Ganho', color: 'border-emerald-500/40 text-emerald-400' }
  ];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    onAddLead({
      name,
      phone,
      company: company || 'Independente',
      value: Number(value),
      stage: 'lead',
      tags: ['Inbound CRM'],
      assignedTo: 'Gabriel Costa',
      lastNote: 'Lead adicionado via Kanban'
    });
    setName('');
    setPhone('');
    setCompany('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Kanban className="w-5 h-5 text-cyan-400" />
            <span>CRM & Funil de Vendas WhatsApp</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Acompanhe a jornada das oportunidades de vendas qualificadas via WhatsApp.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Nova Oportunidade</span>
        </button>
      </div>

      {/* Kanban Board Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4 custom-scrollbar">
        {stages.map((stg) => {
          const stageLeads = leads.filter(l => l.stage === stg.id);
          const totalValue = stageLeads.reduce((acc, l) => acc + l.value, 0);

          return (
            <div
              key={stg.id}
              className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between min-w-[240px] space-y-3"
            >
              {/* Column Header */}
              <div className="border-b border-slate-800 pb-2.5 flex items-center justify-between">
                <div>
                  <h3 className={`text-xs font-bold uppercase tracking-wider font-mono ${stg.color.split(' ')[1]}`}>
                    {stg.title}
                  </h3>
                  <span className="text-[10px] text-slate-500 font-mono block mt-0.5">
                    R$ {totalValue.toLocaleString('pt-BR')} ({stageLeads.length})
                  </span>
                </div>
              </div>

              {/* Lead Cards List */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[60vh] custom-scrollbar pr-1">
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 space-y-2 shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-bold text-slate-100">{lead.name}</h4>
                        <p className="text-[11px] text-slate-400 font-mono">{lead.company}</p>
                      </div>
                      <span className="text-xs font-bold font-mono text-emerald-400">
                        R$ {lead.value.toLocaleString('pt-BR')}
                      </span>
                    </div>

                    <p className="text-[10px] text-slate-400 italic bg-slate-900/60 p-2 rounded-lg border border-slate-850">
                      "{lead.lastNote}"
                    </p>

                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-900">
                      <span>Resp: {lead.assignedTo.split(' ')[0]}</span>

                      {/* Move Stage Quick Action Dropdown / Button */}
                      <select
                        value={lead.stage}
                        onChange={(e) => onMoveStage(lead.id, e.target.value as any)}
                        className="bg-slate-900 border border-slate-800 text-cyan-400 text-[10px] rounded px-1 py-0.5 focus:outline-none"
                      >
                        <option value="lead">Lead</option>
                        <option value="contacted">Contato</option>
                        <option value="proposal">Proposta</option>
                        <option value="negotiation">Negociação</option>
                        <option value="won">Ganho</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-slate-100">Criar Oportunidade no CRM</h3>
            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Nome do Cliente</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Carlos Alberto"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Telefone WhatsApp</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+55 11 98888-0000"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Empresa</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Empresa Ltda"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Valor Estimado (R$)</label>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-white text-xs font-medium hover:bg-cyan-400"
                >
                  Adicionar Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

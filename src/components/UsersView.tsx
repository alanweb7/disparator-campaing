import React from 'react';
import { 
  UserCheck, 
  Plus, 
  ShieldCheck, 
  Mail, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';

export const UsersView: React.FC = () => {
  const users = [
    { name: 'Gabriel Costa', email: 'gabriel@nexuswa.com', role: 'Administrador SaaS', status: 'Ativo', lastAccess: 'Hoje às 18:40' },
    { name: 'Fernanda Silva', email: 'fernanda@nexuswa.com', role: 'Operadora de Campanhas', status: 'Ativo', lastAccess: 'Hoje às 17:15' },
    { name: 'Juliana Lima', email: 'juliana@nexuswa.com', role: 'Atendente CRM', status: 'Ativo', lastAccess: 'Ontem às 19:20' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-cyan-400" />
            <span>Gerenciamento de Usuários & Permissões</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Controle os acessos da equipe de atendimento, marketing e operadores de disparos.
          </p>
        </div>

        <button
          onClick={() => alert('Convidar novo membro da equipe por email...')}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Convidar Usuário</span>
        </button>
      </div>

      {/* Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="text-[10px] font-mono uppercase text-slate-500 border-b border-slate-800">
            <tr>
              <th className="pb-3">Nome & Email</th>
              <th className="pb-3">Perfil de Acesso</th>
              <th className="pb-3">Último Acesso</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {users.map((u, i) => (
              <tr key={i} className="hover:bg-slate-800/40 text-slate-300">
                <td className="py-3 font-sans font-medium text-slate-100">
                  {u.name}
                  <span className="block text-[11px] font-mono text-slate-400">{u.email}</span>
                </td>
                <td className="py-3">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-[10px]">
                    {u.role}
                  </span>
                </td>
                <td className="py-3 text-slate-400">{u.lastAccess}</td>
                <td className="py-3">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px]">
                    {u.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

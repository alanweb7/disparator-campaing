import React, { useState } from 'react';
import { 
  Settings, 
  Key, 
  Webhook, 
  Bot, 
  ShieldCheck, 
  Bell, 
  Save, 
  Copy,
  Check
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [apiKey, setApiKey] = useState('nx_live_98410294810294810294');
  const [copied, setCopied] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState('https://minha-api.com/webhooks/whatsapp');
  const [systemPrompt, setSystemPrompt] = useState('Você é um assistente comercial persuasivo especializado em tirar dúvidas e converter vendas no WhatsApp.');

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            <span>Configurações & API Integrations</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Chaves de API, webhooks de envio/recebimento e ajuste de prompts da Inteligência Artificial.
          </p>
        </div>

        <button
          onClick={() => alert('Configurações salvas com sucesso!')}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20"
        >
          <Save className="w-4 h-4" />
          <span>Salvar Alterações</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* API Credentials */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-slate-100">API Token & Credenciais REST</h3>
          </div>

          <div>
            <label className="text-xs font-mono text-slate-400 block mb-1">Bearer Auth Token</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={apiKey}
                readOnly
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-cyan-400 focus:outline-none"
              />
              <button
                onClick={handleCopy}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Webhooks */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Webhook className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-bold text-slate-100">Webhooks de Eventos em Tempo Real</h3>
          </div>

          <div>
            <label className="text-xs font-mono text-slate-400 block mb-1">URL Endpoint para Respostas</label>
            <input
              type="text"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50"
            />
          </div>
        </div>

        {/* AI System Prompt Customization */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-slate-100">Instruções do Sistema do Agente Copiloto IA</h3>
          </div>

          <div>
            <label className="text-xs font-mono text-slate-400 block mb-1">Prompt Base de Personalidade da IA</label>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full h-28 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50 leading-relaxed"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

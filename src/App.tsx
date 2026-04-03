import { useState, useEffect } from 'react';
import { MessageSquare, FileText, CheckCircle, AlertCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [status, setStatus] = useState<'loading' | 'online' | 'offline'>('loading');
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // Simulação de logs e status
    const checkHealth = async () => {
      try {
        const response = await fetch('/api/health');
        if (response.ok) {
          setStatus('online');
          addLog('Servidor Express conectado');
          addLog('WhatsApp Client inicializando...');
        } else {
          setStatus('offline');
        }
      } catch (error) {
        console.error('Erro ao verificar saúde do servidor:', error);
        setStatus('offline');
      }
    };

    checkHealth();
  }, []);

  const addLog = (message: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${message}`, ...prev].slice(0, 10));
  };

  const simulateWebhook = async () => {
    addLog('Simulando Webhook de pagamento...');
    try {
      const response = await fetch('/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { name: 'João Silva', phone: '11999999999' },
          product: { name: 'ebook_oracao' }
        })
      });
      
      if (response.ok) {
        addLog('Webhook processado com sucesso!');
      } else {
        addLog('Erro ao processar webhook.');
      }
    } catch (error) {
      addLog('Falha na conexão com o servidor.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-green-600 p-2 rounded-xl shadow-lg shadow-green-200">
              <MessageSquare className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">WhatsApp Automation</h1>
          </div>
          
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
            <div className={`w-2 h-2 rounded-full ${status === 'online' ? 'bg-green-500 animate-pulse' : status === 'loading' ? 'bg-yellow-500' : 'bg-red-500'}`} />
            <span className="text-sm font-medium text-slate-600 uppercase tracking-wider">
              {status === 'online' ? 'Servidor Online' : status === 'loading' ? 'Conectando...' : 'Servidor Offline'}
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Status Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200"
          >
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              Configuração de Produtos
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="font-medium">E-book Oração</p>
                  <p className="text-xs text-slate-500">ID: ebook_oracao</p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="font-medium">E-book Emagrecimento</p>
                  <p className="text-xs text-slate-500">ID: ebook_emagrecimento</p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <button 
                onClick={simulateWebhook}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200"
              >
                <Send className="w-4 h-4" />
                Simular Webhook de Teste
              </button>
              <p className="text-center text-xs text-slate-400 mt-3 italic">
                Isso enviará um POST para /webhook com dados de teste.
              </p>
            </div>
          </motion.div>

          {/* Logs Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-900 text-slate-300 p-6 rounded-2xl shadow-xl font-mono text-xs overflow-hidden flex flex-col h-[400px]"
          >
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
              <span className="text-slate-500 uppercase tracking-widest text-[10px]">Console Logs</span>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                <div className="w-2 h-2 rounded-full bg-green-500/50" />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hide">
              {logs.length === 0 ? (
                <p className="text-slate-600 italic">Aguardando eventos...</p>
              ) : (
                logs.map((log, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="border-l border-slate-700 pl-2 py-1"
                  >
                    {log}
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>

        <footer className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg border border-blue-100 text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>Verifique o terminal para escanear o QR Code do WhatsApp</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

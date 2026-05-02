import { useState } from 'react';
import { ExternalLink, Copy, Check, PlayCircle, User, Lock } from 'lucide-react';

const DEMO_URL = 'https://erp.helpdigitalti.com.br';
const DEMO_USER = 'financeiro@helpdigitalti.com.br';
const DEMO_PASS = '@Mudar123';

const HelpERPDemo = () => {
  const [copied, setCopied] = useState<'user' | 'pass' | null>(null);

  const copy = (value: string, key: 'user' | 'pass') => {
    navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <section id="demo" className="py-16 sm:py-24 bg-[hsl(220 6% 21%)] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[hsl(215 95% 65%)]/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 bg-[hsl(215 95% 65%)]/15 text-[hsl(215 95% 65%)] text-sm font-semibold px-4 py-1.5 rounded-full border border-[hsl(215 95% 65%)]/30 mb-4">
            🎯 Acesso Liberado
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Teste o HelpERP <span className="text-[hsl(215 95% 65%)]">agora mesmo</span>
          </h2>
          <p className="text-base sm:text-lg text-white/70 mt-4 max-w-2xl mx-auto">
            Acesse a demonstração completa do sistema com as credenciais abaixo. Sem cadastro, sem fricção.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {/* Usuário */}
            <div className="bg-[hsl(220 6% 21%)]/60 border border-white/10 rounded-2xl p-5">
              <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-wider mb-2">
                <User className="w-4 h-4" /> Usuário
              </div>
              <div className="flex items-center justify-between gap-3">
                <code className="text-white font-mono text-sm sm:text-base break-all">
                  {DEMO_USER}
                </code>
                <button
                  onClick={() => copy(DEMO_USER, 'user')}
                  className="shrink-0 inline-flex items-center gap-1.5 bg-[hsl(215 95% 65%)]/20 hover:bg-[hsl(215 95% 65%)]/30 text-[hsl(215 95% 65%)] text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                  aria-label="Copiar usuário"
                >
                  {copied === 'user' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied === 'user' ? 'Copiado' : 'Copiar'}
                </button>
              </div>
            </div>

            {/* Senha */}
            <div className="bg-[hsl(220 6% 21%)]/60 border border-white/10 rounded-2xl p-5">
              <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-wider mb-2">
                <Lock className="w-4 h-4" /> Senha
              </div>
              <div className="flex items-center justify-between gap-3">
                <code className="text-white font-mono text-sm sm:text-base">
                  {DEMO_PASS}
                </code>
                <button
                  onClick={() => copy(DEMO_PASS, 'pass')}
                  className="shrink-0 inline-flex items-center gap-1.5 bg-[hsl(215 95% 65%)]/20 hover:bg-[hsl(215 95% 65%)]/30 text-[hsl(215 95% 65%)] text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                  aria-label="Copiar senha"
                >
                  {copied === 'pass' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied === 'pass' ? 'Copiado' : 'Copiar'}
                </button>
              </div>
            </div>
          </div>

          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[hsl(215 95% 65%)] hover:bg-[hsl(215 87% 67%)] text-white font-bold text-base sm:text-lg px-6 py-4 rounded-xl transition-colors active:scale-[0.98]"
          >
            <PlayCircle className="w-5 h-5" />
            Acessar Demo do HelpERP
            <ExternalLink className="w-4 h-4" />
          </a>

          <p className="text-center text-white/50 text-xs sm:text-sm mt-4">
            Ambiente de demonstração — dados resetados periodicamente
          </p>
        </div>
      </div>
    </section>
  );
};

export default HelpERPDemo;

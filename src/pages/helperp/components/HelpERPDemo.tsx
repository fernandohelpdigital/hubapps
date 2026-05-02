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
    <section id="demo" className="bg-background py-section sm:py-20">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-card text-primary text-caption font-semibold px-4 py-1.5 rounded-xl mb-4">
            🎯 Acesso Liberado
          </span>
          <h2 className="text-3xl sm:text-display font-extrabold text-foreground leading-tight">
            Teste o HelpERP <span className="text-primary">agora mesmo</span>
          </h2>
          <p className="text-subheading text-muted-foreground mt-3 max-w-2xl mx-auto">
            Acesse a demonstração completa com as credenciais abaixo. Sem cadastro, sem fricção.
          </p>
        </div>

        <div className="bg-card rounded-lg p-6 sm:p-8">
          <div className="grid sm:grid-cols-2 gap-3 mb-5">
            {/* Usuário */}
            <div className="bg-background border border-border rounded-md p-4">
              <div className="flex items-center gap-2 text-muted-foreground text-caption font-bold uppercase tracking-wider mb-2">
                <User className="w-4 h-4" /> Usuário
              </div>
              <div className="flex items-center justify-between gap-3">
                <code className="text-foreground text-caption sm:text-body break-all">{DEMO_USER}</code>
                <button
                  onClick={() => copy(DEMO_USER, 'user')}
                  className="shrink-0 inline-flex items-center gap-1.5 bg-cta/10 hover:bg-cta/20 text-primary text-caption font-semibold px-3 py-1.5 rounded-md transition-colors"
                  aria-label="Copiar usuário"
                >
                  {copied === 'user' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied === 'user' ? 'Copiado' : 'Copiar'}
                </button>
              </div>
            </div>

            {/* Senha */}
            <div className="bg-background border border-border rounded-md p-4">
              <div className="flex items-center gap-2 text-muted-foreground text-caption font-bold uppercase tracking-wider mb-2">
                <Lock className="w-4 h-4" /> Senha
              </div>
              <div className="flex items-center justify-between gap-3">
                <code className="text-foreground text-caption sm:text-body">{DEMO_PASS}</code>
                <button
                  onClick={() => copy(DEMO_PASS, 'pass')}
                  className="shrink-0 inline-flex items-center gap-1.5 bg-cta/10 hover:bg-cta/20 text-primary text-caption font-semibold px-3 py-1.5 rounded-md transition-colors"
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
            className="w-full inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground font-semibold px-[17px] py-3 rounded-md transition-colors"
          >
            <PlayCircle className="w-5 h-5" />
            Acessar Demo do HelpERP
            <ExternalLink className="w-4 h-4" />
          </a>

          <p className="text-center text-muted-foreground text-caption mt-3">
            Ambiente de demonstração — dados resetados periodicamente
          </p>
        </div>
      </div>
    </section>
  );
};

export default HelpERPDemo;

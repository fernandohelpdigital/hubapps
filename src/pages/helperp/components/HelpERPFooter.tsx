import helperpLogo from '@/assets/logo-helperp.png';

const HelpERPFooter = () => (
  <footer className="bg-[hsl(220 6% 21%)] border-t border-white/10 py-8 sm:py-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <img src={helperpLogo} alt="HelpERP" className="h-8 w-auto brightness-0 invert" />
        <div className="flex gap-6 text-sm text-white/50">
          <a href="https://ajuda.vendaerp.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            Central de Vendas
          </a>
          <a href="https://ajuda.helpdigitalti.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            Central de Ajuda
          </a>
        </div>
      </div>
      <div className="mt-6 text-center text-xs text-white/30">
        © 2026 HelpDigital TI. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

export default HelpERPFooter;

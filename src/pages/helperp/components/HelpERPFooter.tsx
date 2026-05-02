import helperpLogo from '@/assets/logo-helperp.png';

const HelpERPFooter = () => (
  <footer className="bg-background border-t border-border py-8 sm:py-10">
    <div className="max-w-[900px] mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <img src={helperpLogo} alt="HelpERP" className="h-8 w-auto" />
        <div className="flex gap-6 text-caption">
          <a href="https://ajuda.vendaerp.com.br" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            Central de Vendas
          </a>
          <a href="https://ajuda.helpdigitalti.com.br" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            Central de Ajuda
          </a>
        </div>
      </div>
      <div className="mt-6 text-center text-caption text-muted-foreground">
        © 2026 HelpDigital TI. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

export default HelpERPFooter;

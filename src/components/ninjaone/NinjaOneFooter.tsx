import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Youtube, Mail } from 'lucide-react';

const footerLinks = {
  produto: [
    { label: 'Recursos', href: '/ninjaone#recursos' },
    { label: 'Planos', href: '/ninjaone/planos' },
    { label: 'Integrações', href: '/ninjaone#integracoes' },
    { label: 'Atualizações', href: '/ninjaone#atualizacoes' },
  ],
  empresa: [
    { label: 'Sobre', href: '/ninjaone#sobre' },
    { label: 'Carreiras', href: '/ninjaone#carreiras' },
    { label: 'Blog', href: '/ninjaone#blog' },
    { label: 'Parceiros', href: '/ninjaone#parceiros' },
  ],
  suporte: [
    { label: 'Central de Ajuda', href: '/ninjaone#ajuda' },
    { label: 'Documentação', href: '/ninjaone#docs' },
    { label: 'Comunidade', href: '/ninjaone#comunidade' },
    { label: 'Status', href: '/ninjaone#status' },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: 'https://linkedin.com/company/ninjaone', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/ninjaone', label: 'Twitter' },
  { icon: Youtube, href: 'https://youtube.com/ninjaone', label: 'YouTube' },
  { icon: Mail, href: 'mailto:contato@ninjaone.com.br', label: 'Email' },
];

const NinjaOneFooter = () => {
  return (
    <footer className="bg-[hsl(var(--ninjaone-dark))] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/ninjaone" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[hsl(var(--ninjaone-primary))] flex items-center justify-center">
                <span className="font-bold text-white text-lg">N</span>
              </div>
              <span className="font-logo text-xl text-white">NinjaOne</span>
            </Link>
            <p className="text-gray-400 text-sm mb-4 max-w-xs">
              Plataforma líder mundial em gerenciamento automatizado de endpoints para empresas de todos os tamanhos.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[hsl(var(--ninjaone-primary))] transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Produto</h4>
            <ul className="space-y-2">
              {footerLinks.produto.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2">
              {footerLinks.suporte.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} NinjaOne. Distribuído por{' '}
            <Link to="/" className="text-primary hover:underline">HelpDigital</Link>
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link to="/ninjaone/privacidade" className="hover:text-white transition-colors">
              Privacidade
            </Link>
            <Link to="/ninjaone/termos" className="hover:text-white transition-colors">
              Termos
            </Link>
            <Link to="/ninjaone/cookies" className="hover:text-white transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default NinjaOneFooter;

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ninjaOneLogo from '@/assets/ninjaone-logo.png';
import helpDigitalLogo from '@/assets/logo-escura.png';

const navLinks = [
  { label: 'Início', href: '/ninjaone' },
  { label: 'Soluções', href: '/ninjaone#solucoes' },
  { label: 'Planos', href: '/ninjaone/planos' },
  { label: 'Recursos', href: '/ninjaone#recursos' },
  { label: 'Contato', href: '/ninjaone#contato' },
];

const NinjaOneHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href.includes('#')) {
      return location.pathname === href.split('#')[0];
    }
    return location.pathname === href;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Co-branded logo: HelpDigital × NinjaOne */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center group"
              aria-label="Voltar ao HelpDigital App Hub"
            >
              <img
                src={helpDigitalLogo}
                alt="HelpDigital"
                className="h-7 w-auto transition-opacity group-hover:opacity-80"
              />
            </Link>
            <span className="text-muted-foreground/40 text-lg leading-none select-none" aria-hidden="true">×</span>
            <Link to="/ninjaone" className="flex items-center">
              <img
                src={ninjaOneLogo}
                alt="NinjaOne"
                className="h-7 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? 'text-brand-orange'
                    : 'text-navy hover:text-brand-orange'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              asChild
              className="bg-cta hover:bg-cta-hover text-cta-foreground"
            >
              <Link to="/ninjaone/planos">Ver Planos</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-3 -mr-1 text-foreground rounded-md hover:bg-secondary transition-colors"
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border"
          >
            <nav className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive(link.href)
                      ? 'bg-brand-orange/10 text-brand-orange'
                      : 'text-navy hover:bg-secondary hover:text-brand-orange'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                <Button
                  asChild
                  className="w-full bg-cta hover:bg-cta-hover text-cta-foreground"
                >
                  <Link to="/ninjaone/planos" onClick={() => setIsMobileMenuOpen(false)}>
                    Ver Planos
                  </Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NinjaOneHeader;

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
    <header className="fixed top-0 left-0 right-0 z-50 bg-[hsl(var(--ninjaone-dark))]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Back to Hub + Logo */}
          <div className="flex items-center gap-4">
            <Link 
              to="/"
              className="flex items-center gap-1 text-white/70 hover:text-white text-sm transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Hub</span>
            </Link>
            <Link to="/ninjaone" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[hsl(var(--ninjaone-primary))] flex items-center justify-center">
                <span className="font-bold text-white text-lg">N</span>
              </div>
              <span className="font-logo text-xl text-white">NinjaOne</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? 'text-[hsl(var(--ninjaone-primary))]'
                    : 'text-white/70 hover:text-white'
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
              className="bg-[hsl(var(--ninjaone-primary))] hover:bg-[hsl(var(--ninjaone-primary))]/90 text-white"
            >
              <Link to="/ninjaone/planos">Ver Planos</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white"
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
            className="md:hidden bg-[hsl(var(--ninjaone-dark))] border-t border-white/10"
          >
            <nav className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-[hsl(var(--ninjaone-primary))]/20 text-[hsl(var(--ninjaone-primary))]'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                <Button 
                  asChild
                  className="w-full bg-[hsl(var(--ninjaone-primary))] hover:bg-[hsl(var(--ninjaone-primary))]/90 text-white"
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

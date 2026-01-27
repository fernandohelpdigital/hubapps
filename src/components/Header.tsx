import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, User, LogOut, LayoutDashboard } from 'lucide-react';
import logoEscura from '@/assets/logo-escura.png';
import { useAuth } from '@/hooks/useAuth';
import AuthModal from '@/components/auth/AuthModal';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { user, profile, signOut, loading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#aplicativos', label: 'Aplicativos' },
    { href: '#sobre', label: 'Sobre' },
    { href: '#contato', label: 'Contato' },
  ];

  const handleSignOut = async () => {
    await signOut();
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-surface/95 backdrop-blur-md shadow-medium py-2' 
            : 'bg-surface/95 backdrop-blur-md py-3'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo escura para fundo claro */}
          <a href="#" className="flex items-center group">
            <img 
              src={logoEscura} 
              alt="HelpDigital" 
              className="h-12 sm:h-14 md:h-16 w-auto transition-transform group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-foreground/70 hover:text-primary font-medium transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Auth & CTA Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">
                      Olá, {profile?.full_name?.split(' ')[0] || 'Usuário'}
                    </span>
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary 
                                 hover:text-primary-dark transition-colors border border-primary rounded-lg
                                 hover:bg-primary/10"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-foreground/70 
                                 hover:text-destructive transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground/70 
                               hover:text-primary transition-colors border border-border rounded-lg
                               hover:border-primary"
                  >
                    <User className="w-4 h-4" />
                    Entrar
                  </button>
                )}
              </>
            )}
            <a
              href="https://wa.me/5562985139000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 btn-primary-gradient text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Fale Conosco
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-surface/95 backdrop-blur-md border-t border-border"
            >
              <nav className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-foreground hover:text-primary font-medium py-2 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                
                {/* Auth buttons mobile */}
                {!loading && (
                  <>
                    {user ? (
                      <div className="pt-4 border-t border-border space-y-2">
                        <p className="text-sm text-muted-foreground mb-2">
                          Olá, {profile?.full_name?.split(' ')[0] || 'Usuário'}
                        </p>
                        <Link
                          to="/dashboard"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-primary hover:text-primary-dark font-medium py-2 transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          Ir para Dashboard
                        </Link>
                        <button
                          onClick={handleSignOut}
                          className="flex items-center gap-2 text-foreground hover:text-destructive font-medium py-2 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Sair da conta
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          setIsAuthModalOpen(true);
                        }}
                        className="flex items-center gap-2 text-foreground hover:text-primary font-medium py-2 transition-colors"
                      >
                        <User className="w-4 h-4" />
                        Entrar / Criar conta
                      </button>
                    )}
                  </>
                )}

                <a
                  href="https://wa.me/5562985139000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-gradient text-sm text-center mt-2 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Fale Conosco
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
};

export default Header;

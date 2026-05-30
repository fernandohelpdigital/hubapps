import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, User, LogOut, LayoutDashboard } from 'lucide-react';
import { toast } from 'sonner';
import logoEscura from '@/assets/logo-escura.png';
import { useAuth } from '@/hooks/useAuth';
import AuthModal from '@/components/auth/AuthModal';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { user, profile, signOut, loading } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Auto-open AuthModal when a protected route redirected here with ?auth=login
  useEffect(() => {
    if (loading) return;
    if (searchParams.get('auth') === 'login' && !user) {
      setIsAuthModalOpen(true);
      toast.info('Faça login para continuar.');
    }
  }, [searchParams, user, loading]);

  const handleAuthSuccess = () => {
    const from = searchParams.get('from');
    setSearchParams({}, { replace: true });
    if (from && from.startsWith('/')) {
      navigate(from, { replace: true });
    }
  };

  const handleAuthClose = () => {
    setIsAuthModalOpen(false);
    if (searchParams.get('auth') === 'login') {
      const next = new URLSearchParams(searchParams);
      next.delete('auth');
      next.delete('from');
      setSearchParams(next, { replace: true });
    }
  };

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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 bg-background border-b ${
          isScrolled ? 'border-border py-2' : 'border-transparent py-3'
        }`}
      >
        <nav className="max-w-[900px] mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo escura para fundo claro */}
          <a href="#" className="flex items-center group rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label="HelpDigital — ir para o início">
            <img 
              src={logoEscura} 
              alt="HelpDigital" 
              className="h-12 sm:h-14 md:h-16 w-auto transition-transform group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation — Things-style: Storm Gray inactive, Ocean Blue hover */}
          <ul className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[15px] font-semibold text-muted-foreground hover:text-navy transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Auth & CTA Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3 ml-6">
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-2">
                    <span className="hidden lg:inline text-sm text-muted-foreground">
                      Olá, {profile?.full_name?.split(' ')[0] || 'Usuário'}
                    </span>
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-2 px-3 py-1.5 text-[15px] font-semibold text-navy 
                                 hover:text-brand-orange transition-colors border border-border rounded-md
                                 hover:border-brand-orange"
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
                    className="flex items-center gap-2 px-3 py-1.5 text-[15px] font-semibold text-muted-foreground 
                               hover:text-navy transition-colors border border-border rounded-md
                               hover:border-navy"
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
            className="md:hidden p-3 -mr-1 text-foreground rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-t border-border"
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
        onClose={handleAuthClose}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
};

export default Header;

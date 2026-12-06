import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, User, LogOut, LayoutDashboard } from 'lucide-react';
import { toast } from 'sonner';
import logoBranca from '@/assets/logo-branca-header.png';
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
        className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 transition-all duration-200 ${
          isScrolled ? 'pt-2' : 'pt-3'
        }`}
      >
        {/* Barra flutuante em vidro fosco azul-marinho: legível sobre o topo escuro e sobre o conteúdo claro */}
        <nav className="hd-glass-nav max-w-[1200px] mx-auto rounded-2xl pl-4 pr-2 sm:pl-5 sm:pr-3 py-2 flex items-center justify-between">
          {/* Logo branca sobre o vidro escuro */}
          <a href="#" className="flex items-center group rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label="HelpDigital — ir para o início">
            <img 
              src={logoBranca}
              alt="HelpDigital"
              className="h-7 sm:h-8 w-auto transition-transform group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation — Things-style: Storm Gray inactive, Ocean Blue hover */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="px-3 py-2 rounded-full text-[15px] font-semibold text-white/80 hover:text-white hover:bg-white/10 transition-colors"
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
                    <span className="hidden lg:inline text-sm text-white/70">
                      Olá, {profile?.full_name?.split(' ')[0] || 'Usuário'}
                    </span>
                    <Link
                      to="/dashboard"
                      className="hd-glass-dark flex items-center gap-2 px-3 py-1.5 text-[15px] font-semibold text-white
                                 hover:text-brand-orange transition-colors rounded-full"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <button
                      onClick={handleSignOut}
                      aria-label="Sair da conta"
                      className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white/70
                                 hover:text-white transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="hd-glass-dark flex items-center gap-2 px-4 py-2 text-[15px] font-semibold text-white
                               hover:bg-white/20 transition-colors rounded-full"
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
              className="flex items-center gap-2 btn-primary-gradient text-sm rounded-full px-4 py-2 shadow-glow-orange"
            >
              <MessageCircle className="w-4 h-4" />
              Fale Conosco
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-11 h-11 grid place-items-center text-white rounded-xl bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="md:hidden hd-glass-nav mt-2 rounded-3xl text-white"
            >
              <nav className="flex flex-col p-3 gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="min-h-[52px] flex items-center px-4 rounded-2xl text-white text-[17px] font-semibold hover:bg-white/10 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                
                {/* Auth buttons mobile */}
                {!loading && (
                  <>
                    {user ? (
                      <div className="mt-2 pt-3 border-t border-white/15 space-y-1 px-1">
                        <p className="text-sm text-white/70 mb-1 px-3">
                          Olá, {profile?.full_name?.split(' ')[0] || 'Usuário'}
                        </p>
                        <Link
                          to="/dashboard"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="min-h-[48px] flex items-center gap-2 px-3 rounded-2xl text-white font-semibold hover:bg-white/10 transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          Ir para Dashboard
                        </Link>
                        <button
                          onClick={handleSignOut}
                          className="min-h-[48px] w-full flex items-center gap-2 px-3 rounded-2xl text-white/80 font-semibold hover:bg-white/10 transition-colors"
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
                        className="hd-glass-dark mt-2 min-h-[50px] flex items-center justify-center gap-2 rounded-2xl text-white font-semibold"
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
                  className="btn-primary-gradient text-[15px] text-center mt-2 min-h-[50px] rounded-2xl flex items-center justify-center gap-2 shadow-glow-orange"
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

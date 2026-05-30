import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Building2,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import logoEscura from '@/assets/logo-escura.png';
import { EditProfileModal } from '@/components/dashboard/admin/EditProfileModal';

interface DashboardLayoutProps {
  children: React.ReactNode;
  requiredRole?: 'franqueado' | 'profissional_ti' | 'admin' | 'lead';
}

interface MenuItem {
  icon: React.ElementType;
  label: string;
  href: string;
  badge?: string;
}

const menuConfig: Record<string, MenuItem[]> = {
  franqueado: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/franqueado' },
    { icon: FolderKanban, label: 'Meus Projetos', href: '/dashboard/franqueado/projetos' },
    { icon: Users, label: 'Leads', href: '/dashboard/franqueado/leads' },
    { icon: BarChart3, label: 'Estatísticas', href: '/dashboard/franqueado/stats' },
    { icon: Settings, label: 'Configurações', href: '/dashboard/franqueado/config' }
  ],
  profissional_ti: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/comercial' },
    { icon: Users, label: 'Leads', href: '/dashboard/comercial/leads' },
    { icon: FolderKanban, label: 'Pipeline', href: '/dashboard/comercial/pipeline' },
    { icon: BarChart3, label: 'Relatórios', href: '/dashboard/comercial/relatorios' }
  ],
  admin: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/admin' },
    { icon: Users, label: 'Leads', href: '/dashboard/admin/leads' },
    { icon: Building2, label: 'Franqueados', href: '/dashboard/admin/franqueados' },
    { icon: FolderKanban, label: 'Projetos', href: '/dashboard/admin/projetos' },
    { icon: BarChart3, label: 'Analytics', href: '/dashboard/admin/analytics' }
  ]
};

const roleLabels: Record<string, string> = {
  franqueado: 'Área do Franqueado',
  profissional_ti: 'Área Comercial',
  admin: 'Administração',
  lead: 'Área do Usuário'
};

export const DashboardLayout = ({ children, requiredRole }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const { user, profile, loading, signOut, hasRole, isAdmin, isFranqueado } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine the user's primary role for dashboard
  const getUserRole = (): string => {
    if (isAdmin) return 'admin';
    if (isFranqueado) return 'franqueado';
    if (hasRole('profissional_ti')) return 'profissional_ti';
    return 'lead';
  };

  const currentRole = getUserRole();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/');
    }

    // Check role permission
    if (!loading && requiredRole && !hasRole(requiredRole) && !isAdmin) {
      navigate('/dashboard');
    }
  }, [user, loading, requiredRole, hasRole, isAdmin, navigate]);

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const currentMenu = menuConfig[currentRole] || [];

  // Breadcrumb: "Área X / current page" derived from menu config + current path
  const currentPage = useMemo(() => {
    const exact = currentMenu.find((m) => location.pathname === m.href);
    if (exact) return exact.label;
    const partial = currentMenu.find((m) => location.pathname.startsWith(m.href + '/'));
    return partial ? partial.label : 'Dashboard';
  }, [currentMenu, location.pathname]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 bg-background border-r border-border transition-all duration-300",
          sidebarOpen ? "w-64" : "w-20",
          "hidden lg:flex flex-col"
        )}
      >
        {/* Logo + collapse */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border">
          <Link
            to="/"
            className="flex items-center gap-2 min-w-0"
            aria-label="Voltar ao HelpDigital App Hub"
          >
            {sidebarOpen ? (
              <img src={logoEscura} alt="HelpDigital" className="h-9 w-auto" />
            ) : (
              <img src={logoEscura} alt="HelpDigital" className="h-8 w-auto" />
            )}
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label={sidebarOpen ? 'Recolher menu' : 'Expandir menu'}
          >
            {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </div>

        {/* Role label */}
        {sidebarOpen && (
          <div className="px-4 py-3 border-b border-border">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              {roleLabels[currentRole]}
            </span>
          </div>
        )}

        {/* Menu items — active state: left orange border + subtle bg + dark text */}
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {currentMenu.map((item) => {
            const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "group relative flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors",
                  isActive
                    ? "bg-secondary text-foreground font-semibold"
                    : "text-muted-foreground font-medium hover:bg-secondary hover:text-foreground"
                )}
                title={!sidebarOpen ? item.label : undefined}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r-sm bg-brand-orange"
                  />
                )}
                <item.icon className={cn("w-5 h-5 flex-shrink-0", isActive && "text-brand-orange")} />
                {sidebarOpen && (
                  <>
                    <span>{item.label}</span>
                    {item.badge && (
                      <Badge variant="secondary" className="ml-auto">
                        {item.badge}
                      </Badge>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User info + logout */}
        <div className="p-3 border-t border-border">
          {profile && (
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              aria-label="Editar perfil"
              className={cn(
                "w-full flex items-center gap-3 mb-2 rounded-md p-2 text-left",
                "hover:bg-secondary transition-colors",
                !sidebarOpen && "justify-center"
              )}
            >
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-foreground text-background text-sm font-bold">
                  {profile.full_name?.charAt(0).toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              {sidebarOpen && (
                <div className="overflow-hidden flex-1 min-w-0">
                  <p className="font-semibold text-foreground truncate text-sm leading-tight">
                    {profile.full_name}
                  </p>
                  <p className="text-[13px] text-muted-foreground truncate leading-tight mt-0.5">
                    {profile.email}
                  </p>
                </div>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium",
              "text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors",
              !sidebarOpen && "justify-center px-0"
            )}
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            {sidebarOpen && <span>Sair</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-64 bg-background border-r border-border flex flex-col">
            <div className="h-16 flex items-center justify-between px-4 border-b border-border">
              <Link to="/" className="flex items-center" aria-label="Voltar ao Hub">
                <img src={logoEscura} alt="HelpDigital" className="h-9 w-auto" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
                className="p-3 -m-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-4 py-3 border-b border-border">
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                {roleLabels[currentRole]}
              </span>
            </div>

            <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
              {currentMenu.map((item) => {
                const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "group relative flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors",
                      isActive
                        ? "bg-secondary text-foreground font-semibold"
                        : "text-muted-foreground font-medium hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r-sm bg-brand-orange"
                      />
                    )}
                    <item.icon className={cn("w-5 h-5", isActive && "text-brand-orange")} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-border">
              {profile && (
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {profile.full_name?.charAt(0).toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="overflow-hidden">
                    <p className="font-semibold text-foreground truncate text-sm">
                      {profile.full_name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {profile.email}
                    </p>
                  </div>
                </div>
              )}
              
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
                <span>Sair</span>
              </Button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        sidebarOpen ? "lg:ml-64" : "lg:ml-20"
      )}>
        {/* Top Bar — breadcrumb + back to hub */}
        <header className="h-16 bg-background border-b border-border flex items-center justify-between gap-3 px-4 lg:px-6 sticky top-0 z-40">
          <div className="flex items-center gap-3 min-w-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-sm min-w-0">
              <span className="text-muted-foreground font-medium truncate">
                {roleLabels[currentRole]}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/60 flex-shrink-0" aria-hidden="true" />
              <span className="text-foreground font-semibold truncate">{currentPage}</span>
            </nav>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-body-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            Ir para o Hub
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </header>

        {/* Content */}
        <div className="p-4 lg:p-6">
          {children}
        </div>
      </main>

      {/* Edit Profile Modal */}
      <EditProfileModal 
        open={profileModalOpen} 
        onClose={() => setProfileModalOpen(false)} 
      />
    </div>
  );
};

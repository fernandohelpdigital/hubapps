import { useState, useEffect } from 'react';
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
  ChevronRight,
  Building2,
  Bell,
  UserCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useState as useReactState } from 'react';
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
  const [profileModalOpen, setProfileModalOpen] = useReactState(false);
  const { user, profile, roles, loading, signOut, hasRole, isAdmin, isFranqueado } = useAuth();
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
          "fixed inset-y-0 left-0 z-50 bg-card border-r border-border transition-all duration-300",
          sidebarOpen ? "w-64" : "w-20",
          "hidden lg:flex flex-col"
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg font-logo">H</span>
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <span className="text-lg font-bold text-foreground font-logo">HelpDigital</span>
              </div>
            )}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:flex"
          >
            <ChevronRight className={cn("h-4 w-4 transition-transform", !sidebarOpen && "rotate-180")} />
          </Button>
        </div>

        {/* Role Label */}
        {sidebarOpen && (
          <div className="px-4 py-3 border-b border-border">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {roleLabels[currentRole]}
            </span>
          </div>
        )}

        {/* Menu Items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {currentMenu.map((item) => {
            const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && (
                  <>
                    <span className="font-medium">{item.label}</span>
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

        {/* User Info + Logout */}
        <div className="p-4 border-t border-border">
          {profile && (
            <div 
              className={cn(
                "flex items-center gap-3 mb-3 cursor-pointer hover:bg-muted/50 rounded-lg p-2 -m-2", 
                !sidebarOpen && "justify-center"
              )}
              onClick={() => setProfileModalOpen(true)}
            >
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {profile.full_name?.charAt(0).toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              {sidebarOpen && (
                <div className="overflow-hidden flex-1">
                  <p className="font-semibold text-foreground truncate text-sm">
                    {profile.full_name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {profile.email}
                  </p>
                </div>
              )}
              {sidebarOpen && <UserCircle className="w-4 h-4 text-muted-foreground" />}
            </div>
          )}
          
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10",
              !sidebarOpen && "justify-center px-0"
            )}
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>Sair</span>}
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-64 bg-card border-r border-border flex flex-col">
            {/* Same content as desktop sidebar */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-border">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg font-logo">H</span>
                </div>
                <span className="text-lg font-bold text-foreground font-logo">HelpDigital</span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="px-4 py-3 border-b border-border">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {roleLabels[currentRole]}
              </span>
            </div>

            <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
              {currentMenu.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                      isActive 
                        ? "bg-primary text-primary-foreground" 
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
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
        {/* Top Bar */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 lg:px-6 sticky top-0 z-40">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="hidden lg:block">
            {/* Breadcrumb or page title can go here */}
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </Button>
          </div>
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

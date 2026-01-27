import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';

export default function DashboardIndex() {
  const { loading, isAdmin, isFranqueado, hasRole } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Redirect based on role
  if (isAdmin) {
    return <Navigate to="/dashboard/admin" replace />;
  }

  if (isFranqueado) {
    return <Navigate to="/dashboard/franqueado" replace />;
  }

  if (hasRole('profissional_ti')) {
    return <Navigate to="/dashboard/comercial" replace />;
  }

  // Default lead view
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Bem-vindo ao HelpDigital</h1>
          <p className="text-muted-foreground">
            Explore nossos aplicativos e ferramentas disponíveis.
          </p>
        </div>

        <div className="bg-card rounded-xl border border-border p-8 text-center">
          <h2 className="text-lg font-semibold text-foreground mb-2">
            Área do Usuário
          </h2>
          <p className="text-muted-foreground mb-4">
            Aqui você pode visualizar os aplicativos que demonstrou interesse e acompanhar seu histórico.
          </p>
          <a 
            href="/"
            className="inline-block btn-primary-gradient"
          >
            Ver Aplicativos
          </a>
        </div>
      </div>
    </DashboardLayout>
  );
}

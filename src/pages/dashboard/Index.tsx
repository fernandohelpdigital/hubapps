import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';

export default function DashboardIndex() {
  const { loading, profile, isAdmin, isFranqueado, hasRole } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-orange" />
      </div>
    );
  }

  if (isAdmin) return <Navigate to="/dashboard/admin" replace />;
  if (isFranqueado) return <Navigate to="/dashboard/franqueado" replace />;
  if (hasRole('profissional_ti')) return <Navigate to="/dashboard/comercial" replace />;

  // Default lead view — no specific role, prospect that signed up
  const firstName = profile?.full_name?.split(' ')[0] ?? null;

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
            {firstName ? `Olá, ${firstName}` : 'Bem-vindo'}
          </h1>
          <p className="text-muted-foreground mt-1">
            Você está no HelpDigital App Hub. Explore as ferramentas disponíveis na rede.
          </p>
        </div>

        <div className="rounded-md border border-border bg-background shadow-soft p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="w-12 h-12 rounded-md bg-brand-orange/10 text-brand-orange grid place-items-center shrink-0">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-foreground">
                Comece pelo catálogo de aplicativos
              </h2>
              <p className="text-body-xs text-muted-foreground mt-1 leading-relaxed">
                Encontre a ferramenta certa para sua operação. Use a busca, filtre por
                categoria ou converse com nosso time pelo WhatsApp.
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 shrink-0
                         bg-foreground text-background hover:bg-brand-orange hover:text-brand-orange-foreground
                         font-semibold text-sm rounded-md px-5 py-2.5 transition-colors"
            >
              Ver aplicativos
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

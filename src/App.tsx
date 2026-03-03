import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/dashboard/ProtectedRoute";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Dashboard pages
import DashboardIndex from "./pages/dashboard/Index";
import FranqueadoDashboard from "./pages/dashboard/franqueado/Index";
import FranqueadoProjects from "./pages/dashboard/franqueado/Projects";
import FranqueadoProjectForm from "./pages/dashboard/franqueado/ProjectForm";
import FranqueadoLeads from "./pages/dashboard/franqueado/Leads";
import ComercialDashboard from "./pages/dashboard/comercial/Index";
import ComercialPipeline from "./pages/dashboard/comercial/Pipeline";
import AdminDashboard from "./pages/dashboard/admin/Index";
import AdminLeads from "./pages/dashboard/admin/Leads";
import AdminFranqueados from "./pages/dashboard/admin/Franqueados";
import AdminProjetos from "./pages/dashboard/admin/Projetos";
import AdminAnalytics from "./pages/dashboard/admin/Analytics";

// Auth pages
import ResetPassword from "./pages/ResetPassword";

// NinjaOne pages
import NinjaOneIndex from "./pages/ninjaone/Index";
import NinjaOnePlanos from "./pages/ninjaone/Planos";

// HelpERP pages
import HelpERPIndex from "./pages/helperp/Index";

// CAF pages
import CAFIndex from "./pages/caf/Index";
import CAFApps from "./pages/caf/Apps";
import CAFAvisos from "./pages/caf/Avisos";
import CAFBiblioteca from "./pages/caf/Biblioteca";
import CAFTarefas from "./pages/caf/Tarefas";

const queryClient = new QueryClient();

// Main App component with all providers
const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* NinjaOne Routes */}
            <Route path="/ninjaone" element={<NinjaOneIndex />} />
            <Route path="/ninjaone/planos" element={<NinjaOnePlanos />} />

            {/* HelpERP Routes */}
            <Route path="/helperp" element={<HelpERPIndex />} />

            {/* CAF Routes */}
            <Route path="/caf" element={
              <ProtectedRoute requiredRole="franqueado">
                <CAFIndex />
              </ProtectedRoute>
            } />
            <Route path="/caf/apps" element={
              <ProtectedRoute requiredRole="franqueado">
                <CAFApps />
              </ProtectedRoute>
            } />
            <Route path="/caf/avisos" element={
              <ProtectedRoute requiredRole="franqueado">
                <CAFAvisos />
              </ProtectedRoute>
            } />
            <Route path="/caf/biblioteca" element={
              <ProtectedRoute requiredRole="franqueado">
                <CAFBiblioteca />
              </ProtectedRoute>
            } />
            <Route path="/caf/tarefas" element={
              <ProtectedRoute requiredRole="franqueado">
                <CAFTarefas />
              </ProtectedRoute>
            } />
            
            {/* Dashboard Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardIndex />
              </ProtectedRoute>
            } />

            {/* Franqueado Routes */}
            <Route path="/dashboard/franqueado" element={
              <ProtectedRoute requiredRole="franqueado">
                <FranqueadoDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/franqueado/projetos" element={
              <ProtectedRoute requiredRole="franqueado">
                <FranqueadoProjects />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/franqueado/projetos/novo" element={
              <ProtectedRoute requiredRole="franqueado">
                <FranqueadoProjectForm />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/franqueado/projetos/:id" element={
              <ProtectedRoute requiredRole="franqueado">
                <FranqueadoProjectForm />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/franqueado/leads" element={
              <ProtectedRoute requiredRole="franqueado">
                <FranqueadoLeads />
              </ProtectedRoute>
            } />

            {/* Comercial Routes */}
            <Route path="/dashboard/comercial" element={
              <ProtectedRoute requiredRole="profissional_ti">
                <ComercialDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/comercial/pipeline" element={
              <ProtectedRoute requiredRole="profissional_ti">
                <ComercialPipeline />
              </ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route path="/dashboard/admin" element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin/leads" element={
              <ProtectedRoute requiredRole="admin">
                <AdminLeads />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin/franqueados" element={
              <ProtectedRoute requiredRole="admin">
                <AdminFranqueados />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin/projetos" element={
              <ProtectedRoute requiredRole="admin">
                <AdminProjetos />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin/analytics" element={
              <ProtectedRoute requiredRole="admin">
                <AdminAnalytics />
              </ProtectedRoute>
            } />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

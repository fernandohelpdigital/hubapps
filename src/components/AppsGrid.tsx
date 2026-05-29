import { useState, useMemo, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { App, FilterStatus } from '@/types/app';
import { apps } from '@/data/apps';
import AppCard from './AppCard';
import FilterButtons from './FilterButtons';
import { useAuth } from '@/hooks/useAuth';

// Modais carregados sob demanda — reduzem JS inicial e custo de mount
const AppModal = lazy(() => import('./AppModal'));
const LeadCaptureModal = lazy(() => import('./auth/LeadCaptureModal'));

const AppsGrid = () => {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('todos');
  const [selectedApp, setSelectedApp] = useState<App | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [appForLeadCapture, setAppForLeadCapture] = useState<App | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const filteredApps = useMemo(() => {
    if (activeFilter === 'todos') return apps;
    return apps.filter((app) => app.status === activeFilter);
  }, [activeFilter]);

  const handleCardClick = (app: App) => {
    setSelectedApp(app);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedApp(null), 200);
  };

  const handleAccessApp = (app: App) => {
    // Skip lead capture for apps that handle their own
    if (app.skipLeadCapture && app.url) {
      if (app.url.startsWith('/')) {
        navigate(app.url);
      } else {
        window.open(app.url, '_blank', 'noopener,noreferrer');
      }
      handleCloseModal();
      return;
    }
    setAppForLeadCapture(app);
    setIsLeadCaptureOpen(true);
    handleCloseModal();
  };

  return (
    <section id="aplicativos" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-section sm:py-20">
      {/* Section header */}
      <div className="text-center mb-10 sm:mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-display font-extrabold text-foreground mb-3"
        >
          Nossos Aplicativos
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="text-subheading text-muted-foreground"
        >
          Escolha a ferramenta perfeita para seu negócio
        </motion.p>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mb-8 sm:mb-12"
      >
        <FilterButtons
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
      </motion.div>

      {/* Apps grid — equal-height cards, consistent gap */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-20px items-stretch">
        {filteredApps.map((app, index) => (
          <AppCard
            key={app.id}
            app={app}
            index={index}
            onClick={() => handleCardClick(app)}
          />
        ))}
      </div>

      {/* Empty state */}
      {filteredApps.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">
            Nenhum aplicativo encontrado com esse filtro.
          </p>
        </div>
      )}

      {/* Modais lazy — só montam quando abertos pela primeira vez */}
      <Suspense fallback={null}>
        {(isModalOpen || selectedApp) && (
          <AppModal
            app={selectedApp}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onAccessApp={handleAccessApp}
          />
        )}
        {appForLeadCapture && (
          <LeadCaptureModal
            isOpen={isLeadCaptureOpen}
            onClose={() => {
              setIsLeadCaptureOpen(false);
              setAppForLeadCapture(null);
            }}
            app={appForLeadCapture}
          />
        )}
      </Suspense>
    </section>
  );
};

export default AppsGrid;

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { App, FilterStatus } from '@/types/app';
import { apps } from '@/data/apps';
import AppCard from './AppCard';
import AppModal from './AppModal';
import FilterButtons from './FilterButtons';
import LeadCaptureModal from './auth/LeadCaptureModal';
import { useAuth } from '@/hooks/useAuth';

const AppsGrid = () => {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('todos');
  const [selectedApp, setSelectedApp] = useState<App | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [appForLeadCapture, setAppForLeadCapture] = useState<App | null>(null);
  const { user } = useAuth();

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
    setAppForLeadCapture(app);
    setIsLeadCaptureOpen(true);
    handleCloseModal();
  };

  return (
    <section id="aplicativos" className="max-w-7xl mx-auto px-6 py-20">
      {/* Section header */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-foreground mb-4"
        >
          Nossos Aplicativos
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground"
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
        className="mb-12"
      >
        <FilterButtons
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
      </motion.div>

      {/* Apps grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

      {/* App Detail Modal */}
      <AppModal
        app={selectedApp}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAccessApp={handleAccessApp}
      />

      {/* Lead Capture Modal */}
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
    </section>
  );
};

export default AppsGrid;

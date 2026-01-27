import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { App, FilterStatus } from '@/types/app';
import { apps } from '@/data/apps';
import AppCard from './AppCard';
import AppModal from './AppModal';
import FilterButtons from './FilterButtons';

const AppsGrid = () => {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('todos');
  const [selectedApp, setSelectedApp] = useState<App | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredApps = useMemo(() => {
    if (activeFilter === 'todos') return apps;
    return apps.filter((app) => app.status === activeFilter);
  }, [activeFilter]);

  const counts = useMemo(() => ({
    todos: apps.length,
    disponivel: apps.filter((app) => app.status === 'disponivel').length,
    desenvolvimento: apps.filter((app) => app.status === 'desenvolvimento').length,
    embreve: apps.filter((app) => app.status === 'embreve').length,
  }), []);

  const handleCardClick = (app: App) => {
    setSelectedApp(app);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedApp(null), 200);
  };

  return (
    <section id="apps" className="section-container">
      {/* Section header */}
      <div className="text-center mb-12">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
        >
          Nossos Aplicativos
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4"
        >
          Ferramentas para seu <span className="text-primary">sucesso</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8"
        >
          Explore nossa biblioteca de aplicativos desenvolvidos especialmente para franqueados HelpDigital.
        </motion.p>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <FilterButtons
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            counts={counts}
          />
        </motion.div>
      </div>

      {/* Apps grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* Modal */}
      <AppModal
        app={selectedApp}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default AppsGrid;

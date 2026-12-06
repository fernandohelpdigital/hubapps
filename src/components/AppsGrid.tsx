import { useState, useMemo, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Star, X } from 'lucide-react';
import { App } from '@/types/app';
import { apps } from '@/data/apps';
import AppCard from './AppCard';
import CategoryChips, { Category } from './CategoryChips';
import { useAuth } from '@/hooks/useAuth';

// Modais carregados sob demanda — reduzem JS inicial e custo de mount
const AppModal = lazy(() => import('./AppModal'));
const LeadCaptureModal = lazy(() => import('./auth/LeadCaptureModal'));

// HelpERP is the anchor product — it gets a Featured banner above the grid
// and is excluded from the regular flow so it never appears twice.
const FEATURED_APP_ID = 12;

const AppsGrid = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState<App | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [appForLeadCapture, setAppForLeadCapture] = useState<App | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Hydrate state from URL on mount (Hero search submits to /?q=<query>#aplicativos)
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setSearchQuery(q);
  }, [searchParams]);

  const featuredApp = useMemo(() => apps.find((a) => a.id === FEATURED_APP_ID), []);

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return apps.filter((app) => {
      if (app.id === FEATURED_APP_ID) return false; // shown as Featured separately
      if (activeCategory !== 'todos' && app.categoria !== activeCategory) return false;
      if (!query) return true;
      return (
        app.nome.toLowerCase().includes(query) ||
        app.descricao.toLowerCase().includes(query) ||
        app.categoria.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  const featuredMatchesFilter = useMemo(() => {
    if (!featuredApp) return false;
    const query = searchQuery.trim().toLowerCase();
    if (activeCategory !== 'todos' && featuredApp.categoria !== activeCategory) return false;
    if (!query) return true;
    return (
      featuredApp.nome.toLowerCase().includes(query) ||
      featuredApp.descricao.toLowerCase().includes(query) ||
      featuredApp.categoria.toLowerCase().includes(query)
    );
  }, [featuredApp, activeCategory, searchQuery]);

  const clearSearch = () => {
    setSearchQuery('');
    if (searchParams.has('q')) {
      const next = new URLSearchParams(searchParams);
      next.delete('q');
      setSearchParams(next, { replace: true });
    }
  };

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
    <section id="aplicativos" className="relative overflow-hidden bg-gradient-to-b from-[#eef2f8] to-background dark:from-background">
      {/* Luz suave laranja e azul atrás dos cartões de vidro claro */}
      <div aria-hidden="true" className="hd-glow hd-glow-blue-soft -right-40 -top-10 w-[380px] h-[380px] sm:w-[560px] sm:h-[560px]" />
      <div aria-hidden="true" className="hd-glow hd-glow-orange-soft -left-40 top-[420px] w-[360px] h-[360px] sm:w-[520px] sm:h-[520px]" />
      <div aria-hidden="true" className="hd-glow hd-glow-blue-soft -right-32 top-[900px] w-[320px] h-[320px]" />
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-section sm:py-20">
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

      {/* Search bar — primary discovery action (marketplace pattern) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`mb-6 max-w-[640px] mx-auto ${searchQuery ? '' : 'hidden sm:block'}`}
      >
        <label htmlFor="apps-search" className="sr-only">Buscar aplicativos</label>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          <input
            id="apps-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar ferramenta (ex: ERP, leads, backup, CRM)"
            className="hd-glass-light w-full min-h-[52px] pl-12 pr-12 rounded-2xl
                       text-base text-foreground placeholder:text-muted-foreground
                       focus:ring-2 focus:ring-brand-orange/30
                       focus:outline-none transition-shadow duration-200"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Limpar busca"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-md
                         text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mb-8 sm:mb-10"
      >
        <CategoryChips active={activeCategory} onChange={setActiveCategory} />
      </motion.div>

      {/* Featured app — anchor product (HelpERP), only visible when it matches
       * the current filter, so search/category never feel inconsistent. */}
      {featuredApp && featuredMatchesFilter && (
        <motion.button
          type="button"
          onClick={() => handleCardClick(featuredApp)}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="group relative block w-full text-left mb-6 rounded-3xl bg-gradient-hero text-white
                     shadow-large hover:-translate-y-0.5
                     transition-all duration-200 overflow-hidden"
        >
          <div aria-hidden="true" className="hd-glow hd-glow-orange -right-16 -top-20 w-[240px] h-[240px]" />
          <div aria-hidden="true" className="hd-glow hd-glow-blue -left-20 -bottom-28 w-[240px] h-[240px]" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-5 p-5 sm:p-6">
            <div className="flex items-center gap-4 md:flex-1">
              <div className="shrink-0 w-14 h-14 rounded-2xl bg-gradient-brand text-white grid place-items-center shadow-glow-orange">
                <Star className="w-7 h-7 fill-current" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider
                                     text-[#ffb14a] bg-white/10 px-2 py-0.5 rounded-full">
                    <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                    Mais escolhido
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
                    {featuredApp.categoria}
                  </span>
                </div>
                <h3 className="text-subheading font-extrabold text-white leading-tight">
                  {featuredApp.nome}
                </h3>
                <p className="text-body-xs text-white/80 mt-1 leading-snug">
                  {featuredApp.descricao}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#ffb14a]
                              shrink-0 md:ml-4 group-hover:text-white transition-colors">
              Ver detalhes
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </div>
        </motion.button>
      )}

      {/* Apps grid — equal-height cards, consistent gap */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-20px items-stretch">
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
      {filteredApps.length === 0 && !featuredMatchesFilter && (
        <div className="text-center py-16 max-w-md mx-auto">
          <p className="text-foreground font-semibold mb-2">
            Nenhum aplicativo encontrado.
          </p>
          <p className="text-muted-foreground text-sm mb-4">
            {searchQuery
              ? `Tente outros termos ou remova filtros.`
              : `Nenhum app nesta categoria por enquanto.`}
          </p>
          {(searchQuery || activeCategory !== 'todos') && (
            <button
              type="button"
              onClick={() => {
                clearSearch();
                setActiveCategory('todos');
              }}
              className="text-sm font-semibold text-brand-orange hover:underline"
            >
              Limpar filtros
            </button>
          )}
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
      </div>
    </section>
  );
};

export default AppsGrid;

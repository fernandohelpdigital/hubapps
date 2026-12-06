import { useMemo } from 'react';
import { apps } from '@/data/apps';

export type Category = 'todos' | string;

interface CategoryChipsProps {
  active: Category;
  onChange: (category: Category) => void;
}

/**
 * Categories driven by the catalogue itself — order: "Todos" + each
 * unique categoria in apps.ts, sorted by count desc so the most populated
 * categories (Gestão, Vendas) appear first.
 */
const useCategories = (): Array<{ key: Category; label: string; count: number }> => {
  return useMemo(() => {
    const counts = new Map<string, number>();
    for (const app of apps) counts.set(app.categoria, (counts.get(app.categoria) || 0) + 1);
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    return [
      { key: 'todos', label: 'Todos', count: apps.length },
      ...sorted.map(([cat, n]) => ({ key: cat, label: cat, count: n })),
    ];
  }, []);
};

const CategoryChips = ({ active, onChange }: CategoryChipsProps) => {
  const categories = useCategories();

  return (
    <div
      role="tablist"
      aria-label="Filtrar aplicativos por categoria"
      className="hd-scroll-row flex flex-nowrap sm:flex-wrap sm:justify-center gap-2 overflow-x-auto -mx-4 px-4 py-1 sm:mx-0 sm:px-0"
    >
      {categories.map((cat) => {
        const isActive = active === cat.key;
        return (
          <button
            key={cat.key}
            role="tab"
            aria-selected={isActive}
            aria-pressed={isActive}
            onClick={() => onChange(cat.key)}
            className={`shrink-0 min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold
                       transition-all duration-200
                       ${
                         isActive
                           ? 'bg-gradient-brand text-white shadow-glow-orange'
                           : 'hd-glass-light text-foreground hover:-translate-y-0.5'
                       }`}
          >
            <span>{cat.label}</span>
            <span
              className={`text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded-sm
                          ${isActive ? 'bg-white/20 text-white' : 'bg-secondary text-muted-foreground'}`}
            >
              {cat.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryChips;

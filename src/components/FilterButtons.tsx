import { FilterStatus } from '@/types/app';

interface FilterButtonsProps {
  activeFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  counts: Record<FilterStatus, number>;
}

const FilterButtons = ({ activeFilter, onFilterChange, counts }: FilterButtonsProps) => {
  const filters: { key: FilterStatus; label: string }[] = [
    { key: 'todos', label: 'Todos' },
    { key: 'disponivel', label: 'Disponíveis' },
    { key: 'desenvolvimento', label: 'Em Desenvolvimento' },
    { key: 'embreve', label: 'Em Breve' },
  ];

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {filters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeFilter === filter.key
              ? 'bg-primary text-primary-foreground shadow-primary'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          {filter.label}
          <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-foreground/10">
            {counts[filter.key]}
          </span>
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;

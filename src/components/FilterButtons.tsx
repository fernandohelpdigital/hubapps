import { FilterStatus } from '@/types/app';

interface FilterButtonsProps {
  activeFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
}

const FilterButtons = ({ activeFilter, onFilterChange }: FilterButtonsProps) => {
  const filters: { key: FilterStatus; label: string }[] = [
    { key: 'todos', label: 'Todos' },
    { key: 'disponivel', label: 'Disponíveis' },
    { key: 'desenvolvimento', label: 'Em Desenvolvimento' },
    { key: 'embreve', label: 'Em Breve' },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4">
      {filters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 border-2
            ${
              activeFilter === filter.key
                ? 'bg-primary text-primary-foreground border-primary shadow-primary'
                : 'bg-surface text-foreground border-border hover:border-primary hover:text-primary'
            }
            hover:-translate-y-0.5`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;

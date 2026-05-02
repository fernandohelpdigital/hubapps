const stats = [
  { value: '150%', label: 'Margem líquida por cliente' },
  { value: '2.5x', label: 'Markup sobre seu custo' },
  { value: '100%', label: 'Receita recorrente mensal' },
  { value: '0', label: 'Investimento inicial' },
];

const HelpERPNumbers = () => (
  <section className="py-section sm:py-20 bg-card">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((s) => (
          <div
            key={s.value}
            className="bg-background rounded-xl p-6 sm:p-8 text-center shadow-sm border border-border hover:-translate-y-1 transition-transform duration-300"
          >
            <span className="block text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-2">
              {s.value}
            </span>
            <span className="text-sm sm:text-base text-muted-foreground font-medium">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HelpERPNumbers;

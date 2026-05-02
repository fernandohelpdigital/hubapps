import {
  Wallet, ShoppingCart, Package, Truck,
  FileText, FileCheck, Monitor, Users,
  CreditCard, BarChart3, Building2, Cloud
} from 'lucide-react';

const features = [
  { icon: Wallet, label: 'Financeiro' },
  { icon: ShoppingCart, label: 'Vendas' },
  { icon: Package, label: 'Estoque' },
  { icon: Truck, label: 'Compras' },
  { icon: FileText, label: 'NF-e' },
  { icon: FileCheck, label: 'NFS-e' },
  { icon: Monitor, label: 'PDV' },
  { icon: Users, label: 'CRM' },
  { icon: CreditCard, label: 'Boletos' },
  { icon: BarChart3, label: 'Relatórios' },
  { icon: Building2, label: 'Multi-empresa' },
  { icon: Cloud, label: 'Backup Cloud' },
];

const HelpERPFeatures = () => (
  <section className="py-16 sm:py-24 bg-[hsl(210 17% 96%)]">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[hsl(220 6% 21%)] text-center mb-10 sm:mb-14">
        Um ERP completo com sua marca
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-5">
        {features.map((f) => (
          <div
            key={f.label}
            className="bg-white rounded-xl p-4 flex flex-col items-center text-center border border-gray-100 hover:shadow-md transition-shadow duration-200"
          >
            <f.icon className="w-6 h-6 text-[hsl(215 95% 65%)] mb-2" />
            <span className="text-xs sm:text-sm font-semibold text-[hsl(220 6% 21%)]">{f.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HelpERPFeatures;

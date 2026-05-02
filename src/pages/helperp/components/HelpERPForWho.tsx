import { Monitor, Calculator, Briefcase, Code2 } from 'lucide-react';

const audiences = [
  { icon: Monitor, title: 'Empresas de TI', text: 'Já atende empresas? Agregue gestão como serviço recorrente.' },
  { icon: Calculator, title: 'Contadores', text: 'Ofereça o ERP aos seus clientes e acompanhe tudo em tempo real.' },
  { icon: Briefcase, title: 'Consultores de Negócio', text: 'Entregue não só estratégia, mas a ferramenta para executar.' },
  { icon: Code2, title: 'Software Houses', text: 'Complemente seu portfólio sem desenvolver do zero.' },
];

const HelpERPForWho = () => (
  <section className="py-16 sm:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[hsl(220 6% 21%)] text-center mb-10 sm:mb-14">
        Para quem é o programa de revenda HelpERP?
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {audiences.map((a) => (
          <div
            key={a.title}
            className="flex flex-col items-center text-center bg-[hsl(210 17% 96%)] rounded-xl p-6 border border-gray-100 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="w-12 h-12 bg-[hsl(220 6% 21%)]/10 rounded-xl flex items-center justify-center mb-4">
              <a.icon className="w-6 h-6 text-[hsl(220 6% 21%)]" />
            </div>
            <h3 className="font-bold text-[hsl(220 6% 21%)] mb-2">{a.title}</h3>
            <p className="text-sm text-[hsl(220 6% 21%)]/70 leading-relaxed">{a.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HelpERPForWho;

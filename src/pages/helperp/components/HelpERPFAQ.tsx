import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    q: 'Qual a margem real que vou ter?',
    a: '150% de margem líquida. Você paga X e cobra 2.5X. Simples assim.',
  },
  {
    q: 'Preciso prospectar clientes novos?',
    a: 'Não necessariamente. A maioria dos revendedores começa oferecendo para a base que já atende.',
  },
  {
    q: 'O sistema aparece com minha marca?',
    a: '100% White Label. Seu logo, suas cores, seu domínio. O cliente nunca saberá que é revenda.',
  },
  {
    q: 'Tem taxa de adesão ou setup?',
    a: 'Zero. Você só paga quando tiver cliente ativo.',
  },
  {
    q: 'E se meu cliente precisar de suporte?',
    a: 'Oferecemos suporte de segundo nível. Você pode repassar ou atender direto.',
  },
  {
    q: 'Posso cancelar quando quiser?',
    a: 'Sim, sem multa e sem burocracia.',
  },
];

const HelpERPFAQ = () => (
  <section className="py-16 sm:py-24 bg-white">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[hsl(220 6% 21%)] text-center mb-10 sm:mb-14">
        Dúvidas Frequentes
      </h2>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="bg-[hsl(210 17% 96%)] rounded-xl border border-gray-100 px-5 sm:px-6"
          >
            <AccordionTrigger className="text-left text-sm sm:text-base font-semibold text-[hsl(220 6% 21%)] hover:no-underline py-4">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm sm:text-base text-[hsl(220 6% 21%)]/70 pb-4 leading-relaxed">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default HelpERPFAQ;

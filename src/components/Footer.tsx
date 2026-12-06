import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import logoEscura from '@/assets/logo-escura.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* CTA Section — Cloud Gray card-like */}
      <section id="contato" className="bg-background py-section sm:py-20">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div className="bg-card rounded-lg p-8 sm:p-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-display font-extrabold text-foreground mb-4 leading-tight"
            >
              Pronto para <span className="text-gradient-brand">transformar</span> seu negócio?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-subheading text-[hsl(var(--text-muted))] max-w-[560px] mx-auto mb-8"
            >
              Entre em contato e descubra como nossos aplicativos podem
              revolucionar sua forma de conquistar e fidelizar clientes.
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              href="https://wa.me/5562985139000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground font-semibold rounded-md px-[17px] py-[7px] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Falar com Especialista
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <a href="#" className="inline-block mb-5">
                <img src={logoEscura} alt="HelpDigital" className="h-12 w-auto" />
              </a>
              <p className="text-body text-muted-foreground max-w-sm">
                Transformando tecnologia em resultados para franqueados em todo o Brasil.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-body text-foreground mb-3">Links Rápidos</h4>
              <ul className="space-y-2">
                <li><a href="#aplicativos" className="text-body-xs text-muted-foreground hover:text-primary transition-colors">Aplicativos</a></li>
                <li><a href="#sobre" className="text-body-xs text-muted-foreground hover:text-primary transition-colors">Sobre Nós</a></li>
                <li><a href="#contato" className="text-body-xs text-muted-foreground hover:text-primary transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-body text-foreground mb-3">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-body-xs text-muted-foreground hover:text-primary transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="text-body-xs text-muted-foreground hover:text-primary transition-colors">Política de Privacidade</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-border">
            <p className="text-body-xs text-muted-foreground text-center">
              © {currentYear} HelpDigital. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

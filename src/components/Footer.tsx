import { motion } from 'framer-motion';
import { Hexagon, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* CTA Section */}
      <section id="contato" className="bg-dark text-dark-foreground py-20 relative overflow-hidden">
        {/* Background overlays */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-success/10 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Pronto para <span className="text-primary">transformar</span> seu negócio?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-dark-foreground/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          >
            Entre em contato conosco e descubra como nossos aplicativos podem 
            revolucionar sua forma de conquistar e fidelizar clientes
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            href="https://wa.me/5562985139000"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-gradient inline-flex items-center gap-2 text-lg"
          >
            <MessageCircle className="w-5 h-5" />
            Falar com Especialista
          </motion.a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-dark-foreground border-t border-dark-foreground/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Grid de conteúdo */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Coluna 1: Marca */}
            <div className="md:col-span-2">
              <a href="#" className="flex items-center gap-2 mb-4">
                <Hexagon className="w-8 h-8 text-primary" />
                <span className="font-logo text-2xl font-bold">
                  Help<span className="text-primary">Digital</span>
                </span>
              </a>
              <p className="text-dark-foreground/70 leading-relaxed max-w-sm">
                Transformando tecnologia em resultados para franqueados em todo o Brasil
              </p>
            </div>

            {/* Coluna 2: Links Rápidos */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Links Rápidos</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#aplicativos" className="text-dark-foreground/70 hover:text-primary transition-colors">
                    Aplicativos
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="text-dark-foreground/70 hover:text-primary transition-colors">
                    Sobre Nós
                  </a>
                </li>
                <li>
                  <a href="#contato" className="text-dark-foreground/70 hover:text-primary transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3: Legal */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Legal</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-dark-foreground/70 hover:text-primary transition-colors">
                    Termos de Uso
                  </a>
                </li>
                <li>
                  <a href="#" className="text-dark-foreground/70 hover:text-primary transition-colors">
                    Política de Privacidade
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-dark-foreground/10">
            <p className="text-dark-foreground/50 text-sm text-center">
              © {currentYear} HelpDigital. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

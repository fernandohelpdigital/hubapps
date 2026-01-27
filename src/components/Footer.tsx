import { motion } from 'framer-motion';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contato" className="bg-dark text-dark-foreground">
      {/* CTA Section */}
      <section id="sobre" className="section-container border-b border-dark-foreground/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para <span className="text-primary">transformar</span> seu negócio?
          </h2>
          <p className="text-dark-foreground/80 text-lg mb-8">
            Entre em contato com nossa equipe e descubra como as ferramentas HelpDigital 
            podem impulsionar seus resultados.
          </p>
          <a
            href="https://wa.me/5562985139000"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-gradient inline-flex items-center gap-2 text-lg"
          >
            Fale com um Especialista
          </a>
        </motion.div>
      </section>

      {/* Footer content */}
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-logo text-xl font-bold">
                Help<span className="text-primary">Digital</span>
              </span>
            </a>
            <p className="text-dark-foreground/70 text-sm leading-relaxed">
              Soluções digitais inteligentes para franqueados de assistência técnica em todo o Brasil.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#apps" className="text-dark-foreground/70 hover:text-primary transition-colors text-sm">
                  Aplicativos
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-dark-foreground/70 hover:text-primary transition-colors text-sm">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#contato" className="text-dark-foreground/70 hover:text-primary transition-colors text-sm">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-dark-foreground/70 text-sm">
                <Phone className="w-4 h-4 text-primary" />
                <span>(62) 98513-9000</span>
              </li>
              <li className="flex items-center gap-2 text-dark-foreground/70 text-sm">
                <Mail className="w-4 h-4 text-primary" />
                <span>contato@helpdigital.com.br</span>
              </li>
              <li className="flex items-start gap-2 text-dark-foreground/70 text-sm">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span>Goiânia, GO - Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-dark-foreground/10 text-center">
          <p className="text-dark-foreground/50 text-sm">
            © {currentYear} HelpDigital. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

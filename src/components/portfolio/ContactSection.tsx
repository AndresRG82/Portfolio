import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-32">
      <div className="container text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          ¿Hablamos de tu Próximo Proyecto?
        </h2>
        <p className="mx-auto mt-4 max-w-[700px] text-lg text-foreground/80 md:text-xl">
          Si buscas un ingeniero que combine la habilidad de <strong>crear soluciones full-stack de alto rendimiento</strong> con
          la disciplina de un <strong>especialista en calidad y automatización</strong>, estoy disponible para integrarme a tu equipo.
        </p>
        <p className="mt-4 text-foreground/80">
          Actualmente disponible para desarrollo Full-Stack, QA Automation, y colaboraciones internacionales remotas.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <a href="mailto:maykol.ramirez.g@gmail.com">
              <Mail />
              Contáctame Ahora
            </a>
          </Button>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="icon">
              <a href="https://www.linkedin.com/in/maykol-andres-ramirez-gonzalez-976b41192/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin />
              </a>
            </Button>
            <Button asChild variant="outline" size="icon">
              <a href="https://github.com/AndresRG82" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="py-20 sm:py-32">
      <div className="container text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Maykol Ramirez: Ingeniería de Software con Enfoque Dual en Calidad y Desarrollo Full-Stack
        </h1>
        <p className="mx-auto mt-6 max-w-[700px] text-lg text-foreground/80 md:text-xl">
          Desarrollador Full-Stack & Especialista en Quality Assurance con{' '}
          <span className="font-bold text-primary">+8 años de experiencia</span>. Mi experiencia dual me permite construir
          soluciones robustas y escalables, asegurando la calidad y automatización desde la concepción hasta el{' '}
          <em>deployment</em>.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="#projects">
              Ver Proyectos Destacados
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="/cv.pdf" download>
              Descargar CV
              <Download />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

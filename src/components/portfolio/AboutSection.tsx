import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, CheckCircle, Globe } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-secondary py-20 sm:py-32">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Más Allá del Código: Mi Trayectoria Profesional
            </h2>
            <p className="text-foreground/80 md:text-lg">
              Soy <strong>Maykol Andres Ramirez Gonzalez</strong>, Ingeniero de Ejecución en Informática dedicado a la
              construcción y aseguramiento de sistemas de alta criticidad.
            </p>
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-2 rounded-full">
                        <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">Desarrollo Full-Stack (Laravel/React)</h3>
                        <p className="text-foreground/80">Dominio en arquitectura MVC, desarrollo de APIs robustas y front-ends modernos con un enfoque en la experiencia de usuario (UX).</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-2 rounded-full">
                        <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">Quality Assurance & Automatización</h3>
                        <p className="text-foreground/80">Especialización en testing frameworks, BDD (Cucumber) y automatización de APIs (Rest Assured) y UI (Selenium), garantizando la entrega continua de productos de alta calidad.</p>
                    </div>
                </div>
            </div>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader className="flex-row items-center gap-4">
                <Briefcase className="h-8 w-8 text-accent" />
                <CardTitle className="font-headline text-2xl">Experiencia Multisectorial</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  He aplicado mi conocimiento en ambientes de alta exigencia, incluyendo{' '}
                  <strong>Banca, Seguros, Gobierno, Energía y Salud.</strong>
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex-row items-center gap-4">
                <Globe className="h-8 w-8 text-accent" />
                <CardTitle className="font-headline text-2xl">Perspectiva Global</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Experiencia internacional de 2 años en Nueva Zelanda, fomentando habilidades de trabajo remoto y
                  colaboración en equipos multiculturales.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

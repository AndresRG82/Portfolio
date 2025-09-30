import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';

const projects = [
  {
    title: 'Sistema de Certificados Digitales (Full-Stack)',
    description:
      'Plataforma web completa para la gestión y generación automática de certificados con validación QR, minimizando errores y garantizando autenticidad.',
    technologies: ['Laravel 11', 'React 18', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    achievements: [
      'Arquitectura SPA con Inertia.js para una experiencia de usuario fluida.',
      'Configuración de Deployment containerizado con Docker y pipelines CI/CD.',
      'Generación automática de PDF con validación instantánea vía código QR.',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'project-certificates'),
  },
  {
    title: 'Framework de Automatización de API Testing',
    description:
      'Framework robusto y escalable para el testing automatizado de servicios REST, garantizando la integridad de los datos y la lógica de negocio.',
    technologies: ['Rest Assured', 'TestNG', 'Maven', 'Java', 'Allure Reports'],
    achievements: [
      'Implementación de gestión inteligente de autenticación JWT (token renewal automático).',
      'Testing multi-ambiente (local, staging, producción) con configuración dinámica.',
      'Generación de Allure Reports con métricas ejecutivas de performance y trazabilidad completa.',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'project-api-testing'),
  },
  {
    title: 'Framework BDD para Testing Web (Selenium)',
    description:
      'Solución BDD (Behavior-Driven Development) para la automatización de pruebas funcionales web, facilitando la colaboración entre equipos técnicos y de negocio.',
    technologies: ['Selenium 4', 'Cucumber', 'TestNG', 'Page Object Model (POM)', 'Java'],
    achievements: [
      'Uso de escenarios Gherkin para pruebas en lenguaje natural, mejorando la comunicación.',
      'Arquitectura modular con Page Object Model avanzado para máxima mantenibilidad.',
      'Soporte para Cross-browser testing y captura automática de evidencia (screenshots).',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'project-bdd-testing'),
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full bg-secondary py-20 sm:py-32">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Portafolio de Soluciones Robustas y Automatizadas
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-foreground/80 md:text-lg">
            Tres proyectos que demuestran mi capacidad para el desarrollo Full-Stack y la ingeniería de calidad.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title} className="flex flex-col overflow-hidden">
              {project.image && (
                <Image
                  src={project.image.imageUrl}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full object-cover"
                  data-ai-hint={project.image.imageHint}
                />
              )}
              <CardHeader>
                <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <h4 className="font-semibold">Logros Clave:</h4>
                <ul className="space-y-2">
                  {project.achievements.map((achievement) => (
                    <li key={achievement} className="flex items-start gap-2">
                      <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm text-foreground/80">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

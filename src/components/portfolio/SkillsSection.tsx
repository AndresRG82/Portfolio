import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Server,
  Code,
  TestTube,
  Beaker,
  Database,
  GitBranch,
  Coffee,
  Leaf,
  Wind,
  Binary,
  Container,
} from 'lucide-react';
import { ReactLogo, LaravelLogo } from '@/components/icons';

const skillCategories = [
  {
    title: 'Backend & Frameworks',
    icon: <Server className="h-6 w-6" />,
    skills: [
      { name: 'PHP (Laravel 11)', icon: <LaravelLogo className="h-4 w-4" /> },
      { name: 'Arquitectura MVC', icon: <Code className="h-4 w-4" /> },
      { name: 'RESTful APIs', icon: <Code className="h-4 w-4" /> },
      { name: 'Principios SOLID', icon: <Code className="h-4 w-4" /> },
    ],
  },
  {
    title: 'Frontend & UI/UX',
    icon: <Code className="h-6 w-6" />,
    skills: [
      { name: 'React 18', icon: <ReactLogo className="h-4 w-4" /> },
      { name: 'JavaScript', icon: <Code className="h-4 w-4" /> },
      { name: 'Inertia.js', icon: <Code className="h-4 w-4" /> },
      { name: 'Tailwind CSS', icon: <Wind className="h-4 w-4" /> },
      { name: 'Diseño Responsivo', icon: <Code className="h-4 w-4" /> },
    ],
  },
  {
    title: 'Testing Automation (API)',
    icon: <TestTube className="h-6 w-6" />,
    skills: [
      { name: 'Rest Assured', icon: <TestTube className="h-4 w-4" /> },
      { name: 'Java', icon: <Coffee className="h-4 w-4" /> },
      { name: 'TestNG', icon: <TestTube className="h-4 w-4" /> },
      { name: 'Allure Reports', icon: <TestTube className="h-4 w-4" /> },
    ],
  },
  {
    title: 'Testing Automation (Web)',
    icon: <Beaker className="h-6 w-6" />,
    skills: [
      { name: 'Selenium 4', icon: <Beaker className="h-4 w-4" /> },
      { name: 'Cucumber (BDD)', icon: <Leaf className="h-4 w-4" /> },
      { name: 'Page Object Model (POM)', icon: <Binary className="h-4 w-4" /> },
      { name: 'Cross-Browser Testing', icon: <Beaker className="h-4 w-4" /> },
    ],
  },
  {
    title: 'DevOps & Bases de Datos',
    icon: <Database className="h-6 w-6" />,
    skills: [
      { name: 'Docker', icon: <Container className="h-4 w-4" /> },
      { name: 'CI/CD Pipelines', icon: <GitBranch className="h-4 w-4" /> },
      { name: 'PostgreSQL', icon: <Database className="h-4 w-4" /> },
      { name: 'Git/GitHub', icon: <GitBranch className="h-4 w-4" /> },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-32">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Stack Tecnológico y Especialización
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-foreground/80 md:text-lg">
            Un vistazo a las herramientas y tecnologías que utilizo para construir y asegurar aplicaciones de alta calidad.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <Card key={category.title} className="flex flex-col">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">{category.icon}</div>
                <CardTitle className="font-semibold text-xl">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill.name} variant="secondary" className="gap-1.5 pr-3">
                      {skill.icon}
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

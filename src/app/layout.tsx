import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Maykol Ramirez: Desarrollador Full-Stack & QA Automation | +8 Años de Experiencia',
  description:
    'Ingeniero de Ejecución en Informática con 8+ años de experiencia en Desarrollo Full-Stack (Laravel, React) y Testing Automatizado (Selenium, Rest Assured). Especialista en calidad y automatización.',
  applicationName: 'Portfolio Pulse',
  keywords: [
    'Desarrollador Full-Stack',
    'QA Automation',
    'Testing Automatizado',
    'Laravel',
    'React',
    'Ingeniero de Software',
    'Selenium',
    'Rest Assured',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

'use client';

import * as React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Loader2, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { analyzeSeoAction } from '@/app/actions';

const initialState = {
  seoImprovements: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analizando...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Analizar Contenido
        </>
      )}
    </Button>
  );
}

export function SeoAnalyzer() {
  const [state, formAction] = useFormState(analyzeSeoAction, initialState);
  const [content, setContent] = React.useState('');

  React.useEffect(() => {
    const savedContent = localStorage.getItem('portfolioContent');
    if (savedContent) {
      setContent(savedContent);
    }
  }, []);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    localStorage.setItem('portfolioContent', newContent);
  };

  return (
    <div className="mt-4 space-y-6">
      <p className="text-sm text-muted-foreground">
        Pega el contenido de tu portafolio para recibir sugerencias de SEO impulsadas por IA.
      </p>
      <form action={formAction} className="space-y-4">
        <Textarea
          name="portfolioContent"
          placeholder="Pega aquí descripciones de proyectos, habilidades, biografía, etc."
          rows={15}
          value={content}
          onChange={handleContentChange}
          required
        />
        <SubmitButton />
      </form>

      {state?.error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state?.seoImprovements && (
        <Alert>
          <AlertTitle className="font-headline text-lg">Sugerencias de SEO</AlertTitle>
          <AlertDescription>
            <div
              className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap"
              dangerouslySetInnerHTML={{ __html: state.seoImprovements }}
            />
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}

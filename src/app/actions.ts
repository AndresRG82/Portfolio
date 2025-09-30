'use server';

import { optimizePortfolioForSeo } from '@/ai/flows/optimize-portfolio-for-seo';
import { z } from 'zod';

const formSchema = z.object({
  portfolioContent: z.string().min(1, 'El contenido del portafolio no puede estar vacío.'),
});

export async function analyzeSeoAction(
  prevState: { seoImprovements: string; error: string },
  formData: FormData
) {
  try {
    const validatedFields = formSchema.safeParse({
      portfolioContent: formData.get('portfolioContent'),
    });

    if (!validatedFields.success) {
      return {
        seoImprovements: '',
        error: validatedFields.error.flatten().fieldErrors.portfolioContent?.[0] ?? 'Invalid input.',
      };
    }

    const result = await optimizePortfolioForSeo({
      portfolioContent: validatedFields.data.portfolioContent,
    });

    return {
      seoImprovements: result.seoImprovements,
      error: '',
    };
  } catch (error) {
    console.error(error);
    return {
      seoImprovements: '',
      error: 'Ocurrió un error al analizar el contenido. Por favor, inténtalo de nuevo.',
    };
  }
}

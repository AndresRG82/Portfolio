'use server';

/**
 * @fileOverview A portfolio content optimization AI agent.
 *
 * - optimizePortfolioForSeo - A function that handles the portfolio content optimization process.
 * - OptimizePortfolioForSeoInput - The input type for the optimizePortfolioForSeo function.
 * - OptimizePortfolioForSeoOutput - The return type for the optimizePortfolioForSeo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizePortfolioForSeoInputSchema = z.object({
  portfolioContent: z
    .string()
    .describe(
      'The portfolio content to optimize for SEO.  This can include project descriptions, skillsets, and personal statements.'
    ),
});
export type OptimizePortfolioForSeoInput = z.infer<
  typeof OptimizePortfolioForSeoInputSchema
>;

const OptimizePortfolioForSeoOutputSchema = z.object({
  seoImprovements: z
    .string()
    .describe(
      'A list of suggestions for SEO improvements, such as keyword density and content structure.'
    ),
});
export type OptimizePortfolioForSeoOutput = z.infer<
  typeof OptimizePortfolioForSeoOutputSchema
>;

export async function optimizePortfolioForSeo(
  input: OptimizePortfolioForSeoInput
): Promise<OptimizePortfolioForSeoOutput> {
  return optimizePortfolioForSeoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizePortfolioForSeoPrompt',
  input: {schema: OptimizePortfolioForSeoInputSchema},
  output: {schema: OptimizePortfolioForSeoOutputSchema},
  prompt: `You are an SEO expert, specializing in optimizing portfolios for visibility to recruiters and potential employers.

  You will analyze the portfolio content and provide a list of suggestions for SEO improvements.  Focus on keyword density, content structure, and other ranking factors.

  Portfolio Content: {{{portfolioContent}}}`,
});

const optimizePortfolioForSeoFlow = ai.defineFlow(
  {
    name: 'optimizePortfolioForSeoFlow',
    inputSchema: OptimizePortfolioForSeoInputSchema,
    outputSchema: OptimizePortfolioForSeoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

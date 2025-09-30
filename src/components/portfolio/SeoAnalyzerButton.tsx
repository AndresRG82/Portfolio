'use client';

import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { SeoAnalyzer } from '@/components/portfolio/SeoAnalyzer';

export default function SeoAnalyzerButton() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="icon"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
          aria-label="Open SEO Analyzer"
        >
          <Sparkles className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl">Portfolio SEO Analyzer</SheetTitle>
        </SheetHeader>
        <SeoAnalyzer />
      </SheetContent>
    </Sheet>
  );
}

import { BrainCircuit } from 'lucide-react';
import * as React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center gap-2" >
        <BrainCircuit className="h-6 w-6 text-primary" />
        <span className="font-headline text-xl font-semibold text-primary">InsightAI</span>
    </div>
  );
}

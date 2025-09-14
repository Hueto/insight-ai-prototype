import { CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import TiltCard from '../ui/tilt-card';

interface DealNoteCardProps {
  dealNote: string | null;
}

export default function DealNoteCard({ dealNote }: DealNoteCardProps) {
  return (
    <TiltCard>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="text-primary" />
          <span>AI Deal Note</span>
        </CardTitle>
        <CardDescription>A synthesized summary of the ingested startup data.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
          <p className="whitespace-pre-wrap font-body">{dealNote}</p>
        </div>
      </CardContent>
    </TiltCard>
  );
}

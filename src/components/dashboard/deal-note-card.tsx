import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FileText } from 'lucide-react';

interface DealNoteCardProps {
  dealNote: string | null;
}

export default function DealNoteCard({ dealNote }: DealNoteCardProps) {
  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10">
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
    </Card>
  );
}

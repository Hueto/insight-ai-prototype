'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Wand2 } from 'lucide-react';

interface DataIngestionFormProps {
  onAnalyze: (data: string) => void;
  isLoading: boolean;
}

export default function DataIngestionForm({ onAnalyze, isLoading }: DataIngestionFormProps) {
  const [data, setData] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.trim()) {
      onAnalyze(data);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>1. Ingest Data</CardTitle>
        <CardDescription>
          Paste raw data from pitch decks, transcripts, or emails to begin the analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="startup-data">Startup Data</Label>
            <Textarea
              id="startup-data"
              placeholder="Paste your unstructured startup data here..."
              value={data}
              onChange={(e) => setData(e.target.value)}
              rows={10}
              disabled={isLoading}
            />
          </div>
          <Button type="submit" disabled={isLoading || !data.trim()}>
            {isLoading ? 'Analyzing...' : <><Wand2 className="mr-2 h-4 w-4" /> Generate Analysis</>}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

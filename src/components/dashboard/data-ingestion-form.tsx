'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Wand2, Paperclip, X } from 'lucide-react';

export interface IngestionInput {
  text: string;
  files: { name: string; data: string; type: string }[];
}

interface DataIngestionFormProps {
  onAnalyze: (data: IngestionInput) => void;
  isLoading: boolean;
}

export default function DataIngestionForm({ onAnalyze, isLoading }: DataIngestionFormProps) {
  const [text, setText] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prevFiles) => [...prevFiles, ...Array.from(e.target.files!)]);
    }
  };
  
  const removeFile = (fileToRemove: File) => {
    setFiles(files.filter(file => file !== fileToRemove));
     if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() || files.length > 0) {
       const fileDataPromises = files.map(file => {
        return new Promise<{ name: string; data: string; type: string }>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (event) => {
            const base64Data = (event.target?.result as string).split(',')[1];
            resolve({ name: file.name, data: base64Data, type: file.type });
          };
          reader.onerror = (error) => reject(error);
          reader.readAsDataURL(file);
        });
      });

      try {
        const fileContents = await Promise.all(fileDataPromises);
        onAnalyze({ text, files: fileContents });
      } catch (error) {
        console.error("Error reading files:", error);
      }
    }
  };

  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader>
        <CardTitle>1. Ingest Data</CardTitle>
        <CardDescription>
          Paste raw data or upload files (e.g., pitch decks, transcripts, audio) to begin the analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="startup-data">Paste Data</Label>
            <Textarea
              id="startup-data"
              placeholder="Paste your unstructured startup data here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
              disabled={isLoading}
            />
          </div>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="file-upload">Upload Files</Label>
            <div className="flex items-center gap-2">
              <Input
                id="file-upload"
                type="file"
                multiple
                onChange={handleFileChange}
                disabled={isLoading}
                className="hidden"
                ref={fileInputRef}
              />
              <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isLoading}>
                <Paperclip className="mr-2 h-4 w-4" />
                Choose Files
              </Button>
            </div>
             {files.length > 0 && (
              <div className="mt-2 space-y-2">
                <p className="text-sm font-medium">Selected files:</p>
                <ul className="list-disc list-inside space-y-1">
                  {files.map((file, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-center justify-between">
                       <span>{file.name}</span>
                       <Button variant="ghost" size="icon" onClick={() => removeFile(file)} className="h-6 w-6">
                         <X className="h-4 w-4" />
                       </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <Button type="submit" disabled={isLoading || (!text.trim() && files.length === 0)}>
            {isLoading ? 'Analyzing...' : <><Wand2 className="mr-2 h-4 w-4" /> Generate Analysis</>}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

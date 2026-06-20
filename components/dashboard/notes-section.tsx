'use client';

import { useState, useEffect, useCallback } from 'react';
import { Notes } from '@/lib/types';
import { motion } from 'framer-motion';
import { FileText, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

export function NotesSection({ notes, onUpdate }: { notes: Notes; onUpdate: (n: Partial<Notes>) => void }) {
  const [local, setLocal] = useState(notes);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLocal(notes);
  }, [notes]);

  const handleChange = useCallback((key: keyof Notes, value: string) => {
    setLocal((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSave = useCallback(() => {
    onUpdate(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }, [local, onUpdate]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <FileText className="h-4 w-4 text-amber-500" />
            Notes
          </CardTitle>
          {saved && <span className="text-xs text-green-500">Saved!</span>}
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="interview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="interview">Interview Qs</TabsTrigger>
              <TabsTrigger value="concepts">Concepts</TabsTrigger>
              <TabsTrigger value="revision">Revision</TabsTrigger>
            </TabsList>
            <TabsContent value="interview" className="mt-2">
              <Textarea
                placeholder="Write interview questions here..."
                value={local.interviewQuestions}
                onChange={(e) => handleChange('interviewQuestions', e.target.value)}
                onBlur={handleSave}
                className="min-h-[120px] resize-y text-sm"
              />
            </TabsContent>
            <TabsContent value="concepts" className="mt-2">
              <Textarea
                placeholder="Write important concepts here..."
                value={local.importantConcepts}
                onChange={(e) => handleChange('importantConcepts', e.target.value)}
                onBlur={handleSave}
                className="min-h-[120px] resize-y text-sm"
              />
            </TabsContent>
            <TabsContent value="revision" className="mt-2">
              <Textarea
                placeholder="Write revision notes here..."
                value={local.revisionNotes}
                onChange={(e) => handleChange('revisionNotes', e.target.value)}
                onBlur={handleSave}
                className="min-h-[120px] resize-y text-sm"
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </motion.div>
  );
}

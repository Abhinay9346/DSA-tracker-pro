'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { exportData, importData, resetData } from '@/lib/storage';
import { motion } from 'framer-motion';
import { Download, Upload, RotateCcw, AlertTriangle, FileJson, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [importText, setImportText] = useState('');
  const [importOpen, setImportOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Data exported successfully');
  };

  const handleImport = () => {
    if (!importText.trim()) {
      toast.error('Please paste JSON data');
      return;
    }
    const success = importData(importText);
    if (success) {
      toast.success('Data imported successfully');
      setImportText('');
      setImportOpen(false);
      window.location.reload();
    } else {
      toast.error('Invalid JSON data');
    }
  };

  const handleReset = () => {
    resetData();
    toast.success('All progress reset');
    setResetOpen(false);
    window.location.reload();
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your data and preferences</p>
        </div>

        <div className="space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <Download className="h-4 w-4 text-blue-500" />
                  Export Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-muted-foreground">Download a JSON backup of all your progress, goals, habits, and notes.</p>
                <Button onClick={handleExport} className="gap-2">
                  <Download className="h-4 w-4" />
                  Export to JSON
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <Upload className="h-4 w-4 text-emerald-500" />
                  Import Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-muted-foreground">Restore your progress from a previously exported JSON file.</p>
                <Dialog open={importOpen} onOpenChange={setImportOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <Upload className="h-4 w-4" />
                      Import from JSON
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Import Data</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-3 pt-2">
                      <p className="text-sm text-muted-foreground">Paste your exported JSON data below. This will overwrite all current data.</p>
                      <Textarea
                        placeholder="Paste JSON here..."
                        value={importText}
                        onChange={(e) => setImportText(e.target.value)}
                        className="min-h-[200px] font-mono text-xs"
                      />
                      <Button onClick={handleImport} className="w-full gap-2">
                        <CheckCircle2 className="h-4 w-4" />
                        Import & Reload
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold text-destructive">
                  <RotateCcw className="h-4 w-4" />
                  Reset Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-muted-foreground">Clear all your data and start fresh. This action cannot be undone.</p>
                <Dialog open={resetOpen} onOpenChange={setResetOpen}>
                  <DialogTrigger asChild>
                    <Button variant="destructive" className="gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Reset All Data
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="text-destructive">Are you sure?</DialogTitle>
                    </DialogHeader>
                    <p className="text-sm text-muted-foreground">This will permanently delete all your progress, goals, habits, and notes. This cannot be undone.</p>
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" className="flex-1" onClick={() => setResetOpen(false)}>Cancel</Button>
                      <Button variant="destructive" className="flex-1 gap-2" onClick={handleReset}>
                        <RotateCcw className="h-4 w-4" />
                        Reset Everything
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { StickyNote, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useToast } from '@/hooks/use-toast';

export function NotesSection() {
  const [notes, setNotes] = useLocalStorage('notes', '');
  const [autoSaveStatus, setAutoSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const { toast } = useToast();

  // Debounced auto-save
  useEffect(() => {
    if (notes !== '') {
      setAutoSaveStatus('saving');
      const timeoutId = setTimeout(() => {
        setAutoSaveStatus('saved');
        setLastSaved(new Date());
      }, 500);

      return () => clearTimeout(timeoutId);
    }
  }, [notes]);

  const copyToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(notes);
      toast({
        title: "Notes copied to clipboard",
        description: "Your notes have been copied successfully.",
      });
    } catch (err) {
      toast({
        title: "Failed to copy notes",
        description: "Please try again or copy manually.",
        variant: "destructive",
      });
    }
  }, [notes, toast]);

  const formatLastSaved = (date: Date | null) => {
    if (!date) return '';
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes === 1) return '1 minute ago';
    if (diffMinutes < 60) return `${diffMinutes} minutes ago`;
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours === 1) return '1 hour ago';
    if (diffHours < 24) return `${diffHours} hours ago`;
    
    return date.toLocaleDateString();
  };

  const wordCount = notes.trim().split(/\s+/).filter(word => word.length > 0).length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <StickyNote className="h-5 w-5 text-primary-500 mr-2" />
          Notes
        </h2>
      </div>

      {/* Word Count Display */}
      <div className="text-center mb-8">
        <div className="text-6xl sm:text-7xl font-bold text-gray-900 dark:text-white mb-2 font-mono">
          {wordCount}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {wordCount === 1 ? 'word' : 'words'}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center justify-center space-x-4 mb-6">
        <Button
          onClick={copyToClipboard}
          data-testid="button-copy-notes"
          className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3"
          disabled={!notes.trim()}
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
        <Button 
          onClick={() => setNotes('')}
          variant="secondary"
          className="px-6 py-3"
          disabled={!notes.trim()}
        >
          Clear
        </Button>
      </div>

      {/* Notes Editor */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center justify-between">
            <span>Notes</span>
            <span 
              className={`text-xs flex items-center ${
                autoSaveStatus === 'saved' 
                  ? 'text-green-600 dark:text-green-400' 
                  : autoSaveStatus === 'saving'
                  ? 'text-yellow-600 dark:text-yellow-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
              data-testid="text-save-status"
            >
              {autoSaveStatus === 'saved' && <Check className="h-3 w-3 mr-1" />}
              {autoSaveStatus === 'saved' ? 'Saved' : autoSaveStatus === 'saving' ? 'Saving...' : 'Error'}
            </span>
          </label>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write your notes here... They'll be saved automatically as you type."
            rows={6}
            data-testid="textarea-notes"
            className="w-full resize-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <div className="text-center">
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {lastSaved ? `Last saved ${formatLastSaved(lastSaved)}` : 'Auto-saves as you type'}
          </span>
        </div>
      </div>
    </div>
  );
}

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
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <StickyNote className="h-5 w-5 text-primary-500 mr-2" />
          Notes
        </h2>
        <div className="flex items-center space-x-3">
          {/* Auto-save indicator */}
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
          <Button
            onClick={copyToClipboard}
            data-testid="button-copy-notes"
            variant="ghost"
            size="sm"
            className="text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400"
            disabled={!notes.trim()}
          >
            <Copy className="h-4 w-4 mr-1" />
            Copy
          </Button>
        </div>
      </div>

      {/* Notes Content */}
      <div className="mb-6">
        <div className="relative">
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write your notes here... They'll be saved automatically as you type."
            rows={12}
            data-testid="textarea-notes"
            className="w-full resize-none"
          />
        </div>
      </div>

      {/* Notes Footer */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span data-testid="text-word-count">
            {wordCount} {wordCount === 1 ? 'word' : 'words'}
          </span>
          <span data-testid="text-last-saved">
            {lastSaved ? `Last saved ${formatLastSaved(lastSaved)}` : ''}
          </span>
        </div>
      </div>
    </div>
  );
}

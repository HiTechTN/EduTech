'use client';

import * as React from 'react';
import { cn } from '@donbosco/utils';

interface ChatInputProps extends React.HTMLAttributes<HTMLDivElement> {
  onSend: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

const ChatInput = React.forwardRef<HTMLDivElement, ChatInputProps>(
  ({ className, onSend, placeholder = 'Écrire un message...', disabled, ...props }, ref) => {
    const [value, setValue] = React.useState('');
    const inputRef = React.useRef<HTMLTextAreaElement>(null);

    const handleSend = () => {
      const trimmed = value.trim();
      if (!trimmed) return;
      onSend(trimmed);
      setValue('');
      if (inputRef.current) {
        inputRef.current.style.height = 'auto';
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    };

    const handleInput = () => {
      if (inputRef.current) {
        inputRef.current.style.height = 'auto';
        inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + 'px';
      }
    };

    return (
      <div ref={ref} className={cn('flex items-end gap-2 border-t bg-background p-4', className)} {...props}>
        <textarea
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className="flex-1 resize-none rounded-xl border border-input bg-muted/50 px-4 py-2 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 disabled:opacity-50"
        />
        <button
          onClick={handleSend}
          disabled={disabled || !value.trim()}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    );
  },
);
ChatInput.displayName = 'ChatInput';

export { ChatInput };

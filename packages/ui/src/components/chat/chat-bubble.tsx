'use client';

import * as React from 'react';
import { cn } from '@donbosco/utils';

interface ChatBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  content: string;
  isOwn?: boolean;
  sender?: {
    name: string;
    avatar?: string;
  };
  timestamp?: string;
  avatar?: React.ReactNode;
}

const ChatBubble = React.forwardRef<HTMLDivElement, ChatBubbleProps>(
  ({ className, content, isOwn, sender, timestamp, avatar, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex gap-3', isOwn ? 'flex-row-reverse' : 'flex-row', className)}
      {...props}
    >
      {avatar && <div className="mt-1 shrink-0">{avatar}</div>}
      <div className={cn('flex max-w-[75%] flex-col', isOwn ? 'items-end' : 'items-start')}>
        {sender && (
          <span className="mb-1 text-xs text-muted-foreground">{sender.name}</span>
        )}
        <div
          className={cn(
            'rounded-2xl px-4 py-2 text-sm',
            isOwn
              ? 'bg-primary text-primary-foreground rounded-tr-sm'
              : 'bg-muted text-foreground rounded-tl-sm',
          )}
        >
          {content}
        </div>
        {timestamp && (
          <span className="mt-1 text-[10px] text-muted-foreground">{timestamp}</span>
        )}
      </div>
    </div>
  ),
);
ChatBubble.displayName = 'ChatBubble';

export { ChatBubble };

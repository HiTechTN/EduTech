'use client';

import * as React from 'react';
import { cn } from '@donbosco/utils';

interface PostCardProps extends React.HTMLAttributes<HTMLDivElement> {
  author: {
    name: string;
    avatar?: string;
    role: string;
  };
  content: string;
  timestamp: string;
  imageUrl?: string;
  likes?: number;
  comments?: number;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
}

const PostCard = React.forwardRef<HTMLDivElement, PostCardProps>(
  ({ className, author, content, timestamp, imageUrl, likes, comments, onLike, onComment, onShare, ...props }, ref) => (
    <div ref={ref} className={cn('rounded-xl border bg-card p-4 shadow-sm', className)} {...props}>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
          {author.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">{author.name}</p>
          <p className="text-xs text-muted-foreground">{timestamp} · {author.role}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed">{content}</p>
      {imageUrl && (
        <img src={imageUrl} alt="" className="mt-3 rounded-lg object-cover" />
      )}
      <div className="mt-4 flex items-center gap-4 border-t pt-3">
        <button onClick={onLike} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          {likes ?? 0}
        </button>
        <button onClick={onComment} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          {comments ?? 0}
        </button>
        <button onClick={onShare} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors ml-auto">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Partager
        </button>
      </div>
    </div>
  ),
);
PostCard.displayName = 'PostCard';

export { PostCard };

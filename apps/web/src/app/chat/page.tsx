'use client';

import { ChatBubble, ChatInput } from '@donbosco/ui';

export default function ChatPage() {
  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <div className="w-80 border-r bg-muted/30">
        <div className="border-b p-4">
          <h2 className="font-semibold">Messages</h2>
          <div className="mt-2">
            <input
              placeholder="Rechercher..."
              className="w-full rounded-lg border bg-background px-3 py-1.5 text-sm outline-none"
            />
          </div>
        </div>
        <div className="space-y-1 p-2">
          {conversations.map((conv, i) => (
            <button
              key={i}
              className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-accent ${i === 0 ? 'bg-accent' : ''}`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {conv.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{conv.name}</p>
                <p className="truncate text-xs text-muted-foreground">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                  {conv.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="border-b p-4">
          <h3 className="font-semibold">Ahmed Hamdi</h3>
          <p className="text-xs text-green-600">En ligne</p>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((msg, i) => (
            <ChatBubble
              key={i}
              content={msg.content}
              isOwn={msg.isOwn}
              sender={msg.sender ? { name: msg.sender } : undefined}
              timestamp={msg.time}
            />
          ))}
        </div>

        <ChatInput onSend={() => {}} />
      </div>
    </div>
  );
}

const conversations = [
  { initials: 'AH', name: 'Ahmed Hamdi', lastMessage: 'Bonjour, avez-vous vu le cours ?', unread: 2 },
  { initials: 'LB', name: 'Leila Ben Ali', lastMessage: 'Merci pour votre message', unread: 0 },
  { initials: 'KJ', name: 'Karim Jouini', lastMessage: 'Le devoir est prêt', unread: 1 },
];

const messages = [
  { content: 'Bonjour Monsieur', isOwn: true, sender: 'Moi', time: '10:30' },
  { content: 'Bonjour, comment allez-vous ?', isOwn: false, sender: 'Ahmed Hamdi', time: '10:31' },
  { content: 'Très bien merci ! Avez-vous vu le nouveau cours ?', isOwn: false, sender: 'Ahmed Hamdi', time: '10:32' },
  { content: 'Oui, je vais le consulter maintenant.', isOwn: true, sender: 'Moi', time: '10:33' },
];

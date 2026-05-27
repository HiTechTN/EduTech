'use client';

import { PostCard, Tabs, Card } from '@donbosco/ui';

export default function FeedPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Fil d&apos;Actualité</h1>
        <p className="text-muted-foreground">Restez connecté avec votre communauté</p>
      </div>

      <Card className="p-4">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            M
          </div>
          <div className="flex-1">
            <textarea
              placeholder="Partager quelque chose..."
              className="w-full resize-none rounded-lg border-0 bg-transparent p-2 text-sm outline-none placeholder:text-muted-foreground"
              rows={2}
            />
            <div className="flex items-center justify-between border-t pt-3">
              <div className="flex gap-2">
                <button className="rounded-md px-3 py-1 text-xs text-muted-foreground hover:bg-accent">📷 Photo</button>
                <button className="rounded-md px-3 py-1 text-xs text-muted-foreground hover:bg-accent">📎 Fichier</button>
              </div>
              <button className="rounded-lg bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90">
                Publier
              </button>
            </div>
          </div>
        </div>
      </Card>

      <Tabs
        tabs={[
          { id: 'all', label: 'Tout' },
          { id: 'class', label: 'Ma classe' },
          { id: 'school', label: 'École' },
        ]}
        activeTab="all"
        onTabChange={() => {}}
      />

      <div className="space-y-4">
        {posts.map((post, i) => (
          <PostCard key={i} {...post} />
        ))}
      </div>
    </div>
  );
}

const posts = [
  {
    author: { name: 'Ahmed Hamdi', role: 'Professeur' },
    content: 'Nouveau cours de mathématiques disponible ! Chapitre sur les équations différentielles. 📚',
    timestamp: 'Il y a 2h',
    likes: 12,
    comments: 3,
  },
  {
    author: { name: 'Leila Ben Ali', role: 'Professeur' },
    content: 'Félicitations à toute la classe pour les excellents résultats au contrôle de physique ! 🎉',
    timestamp: 'Il y a 5h',
    likes: 24,
    comments: 8,
  },
];

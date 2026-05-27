'use client';

import { Card, CardHeader, CardBody } from '@donbosco/ui';

export default function ProfilePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardBody>
          <div className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-3xl font-bold text-primary">
              M
            </div>
            <h2 className="mt-4 text-xl font-bold">Mohamed Test</h2>
            <p className="text-sm text-muted-foreground">Élève · 3ème A</p>
            <div className="mt-4 flex gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">1,250</p>
                <p className="text-xs text-muted-foreground">XP</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">7</p>
                <p className="text-xs text-muted-foreground">Niveau</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">5</p>
                <p className="text-xs text-muted-foreground">Jours</p>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Badges</h2>
        </CardHeader>
        <CardBody>
          <div className="flex gap-3">
            {['🏆', '⭐', '🎯', '💪', '📚'].map((badge, i) => (
              <div key={i} className="flex h-14 w-14 items-center justify-center rounded-xl border bg-muted/50 text-xl">
                {badge}
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Informations</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-3">
            <div className="flex justify-between border-b pb-2">
              <span className="text-sm text-muted-foreground">Email</span>
              <span className="text-sm font-medium">eleve1@donbosco.local</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-sm text-muted-foreground">Rôle</span>
              <span className="text-sm font-medium">Élève</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-sm text-muted-foreground">Classe</span>
              <span className="text-sm font-medium">3ème A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Membre depuis</span>
              <span className="text-sm font-medium">Septembre 2025</span>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardBody } from '@donbosco/ui';

export default function DashboardPage() {
  const router = useRouter();

  const stats = [
    { label: 'Cours', value: '12', change: '+3 cette semaine' },
    { label: 'Devoirs', value: '5', change: '2 à rendre' },
    { label: 'Messages', value: '23', change: '8 non lus' },
    { label: 'Moyenne', value: '15.2', change: '+0.5' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tableau de Bord</h1>
        <p className="text-muted-foreground">Bienvenue sur Don Bosco Connect</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} hover>
            <CardBody>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-3xl font-bold">{stat.value}</p>
              <p className="mt-1 text-xs text-green-600 dark:text-green-400">{stat.change}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="font-semibold">Activité Récente</h2>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {activities.map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {activity.initials}
                  </div>
                  <div>
                    <p className="text-sm">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold">Prochains Événements</h2>
          </CardHeader>
          <CardBody>
            <div className="space-y-3">
              {events.map((event, i) => (
                <div key={i} className="flex items-center gap-4 rounded-lg border p-3">
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-bold">{event.day}</span>
                    <span className="text-xs text-muted-foreground">{event.month}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

const activities = [
  { initials: 'AH', text: 'Ahmed Hamdi a publié un nouveau cours', time: 'Il y a 2h' },
  { initials: 'LB', text: 'Leila Ben Ali a ajouté un devoir', time: 'Il y a 4h' },
  { initials: 'KJ', text: 'Karim Jouini a commenté un post', time: 'Il y a 6h' },
];

const events = [
  { day: '15', month: 'Mai', title: 'Contrôle de Mathématiques', type: 'Examen' },
  { day: '18', month: 'Mai', title: 'Sortie pédagogique', type: 'Événement' },
  { day: '22', month: 'Mai', title: 'Réunion parents-profs', type: 'Réunion' },
];

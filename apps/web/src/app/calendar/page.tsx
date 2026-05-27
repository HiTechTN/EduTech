'use client';

import { Card, CardHeader, CardBody } from '@donbosco/ui';

export default function CalendarPage() {
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
  const todayEvents = [
    { time: '08:00', title: 'Mathématiques', location: 'Salle 101', teacher: 'A. Hamdi' },
    { time: '10:00', title: 'Physique', location: 'Salle 203', teacher: 'L. Ben Ali' },
    { time: '14:00', title: 'Informatique', location: 'Labo 1', teacher: 'M. Ghariani' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Calendrier</h1>
        <p className="text-muted-foreground">Mai 2026</p>
      </div>

      <div className="grid grid-cols-6 gap-2">
        {days.map((day) => (
          <div key={day} className="rounded-lg bg-muted/50 p-2 text-center text-xs font-medium text-muted-foreground">
            {day}
          </div>
        ))}
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className={`rounded-lg border p-2 text-sm transition-colors hover:bg-accent cursor-pointer ${
              i === 14 ? 'border-primary bg-primary/5' : ''
            }`}
          >
            {i + 1}
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Emploi du temps - Aujourd&apos;hui</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-3">
            {todayEvents.map((event, i) => (
              <div key={i} className="flex items-center gap-4 rounded-lg border p-3">
                <div className="flex flex-col items-center">
                  <span className="text-lg font-bold text-primary">{event.time.split(':')[0]}</span>
                  <span className="text-xs text-muted-foreground">{event.time.split(':')[1]}</span>
                </div>
                <div className="h-12 w-0.5 bg-primary/30" />
                <div>
                  <p className="font-medium">{event.title}</p>
                  <p className="text-xs text-muted-foreground">{event.location} · {event.teacher}</p>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

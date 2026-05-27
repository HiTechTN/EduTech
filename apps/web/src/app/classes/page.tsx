'use client';

export default function ClassesPage() {
  const classes = [
    { id: 1, name: '3ème A', level: '3ème', students: 28, mainTeacher: 'Ahmed Hamdi', average: '14.5' },
    { id: 2, name: '4ème B', level: '4ème', students: 25, mainTeacher: 'Leila Ben Ali', average: '13.8' },
    { id: 3, name: 'Terminale Sciences', level: 'Terminale', students: 22, mainTeacher: 'Karim Jouini', average: '15.2' },
    { id: 4, name: '7ème A', level: '7ème', students: 30, mainTeacher: 'Fatma Mansour', average: '16.1' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Classes</h1>
          <p className="text-muted-foreground">Gérez vos classes et élèves</p>
        </div>
        <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          + Nouvelle classe
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => (
          <div key={cls.id} className="rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{cls.name}</h3>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                {cls.level}
              </span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>👥 {cls.students} élèves</p>
              <p>👨‍🏫 {cls.mainTeacher}</p>
              <p>📊 Moyenne: {cls.average}/20</p>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-accent transition-colors">
                Voir
              </button>
              <button className="flex-1 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-accent transition-colors">
                Notes
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

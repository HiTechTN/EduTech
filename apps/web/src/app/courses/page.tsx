'use client';

export default function CoursesPage() {
  const courses = [
    { id: 1, title: 'Mathématiques - Chapitre 5', subject: 'Mathématiques', teacher: 'Ahmed Hamdi', class: '3ème A', progress: 75 },
    { id: 2, title: 'Physique - Les lois de Newton', subject: 'Physique', teacher: 'Leila Ben Ali', class: '4ème B', progress: 50 },
    { id: 3, title: 'Français - Analyse de texte', subject: 'Français', teacher: 'Karim Jouini', class: 'Terminale', progress: 100 },
    { id: 4, title: 'Informatique - Introduction à Python', subject: 'Informatique', teacher: 'Mohamed Ghariani', class: '7ème A', progress: 30 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Cours</h1>
          <p className="text-muted-foreground">Accédez à tous vos cours</p>
        </div>
        <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          + Nouveau cours
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((course) => (
          <div key={course.id} className="rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">{course.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{course.subject} · {course.class}</p>
              </div>
              <span className="text-xs text-muted-foreground">{course.teacher}</span>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Progression</span>
                <span>{course.progress}%</span>
              </div>
              <div className="mt-1 h-2 w-full rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors">
                Voir le cours
              </button>
              <button className="rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-accent transition-colors">
                📎 Fichiers
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

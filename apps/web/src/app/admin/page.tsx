'use client';

import { Card, CardHeader, CardBody } from '@donbosco/ui';

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Administration</h1>
        <p className="text-muted-foreground">Gérez la plateforme</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Utilisateurs', value: '156', change: '+12' },
          { label: 'Écoles', value: '1', change: '-' },
          { label: 'Classes', value: '8', change: '+2' },
          { label: 'Cours', value: '34', change: '+5' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardBody>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-green-600">{stat.change}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Utilisateurs Récents</h2>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-2 font-medium">Nom</th>
                  <th className="pb-2 font-medium">Email</th>
                  <th className="pb-2 font-medium">Rôle</th>
                  <th className="pb-2 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Ahmed Hamdi', email: 'ahmed@donbosco.local', role: 'Professeur', status: 'Actif' },
                  { name: 'Leila Ben Ali', email: 'leila@donbosco.local', role: 'Professeur', status: 'Actif' },
                  { name: 'Mohamed Test', email: 'eleve1@donbosco.local', role: 'Élève', status: 'Actif' },
                ].map((user, i) => (
                  <tr key={i} className="border-b">
                    <td className="py-3">{user.name}</td>
                    <td className="py-3 text-muted-foreground">{user.email}</td>
                    <td className="py-3">{user.role}</td>
                    <td className="py-3">
                      <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-xs text-green-600">
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

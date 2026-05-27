'use client';

import { useState } from 'react';
import { Card, CardHeader, CardBody, Button, Input } from '@donbosco/ui';

export default function SettingsPage() {
  const [name, setName] = useState('Mohamed Test');
  const [email, setEmail] = useState('eleve1@donbosco.local');
  const [language, setLanguage] = useState('fr');

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Paramètres</h1>
        <p className="text-muted-foreground">Gérez vos préférences</p>
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Profil</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <Input label="Nom complet" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <div>
            <label className="mb-1.5 block text-sm font-medium">Langue</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
            >
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
          </div>
          <Button>Sauvegarder</Button>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Notifications</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          {[
            { label: 'Notifications push', desc: 'Recevoir les notifications sur votre appareil' },
            { label: 'Notifications email', desc: 'Recevoir les notifications par email' },
            { label: 'Rappels de devoirs', desc: 'Recevoir des rappels pour les devoirs à rendre' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <div className="h-6 w-11 rounded-full bg-muted after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full" />
              </label>
            </div>
          ))}
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Sécurité</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <Input label="Mot de passe actuel" type="password" />
          <Input label="Nouveau mot de passe" type="password" />
          <Input label="Confirmer le mot de passe" type="password" />
          <Button variant="outline">Changer le mot de passe</Button>
        </CardBody>
      </Card>
    </div>
  );
}

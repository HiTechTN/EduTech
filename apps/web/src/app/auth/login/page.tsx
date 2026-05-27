'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Input, Card, CardHeader, CardBody } from '@donbosco/ui';
import apiClient from '@donbosco/api-client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await apiClient.post<{ user: Record<string, unknown>; tokens: { accessToken: string; refreshToken: string } }>('/auth/login', { email, password });
      apiClient.setTokens(result.tokens);
      router.push('/dashboard');
    } catch {
      setError('Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center justify-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">
              DB
            </div>
          </div>
          <h1 className="mt-4 text-center text-2xl font-bold">Connexion</h1>
          <p className="text-center text-sm text-muted-foreground">
            Connectez-vous à votre compte Don Bosco Connect
          </p>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}
            <Input
              label="Email"
              type="email"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Mot de passe"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" loading={loading}>
              Se connecter
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Pas encore de compte ?{' '}
            <Link href="/auth/register" className="font-medium text-primary hover:underline">
              S&apos;inscrire
            </Link>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

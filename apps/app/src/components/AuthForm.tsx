'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth/client';
import { btn, input } from '@/lib/ui';

export default function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setBusy(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email'));
    const password = String(f.get('password'));
    try {
      const res =
        mode === 'sign-up'
          ? await authClient.signUp.email({ email, password, name: String(f.get('name')) })
          : await authClient.signIn.email({ email, password });
      if (res.error) {
        setError(res.error.message || 'Something went wrong');
        return;
      }
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Network error, please try again');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {mode === 'sign-up' && (
        <label className="block text-sm font-medium">Name
          <input name="name" required className={input} />
        </label>
      )}
      <label className="block text-sm font-medium">Email
        <input name="email" type="email" required className={input} />
      </label>
      <label className="block text-sm font-medium">Password
        <input name="password" type="password" required minLength={8} className={input} />
      </label>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button disabled={busy} className={`${btn} w-full py-3 disabled:opacity-60`}>
        {busy ? 'Please wait…' : mode === 'sign-up' ? 'Create account' : 'Sign in'}
      </button>
    </form>
  );
}

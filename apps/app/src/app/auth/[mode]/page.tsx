import { notFound } from 'next/navigation';
import AuthForm from '@/components/AuthForm';

export default async function AuthPage({ params }: { params: Promise<{ mode: string }> }) {
  const { mode } = await params;
  if (mode !== 'sign-in' && mode !== 'sign-up') notFound();
  const signIn = mode === 'sign-in';
  return (
    <main className="mx-auto max-w-sm px-5 py-16">
      <div className="mb-8 flex items-center gap-2">
        <img src="/icon.webp" alt="" className="h-10 w-10" />
        <span className="font-serif text-2xl font-bold">Travetic</span>
      </div>
      <h1 className="font-serif text-3xl font-bold">{signIn ? 'Welcome back' : 'Create your account'}</h1>
      <div className="mt-6"><AuthForm mode={mode} /></div>
      <p className="mt-6 text-sm text-navy/70">
        {signIn ? 'New here? ' : 'Already have an account? '}
        <a className="font-semibold text-teal underline" href={signIn ? '/auth/sign-up' : '/auth/sign-in'}>
          {signIn ? 'Create an account' : 'Sign in'}
        </a>
      </p>
    </main>
  );
}

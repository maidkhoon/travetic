'use client';
import { useFormStatus } from 'react-dom';
import { btn } from '@/lib/ui';

export default function SubmitButton({ children, pending }: { children: React.ReactNode; pending: string }) {
  const { pending: busy } = useFormStatus();
  return (
    <button disabled={busy} aria-busy={busy} className={`${btn} disabled:opacity-60`}>
      {busy ? pending : children}
    </button>
  );
}

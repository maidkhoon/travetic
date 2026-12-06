'use client';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth/client';
import { btnGhost } from '@/lib/ui';

export default function SignOut() {
  const router = useRouter();
  return (
    <button
      className={btnGhost}
      onClick={async () => {
        await authClient.signOut();
        router.push('/auth/sign-in');
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}

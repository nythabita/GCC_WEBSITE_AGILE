import type { Session } from '@supabase/supabase-js';

// Name and email Google shares with Supabase at sign-in. Only used to pre-fill forms; users can edit every value.
export type GoogleIdentity = { name: string; email: string };

const clean = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export function googleIdentity(session: Session | null | undefined): GoogleIdentity {
  const meta = session?.user.user_metadata ?? {};
  return {
    name: clean(meta.full_name, 160) || clean(meta.name, 160),
    email: clean(session?.user.email, 254),
  };
}

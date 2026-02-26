'use server';

import { redirect } from 'next/navigation';

export async function signInError(formData: FormData) {
  const email = formData.get('email') as string;
  console.log('[signInError] Signing in with:', email);
  // This triggers "redirect count exceeded" -- the fetch follows 20+ hops
  redirect(`/api/login?email=${encodeURIComponent(email)}`);
}

export async function signInSlow(formData: FormData) {
  const email = formData.get('email') as string;
  console.log('[signInSlow] Signing in with:', email);
  // This doesn't error but wastes 3+ seconds on a pointless server-side fetch
  redirect(`/api/login-slow?email=${encodeURIComponent(email)}`);
}

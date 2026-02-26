import { redirect } from 'next/navigation';

export async function GET() {
  console.log('[/api/login-slow] Route handler hit -- redirecting to httpbin /delay/3');
  redirect('https://httpbin.org/delay/3');
}

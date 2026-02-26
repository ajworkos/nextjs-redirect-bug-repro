import { redirect } from 'next/navigation';

export async function GET() {
  console.log('[/api/login] Route handler hit -- redirecting to httpbin /redirect/20');
  redirect('https://httpbin.org/redirect/20');
}

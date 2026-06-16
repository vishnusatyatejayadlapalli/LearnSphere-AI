import { NextResponse } from 'next/server';
import { createSessionCookie } from '../../../../lib/auth';
import { getUserByEmail, validateUser } from '../../../../lib/user-store';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body as { email?: string; password?: string };

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  const user = getUserByEmail(email);

  if (!user || !validateUser(email, password)) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  const cookie = createSessionCookie({ email: user.email, name: user.name });
  const response = NextResponse.json({ message: 'Login successful.' });
  response.headers.set('Set-Cookie', cookie);
  return response;
}

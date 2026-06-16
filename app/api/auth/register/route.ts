import { NextResponse } from 'next/server';
import { createSessionCookie } from '../../../../lib/auth';
import { registerUser } from '../../../../lib/user-store';

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, password } = body as { name?: string; email?: string; password?: string };

  if (!name || !email || !password) {
    return NextResponse.json({ error: 'Name, email, and password are required.' }, { status: 400 });
  }

  const success = registerUser(email, name, password);

  if (!success) {
    return NextResponse.json({ error: 'An account already exists with this email.' }, { status: 409 });
  }

  const cookie = createSessionCookie({ email: email.toLowerCase(), name });
  const response = NextResponse.json({ message: 'Registration successful.' });
  response.headers.set('Set-Cookie', cookie);
  return response;
}

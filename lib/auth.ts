export const SESSION_COOKIE_NAME = 'learnsphere_session';

type UserSession = {
  email: string;
  name: string;
};

export function createSessionCookie(user: UserSession) {
  const payload = Buffer.from(JSON.stringify(user)).toString('base64');
  return `${SESSION_COOKIE_NAME}=${payload}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800;`;
}

export function clearSessionCookie() {
  return `${SESSION_COOKIE_NAME}=deleted; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0;`;
}

export function parseSessionCookie(cookieHeader: string | null): UserSession | null {
  if (!cookieHeader) {
    return null;
  }

  const cookie = cookieHeader
    .split(';')
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${SESSION_COOKIE_NAME}=`));

  if (!cookie) {
    return null;
  }

  const token = cookie.split('=')[1];

  try {
    const decoded = Buffer.from(token, 'base64').toString('utf8');
    return JSON.parse(decoded) as UserSession;
  } catch {
    return null;
  }
}

export function getSessionFromRequest(request: Request) {
  return parseSessionCookie(request.headers.get('cookie'));
}

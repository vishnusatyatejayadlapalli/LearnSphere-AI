import crypto from 'crypto';

type UserRecord = {
  email: string;
  name: string;
  passwordHash: string;
};

const userDatabase = new Map<string, UserRecord>();

export function hashPassword(password: string) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

export function registerUser(email: string, name: string, password: string) {
  const normalizedEmail = email.toLowerCase();

  if (userDatabase.has(normalizedEmail)) {
    return false;
  }

  userDatabase.set(normalizedEmail, {
    email: normalizedEmail,
    name,
    passwordHash: hashPassword(password),
  });

  return true;
}

export function validateUser(email: string, password: string) {
  const normalizedEmail = email.toLowerCase();
  const user = userDatabase.get(normalizedEmail);

  if (!user) {
    return false;
  }

  return user.passwordHash === hashPassword(password);
}

export function getUserByEmail(email: string) {
  return userDatabase.get(email.toLowerCase()) ?? null;
}

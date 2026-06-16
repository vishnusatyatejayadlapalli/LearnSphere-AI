import crypto from 'crypto';

export type UploadedDocument = {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
  content: string;
};

const documentStore = new Map<string, UploadedDocument[]>();

export function addDocumentForUser(userEmail: string, file: { name: string; size: number; content: string }) {
  const key = userEmail.toLowerCase();
  const existing = documentStore.get(key) ?? [];

  const document = {
    id: crypto.randomUUID(),
    name: file.name,
    size: file.size,
    uploadedAt: new Date().toISOString(),
    content: file.content,
  };

  const updated = [...existing, document];
  documentStore.set(key, updated);

  return updated;
}

export function getDocumentsForUser(userEmail: string) {
  return documentStore.get(userEmail.toLowerCase()) ?? [];
}

import crypto from 'crypto';

type UploadedDocument = {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
};

const documentStore = new Map<string, UploadedDocument[]>();

export function addDocumentForUser(userEmail: string, file: { name: string; size: number }) {
  const key = userEmail.toLowerCase();
  const existing = documentStore.get(key) ?? [];

  const document = {
    id: crypto.randomUUID(),
    name: file.name,
    size: file.size,
    uploadedAt: new Date().toISOString(),
  };

  const updated = [...existing, document];
  documentStore.set(key, updated);

  return updated;
}

export function getDocumentsForUser(userEmail: string) {
  return documentStore.get(userEmail.toLowerCase()) ?? [];
}

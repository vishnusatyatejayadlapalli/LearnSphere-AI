import { NextResponse } from 'next/server';
import { addDocumentForUser, getDocumentsForUser } from '../../../lib/document-store';
import { getSessionFromRequest } from '../../../lib/auth';

export async function GET(request: Request) {
  const session = getSessionFromRequest(request);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const documents = getDocumentsForUser(session.email);
  return NextResponse.json({ documents });
}

export async function POST(request: Request) {
  const session = getSessionFromRequest(request);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get('file');

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
  }

  const fileText = await file.text();
  const content = fileText || `Uploaded file ${file.name} could not be parsed as text.`;

  const documents = addDocumentForUser(session.email, {
    name: file.name,
    size: file.size,
    content,
  });

  return NextResponse.json({ message: 'File uploaded.', documents });
}

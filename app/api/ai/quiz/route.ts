import { NextResponse } from 'next/server';
import { generateQuizFromTopic } from '../../../../lib/openai';
import { getSessionFromRequest } from '../../../../lib/auth';
import { getDocumentsForUser } from '../../../../lib/document-store';

export async function POST(request: Request) {
  const session = getSessionFromRequest(request);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const topic = typeof body.topic === 'string' ? body.topic.trim() : '';

  if (!topic) {
    return NextResponse.json({ error: 'Topic is required.' }, { status: 400 });
  }

  const documents = getDocumentsForUser(session.email);
  const questions = await generateQuizFromTopic(topic, documents);

  return NextResponse.json({ questions });
}

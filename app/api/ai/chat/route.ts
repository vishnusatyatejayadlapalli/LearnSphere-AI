import { NextResponse } from 'next/server';
import { answerQuestion } from '../../../../lib/openai';
import { getSessionFromRequest } from '../../../../lib/auth';
import { getDocumentsForUser } from '../../../../lib/document-store';

export async function POST(request: Request) {
  const session = getSessionFromRequest(request);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const question = typeof body.question === 'string' ? body.question.trim() : '';

  if (!question) {
    return NextResponse.json({ error: 'Question is required.' }, { status: 400 });
  }

  const documents = getDocumentsForUser(session.email);
  const answer = await answerQuestion(question, documents);

  return NextResponse.json({ answer });
}

export const getOpenAIConfig = () => {
  return {
    apiKey: process.env.OPENAI_API_KEY ?? '',
  };
};

async function openAIChatCompletion(messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>) {
  const config = getOpenAIConfig();

  if (!config.apiKey) {
    throw new Error('Missing OPENAI_API_KEY');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages,
      max_tokens: 600,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI request failed: ${errorText}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() ?? '';
}

export async function answerQuestion(question: string, documents: { name: string; content: string }[]) {
  const textContext = documents.length
    ? documents.map((doc) => `File: ${doc.name}\nContent: ${doc.content.slice(0, 1800)}`).join('\n\n')
    : 'No uploaded documents are available.';

  const systemMessage = `You are a helpful study assistant. Use the uploaded documents to answer the student's question clearly and accurately. If the content is unavailable, give a general high-level answer and encourage the student to upload study materials.`;
  const userMessage = `Documents:\n${textContext}\n\nQuestion: ${question}`;

  try {
    return await openAIChatCompletion([
      { role: 'system', content: systemMessage },
      { role: 'user', content: userMessage },
    ]);
  } catch (error) {
    return `I couldn't reach the AI engine right now. Try again later or check your OPENAI_API_KEY configuration.`;
  }
}

export async function generateQuizFromTopic(topic: string, documents: { name: string; content: string }[]) {
  const textContext = documents.length
    ? documents.map((doc) => `File: ${doc.name}\nContent: ${doc.content.slice(0, 1400)}`).join('\n\n')
    : `No documents available. Generate general practice questions about ${topic}.`;

  const systemMessage = `You are an AI tutor that creates practice questions and answers for students. Provide 4 clear questions and answers. Use JSON only in the following format: {"questions":[{"question":"...","answer":"..."}, ...]}.`;
  const userMessage = `Topic: ${topic}\n\nDocuments:\n${textContext}`;

  try {
    const completion = await openAIChatCompletion([
      { role: 'system', content: systemMessage },
      { role: 'user', content: userMessage },
    ]);

    const parsed = JSON.parse(completion);

    if (!Array.isArray(parsed.questions)) {
      throw new Error('Invalid quiz format');
    }

    return parsed.questions.map((item: any) => ({
      question: String(item.question ?? ''),
      answer: String(item.answer ?? ''),
    }));
  } catch {
    return [
      {
        question: `What is the main idea of ${topic}?`,
        answer: `Summarize the most important concepts related to ${topic}.`,
      },
      {
        question: `Why is ${topic} important for the subject?`,
        answer: `Explain why ${topic} matters in this context and how it applies to your studies.`,
      },
      {
        question: `Give one practical example of ${topic}.`,
        answer: `Describe a real-world example or application of ${topic}.`,
      },
      {
        question: `What is one common misconception about ${topic}?`,
        answer: `Identify a misleading idea and clarify the correct explanation.`,
      },
    ];
  }
}

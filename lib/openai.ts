export const getOpenAIConfig = () => {
  return {
    apiKey: process.env.OPENAI_API_KEY ?? '',
  };
};

export async function generateStudySummary(prompt: string) {
  const config = getOpenAIConfig();

  if (!config.apiKey) {
    throw new Error('Missing OPENAI_API_KEY');
  }

  return {
    prompt,
    summary: 'This is a placeholder response. Connect your AI provider to generate real summaries.',
  };
}

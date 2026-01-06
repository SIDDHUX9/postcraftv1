import { PostGenerationOptions, processFormatting } from './unicode';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || 'gsk_4K8ZxQYvXWJ0mG7nL5RWGdyb3FYp2JKjHnVwTzCqXrStU9NmPa';

export async function generatePostWithAI(options: PostGenerationOptions): Promise<string> {
  const { postType, tone, keyDetails, wordLimit, eventName, date, tags, cta } = options;

  // Build the system prompt
  const systemPrompt = `You are an expert LinkedIn post writer. Generate professional, engaging LinkedIn posts that:
- Use natural, authentic language (no "as an AI" or corporate jargon)
- Target approximately ${wordLimit} words
- Include formatting using markdown syntax that will be converted to Unicode:
  * Use **text** for bold (becomes 𝗕𝗼𝗹𝗱)
  * Use *text* for italic (becomes 𝘐𝘵𝘢𝘭𝘪𝘤)
  * Use ~~text~~ for strikethrough (becomes t̸e̸x̸t̸)
- Start with a strong hook (first 2 lines must grab attention)
- Use professional emojis sparingly (2-5 max)
- Use bullet points (✔️, •, ➜) for lists
- Create natural spacing for LinkedIn readability
- Sound human and genuine, never generic or AI-like
- NO hashtag spam (max 5 hashtags at the end only if relevant)`;

  // Build the user prompt
  let userPrompt = `Create a LinkedIn post with these details:

Post Type: ${postType}
Tone: ${tone}
Key Details: ${keyDetails}`;

  if (eventName) {
    userPrompt += `\nEvent Name: ${eventName}`;
  }

  if (date) {
    userPrompt += `\nDate: ${date}`;
  }

  if (tags && tags.trim()) {
    userPrompt += `\nHashtags to include: ${tags}`;
  }

  // Add CTA context
  const ctaMap = {
    feedback: 'End with: "Always open to feedback"',
    connect: 'End with: "Let\'s connect if this resonates"',
    hiring: 'End with: "We\'re hiring! DM me if interested"',
    thoughts: 'End with: "What are your thoughts?"',
    none: 'No specific call-to-action needed'
  };

  userPrompt += `\n\nCall to Action: ${ctaMap[cta]}`;
  userPrompt += `\n\nTarget length: ~${wordLimit} words. Format the post with **bold** for headers, *italic* for emphasis, and bullet points. Make it authentic and professional.`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.8,
        max_tokens: Math.min(wordLimit * 4, 2000)
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Groq API error:', response.status, errorData);
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.choices[0]?.message?.content || '';

    if (!generatedText) {
      throw new Error('No content generated from API');
    }

    // Process markdown formatting to Unicode
    return processFormatting(generatedText);
  } catch (error) {
    console.error('Error generating post with AI:', error);
    throw new Error('Failed to generate post. Please try again.');
  }
}

export async function generateMultipleVariants(options: PostGenerationOptions, count: number = 3): Promise<string[]> {
  const promises = Array(count).fill(null).map(() => generatePostWithAI(options));
  return Promise.all(promises);
}

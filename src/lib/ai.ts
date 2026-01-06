import { PostGenerationOptions, processFormatting } from './unicode';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export async function generatePostWithAI(options: PostGenerationOptions): Promise<string> {
  const { postType, tone, keyDetails, wordLimit, eventName, date, tags, cta } = options;

  // Build comprehensive prompt for REAL AI analysis
  const systemPrompt = `You are an expert LinkedIn post writer who creates engaging, professional content.

REQUIREMENTS:
- Write in natural, authentic language (avoid corporate jargon and "as an AI" phrases)
- Target approximately ${wordLimit} words
- Use markdown formatting:
  * **text** for bold headers
  * *text* for italic emphasis
- Start with a compelling hook (first 1-2 lines grab attention)
- Include 2-5 professional emojis (not excessive)
- Use bullet points (✔️, •, ➜) for lists
- Create LinkedIn-optimized spacing (short paragraphs, breathing room)
- Sound genuinely human - conversational yet professional
- Maximum 5 hashtags at the end (only if relevant)

ANALYZE the user's details and craft a post that:
1. Captures the essence of their message
2. Adds professional polish without losing authenticity
3. Uses storytelling when appropriate
4. Creates engagement without being clickbait`;

  // Build detailed user prompt
  let userPrompt = `Write a LinkedIn post based on this information:

**Post Category:** ${postType} (${getPostTypeGuidance(postType)})
**Desired Tone:** ${tone} (${getToneGuidance(tone)})
**Core Message:** ${keyDetails}`;

  if (eventName) userPrompt += `\n**Event:** ${eventName}`;
  if (date) userPrompt += `\n**Date/Timeline:** ${date}`;
  if (tags) userPrompt += `\n**Suggested Hashtags:** ${tags}`;

  const ctaGuidance = {
    feedback: 'Close with an invitation for feedback (e.g., "Always open to feedback")',
    connect: 'Invite connection and discussion',
    hiring: 'Include hiring/recruiting CTA',
    thoughts: 'Ask for audience thoughts/opinions',
    none: 'Natural close without specific CTA'
  };

  userPrompt += `\n**Closing:** ${ctaGuidance[cta]}`;
  userPrompt += `\n\nCreate a ${wordLimit}-word LinkedIn post that analyzes this information and presents it in an engaging, professional way. Use **bold** for section headers and *italic* for emphasis.`;

  try {
    // Using Groq (Super fast, free tier)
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
        max_tokens: Math.min(wordLimit * 5, 2048),
        temperature: 0.7,
        top_p: 0.9,
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Groq API error:', response.status, errorText);
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.choices?.[0]?.message?.content || '';

    if (!generatedText) {
      throw new Error('No content generated from AI');
    }

    // Process markdown to Unicode formatting
    return processFormatting(generatedText);
  } catch (error) {
    console.error('Error generating post with AI:', error);
    throw new Error('Failed to generate post. Please check your internet connection and try again.');
  }
}

function getPostTypeGuidance(type: string): string {
  const guidance = {
    achievement: 'celebrate a win, milestone, or accomplishment',
    event: 'share insights and takeaways from an event or conference',
    project: 'announce a launch, release, or completed project',
    learning: 'share lessons learned or knowledge gained',
    hackathon: 'recap a hackathon or intense building session',
    journey: 'reflect on personal or professional growth'
  };
  return guidance[type as keyof typeof guidance] || 'share professional update';
}

function getToneGuidance(tone: string): string {
  const guidance = {
    professional: 'polished, confident, business-appropriate',
    calm: 'thoughtful, grounded, measured',
    storytelling: 'narrative-driven, engaging, with a story arc',
    builder: 'action-oriented, maker mindset, ship-focused'
  };
  return guidance[tone as keyof typeof guidance] || 'professional';
}

export async function generateMultipleVariants(options: PostGenerationOptions, count: number = 3): Promise<string[]> {
  // Generate variants with slight variations
  const promises = [];

  for (let i = 0; i < count; i++) {
    promises.push(generatePostWithAI(options));
    // Add small delay between requests to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  return Promise.all(promises);
}

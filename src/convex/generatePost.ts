import { action } from "./_generated/server";
import { v } from "convex/values";

export const generate = action({
  args: {
    postType: v.string(),
    tone: v.string(),
    keyDetails: v.string(),
    wordLimit: v.number(),
    eventName: v.optional(v.string()),
    date: v.optional(v.string()),
    tags: v.optional(v.string()),
    cta: v.string(),
  },
  handler: async (ctx, args) => {
    const { postType, tone, keyDetails, wordLimit, eventName, date, tags, cta } = args;

    // Build the prompt
    const systemPrompt = `You are an expert LinkedIn post writer. Generate professional, engaging LinkedIn posts that:
- Use natural, authentic language (no "as an AI" or corporate jargon)
- Target approximately ${wordLimit} words
- Include formatting using markdown syntax:
  * Use **text** for bold headers
  * Use *text* for italic emphasis
- Start with a strong hook (first 2 lines must grab attention)
- Use professional emojis sparingly (2-5 max)
- Use bullet points (✔️, •, ➜) for lists
- Create natural spacing for LinkedIn readability
- Sound human and genuine, never generic or AI-like
- NO hashtag spam (max 5 hashtags at the end only if relevant)`;

    let userPrompt = `Create a LinkedIn post with these details:

Post Type: ${postType}
Tone: ${tone}
Key Details: ${keyDetails}`;

    if (eventName) userPrompt += `\nEvent Name: ${eventName}`;
    if (date) userPrompt += `\nDate: ${date}`;
    if (tags) userPrompt += `\nHashtags to include: ${tags}`;

    const ctaMap = {
      feedback: 'End with: "Always open to feedback"',
      connect: 'End with: "Let\'s connect if this resonates"',
      hiring: 'End with: "We\'re hiring! DM me if interested"',
      thoughts: 'End with: "What are your thoughts?"',
      none: 'No specific call-to-action needed'
    };

    userPrompt += `\n\nCall to Action: ${ctaMap[cta as keyof typeof ctaMap] || ctaMap.none}`;
    userPrompt += `\n\nTarget length: ~${wordLimit} words. Format with **bold** for headers, *italic* for emphasis, and bullet points. Make it authentic and professional.`;

    const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

    try {
      // Try OpenRouter with free model
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY || ''}`,
          'HTTP-Referer': 'https://postcraft.app',
          'X-Title': 'PostCraft'
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.1-8b-instruct:free',
          messages: [
            { role: 'user', content: fullPrompt }
          ],
          max_tokens: Math.min(wordLimit * 4, 2000),
          temperature: 0.7,
        })
      });

      if (response.ok) {
        const data = await response.json();
        const generated = data.choices?.[0]?.message?.content;
        if (generated) return { success: true, content: generated };
      }

      throw new Error('OpenRouter failed');
    } catch (error) {
      console.error('AI generation error:', error);
      throw new Error('Failed to generate post. Please try again.');
    }
  },
});

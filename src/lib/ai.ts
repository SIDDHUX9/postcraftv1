import { PostGenerationOptions, processFormatting } from './unicode';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export interface PostWithInsights {
  content: string;
  insights: {
    bestPostingTimes: string[];
    imageRecommendation: string;
    engagementTips: string[];
    hashtagStrategy: string;
    estimatedReach: string;
  };
}

export async function generatePostWithAI(options: PostGenerationOptions): Promise<string> {
  const { postType, tone, keyDetails, wordLimit, eventName, date, tags, cta } = options;

  // Enhanced system prompt for BEST-IN-CLASS posts
  const systemPrompt = `You are a TOP-TIER LinkedIn growth expert and content strategist with 10+ years of experience.

YOUR MISSION: Create the HIGHEST QUALITY LinkedIn post that maximizes engagement and reach.

CONTENT REQUIREMENTS:
- Write in natural, authentic language (NO corporate jargon or "as an AI" phrases)
- Target approximately ${wordLimit} words
- Use markdown formatting:
  * **text** for bold headers (will become 𝗕𝗼𝗹𝗱 Unicode)
  * *text* for italic emphasis (will become 𝘐𝘵𝘢𝘭𝘪𝘤 Unicode)
- Start with a POWERFUL hook (first 1-2 lines MUST grab attention - use patterns like questions, bold statements, or intrigue)
- Include 2-4 professional emojis strategically placed (not excessive)
- Use bullet points (✔️, •, ➜) for scannable lists
- Create LinkedIn-optimized spacing (short paragraphs, 1-2 lines max, breathing room)
- Sound genuinely human - conversational yet professional
- Include 3-5 STRATEGIC hashtags at the end (research-backed, industry-relevant)

ENGAGEMENT OPTIMIZATION:
1. Use the "scroll-stopper" technique in the first line
2. Include a personal touch or story element when appropriate
3. Create curiosity gaps that make people want to read more
4. End with a strong call-to-action that encourages comments
5. Use line breaks strategically for easy mobile reading
6. Avoid LinkedIn algorithm penalties (no external links in first comment, no click-bait)

ANALYZE the user's content and craft a post that:
1. Captures the essence while adding professional polish
2. Tells a compelling micro-story if tone allows
3. Creates engagement without being clickbait
4. Follows proven LinkedIn best practices for reach`;

  // Enhanced user prompt
  let userPrompt = `Create the BEST possible LinkedIn post based on this information:

**Post Category:** ${postType} (${getPostTypeGuidance(postType)})
**Desired Tone:** ${tone} (${getToneGuidance(tone)})
**Core Message:** ${keyDetails}`;

  if (eventName) userPrompt += `\n**Event:** ${eventName}`;
  if (date) userPrompt += `\n**Date/Timeline:** ${date}`;
  if (tags) userPrompt += `\n**Include These Hashtags:** ${tags}`;

  const ctaGuidance = {
    feedback: 'End with a thought-provoking question inviting feedback',
    connect: 'Invite meaningful connection and discussion',
    hiring: 'Include compelling hiring/recruiting CTA',
    thoughts: 'Ask a specific question to generate comments',
    none: 'Natural, authentic close that feels complete'
  };

  userPrompt += `\n**Closing Style:** ${ctaGuidance[cta]}`;
  userPrompt += `\n\nCreate a ${wordLimit}-word LinkedIn post optimized for MAXIMUM ENGAGEMENT. Use **bold** for headers, *italic* for emphasis. Make it scroll-stopping, authentic, and algorithm-friendly.`;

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
        max_tokens: Math.min(wordLimit * 5, 2048),
        temperature: 0.8, // Slightly higher for more creative outputs
        top_p: 0.95,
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

    return processFormatting(generatedText);
  } catch (error) {
    console.error('Error generating post with AI:', error);
    throw new Error('Failed to generate post. Please check your internet connection and try again.');
  }
}

export async function generatePostWithInsights(options: PostGenerationOptions): Promise<PostWithInsights> {
  const content = await generatePostWithAI(options);
  const insights = generateInsights(options);

  return {
    content,
    insights
  };
}

function generateInsights(options: PostGenerationOptions) {
  const { postType, tone } = options;

  // Best posting times based on LinkedIn research
  const bestPostingTimes = getBestPostingTimes(postType);

  // Image recommendations
  const imageRecommendation = getImageRecommendation(postType);

  // Engagement tips
  const engagementTips = getEngagementTips(postType, tone);

  // Hashtag strategy
  const hashtagStrategy = getHashtagStrategy(postType);

  // Estimated reach
  const estimatedReach = getEstimatedReach(postType);

  return {
    bestPostingTimes,
    imageRecommendation,
    engagementTips,
    hashtagStrategy,
    estimatedReach
  };
}

function getBestPostingTimes(postType: string): string[] {
  const times: Record<string, string[]> = {
    achievement: [
      '🕐 Tuesday, 9-11 AM (Peak professional activity)',
      '🕒 Wednesday, 10 AM - 12 PM (Highest engagement)',
      '🕔 Thursday, 9-10 AM (Best for reach)'
    ],
    event: [
      '🕐 Monday, 8-10 AM (Week start momentum)',
      '🕓 Wednesday, 12-1 PM (Lunch break scrolling)',
      '🕔 Thursday, 9-11 AM (Event recap prime time)'
    ],
    project: [
      '🕒 Tuesday, 10 AM - 12 PM (Peak B2B hours)',
      '🕔 Wednesday, 9-11 AM (High decision-maker activity)',
      '🕕 Thursday, 8-10 AM (Launch announcement optimal)'
    ],
    learning: [
      '🕐 Monday, 7-9 AM (Week start learning mode)',
      '🕓 Wednesday, 12-2 PM (Midweek reflection time)',
      '🕕 Friday, 8-10 AM (Weekend prep, sharing mood)'
    ],
    hackathon: [
      '🕒 Monday, 9-11 AM (Fresh week energy)',
      '🕔 Wednesday, 10 AM - 12 PM (Peak developer hours)',
      '🕖 Friday, 3-5 PM (Weekend hype building)'
    ],
    journey: [
      '🕐 Monday, 7-9 AM (Inspirational start)',
      '🕔 Thursday, 9-11 AM (Reflective mid-week)',
      '🕖 Sunday, 7-9 PM (Weekend reflection time)'
    ]
  };

  return times[postType] || times['achievement'];
}

function getImageRecommendation(postType: string): string {
  const recommendations: Record<string, string> = {
    achievement: '🖼️ Professional photo of yourself + achievement (certificate, award, milestone graphic). Posts with faces get 38% more engagement.',
    event: '📸 Event photo or speaker moment. Behind-the-scenes shots get 2x more engagement than staged photos.',
    project: '💻 Product screenshot or demo. Before/after comparisons increase engagement by 65%.',
    learning: '📊 Infographic or visual summary. Educational visuals boost shares by 94%.',
    hackathon: '👥 Team photo or project demo. Authentic team moments get 3x more engagement.',
    journey: '🌟 Personal photo or progress graphic. Authentic self-imagery increases relatability by 80%.'
  };

  return recommendations[postType] || recommendations['achievement'];
}

function getEngagementTips(postType: string, tone: string): string[] {
  const baseTips = [
    '💬 Reply to ALL comments within the first hour (boosts algorithm)',
    '🔔 Tag 2-3 relevant people/companies (increases reach by 40%)',
    '⏰ Post during suggested times for 3x more impressions',
    '📱 Preview on mobile before posting (85% of LinkedIn is mobile)'
  ];

  const typeTips: Record<string, string> = {
    achievement: '🎯 Ask followers to share their wins in comments',
    event: '💡 Ask attendees to share their favorite moment',
    project: '🚀 Encourage followers to try it and share feedback',
    learning: '📚 Ask what others have learned recently',
    hackathon: '⚡ Invite others to share their building experiences',
    journey: '🌱 Ask followers about their growth journey'
  };

  return [...baseTips, typeTips[postType] || typeTips['achievement']];
}

function getHashtagStrategy(postType: string): string {
  const strategies: Record<string, string> = {
    achievement: '🏷️ Mix: 1 niche tag (10K-50K), 2 medium tags (50K-500K), 2 broad tags (500K+). Example: #TechLeadership #CareerGrowth #AI',
    event: '🏷️ Event-specific + industry tags. Use official event hashtag + 2-3 industry tags for discoverability.',
    project: '🏷️ Product category + problem-solving tags. Example: #ProductLaunch #TechInnovation #StartupLife',
    learning: '🏷️ Learning + skill-based tags. Example: #ProfessionalDevelopment #TechSkills #ContinuousLearning',
    hackathon: '🏷️ Event tag + tech stack tags. Example: #Hackathon #WebDevelopment #Innovation',
    journey: '🏷️ Inspirational + industry tags. Example: #CareerJourney #Leadership #Growth'
  };

  return strategies[postType] || strategies['achievement'];
}

function getEstimatedReach(postType: string): string {
  return '📈 Expected reach: 3-5x your follower count with optimal timing + image + engagement';
}

function getPostTypeGuidance(type: string): string {
  const guidance = {
    achievement: 'celebrate a significant win, milestone, or accomplishment with impact details',
    event: 'share key insights, takeaways, and actionable learnings from an event',
    project: 'announce a launch with the problem solved and value created',
    learning: 'share hard-won lessons with specific, actionable takeaways',
    hackathon: 'tell the building story with challenges overcome and results achieved',
    journey: 'reflect on growth with specific transformations and learnings'
  };
  return guidance[type as keyof typeof guidance] || 'share professional update';
}

function getToneGuidance(tone: string): string {
  const guidance = {
    professional: 'polished, confident, business-appropriate with authority',
    calm: 'thoughtful, grounded, measured with wisdom',
    storytelling: 'narrative-driven with compelling story arc and emotional resonance',
    builder: 'action-oriented, maker mindset, ship-focused with momentum'
  };
  return guidance[tone as keyof typeof guidance] || 'professional';
}

export async function generateMultipleVariantsWithInsights(options: PostGenerationOptions, count: number = 3): Promise<PostWithInsights[]> {
  const variants: PostWithInsights[] = [];

  for (let i = 0; i < count; i++) {
    const variant = await generatePostWithInsights(options);
    variants.push(variant);
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  return variants;
}

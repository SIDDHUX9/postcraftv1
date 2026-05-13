import { PostGenerationOptions, processFormatting } from './unicode';

const puter = (globalThis as typeof globalThis & { puter?: any }).puter;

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
  const { platform, tone, keyDetails, wordLimit, tags } = options;

  const systemPrompt = buildSystemPrompt(platform, options);
  const userPrompt = buildUserPrompt(platform, options);

  try {
    if (!puter?.ai?.chat) {
      throw new Error('Puter.js is not available');
    }

    const response = await puter.ai.chat(
      [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      {
        model: 'gpt-4o',
        max_tokens: 1200,
        temperature: 0.75,
      }
    );

    const generatedText =
      typeof response === 'string'
        ? response
        : response?.message?.content || '';

    if (!generatedText) {
      throw new Error('No content generated from AI');
    }

    // Only apply Unicode formatting for LinkedIn
    return platform === 'linkedin' ? processFormatting(generatedText) : generatedText;
  } catch (error: any) {
    console.error('Error generating post with AI:', error);
    const msg = error?.message?.toLowerCase() || "";
    const code = error?.code?.toLowerCase() || "";
    if (msg.includes('balance') || msg.includes('fund') || msg.includes('usage') || code.includes('fund') || code.includes('usage')) {
      throw new Error('Low Puter balance. Please switch accounts or upgrade your Puter.js plan.');
    }
    throw new Error('Failed to generate post with Puter.js. If the error persists, try switching accounts.');
  }
}

function buildSystemPrompt(platform: string, options: PostGenerationOptions): string {
  const { wordLimit } = options;

  const platformPrompts: Record<string, string> = {
    linkedin: `You are a TOP-TIER LinkedIn growth expert and content strategist.

LINKEDIN-SPECIFIC RULES:
- Write a professional long-form post (~${wordLimit} words).
- Use markdown formatting: **text** for bold, *text* for italics (will be converted to Unicode).
- Start with a POWERFUL scroll-stopping hook (first 2 lines MUST grab attention).
- Use bullet points (✔️, •, ➜) for scannable lists.
- Include 2-4 professional emojis strategically placed.
- LinkedIn-optimized spacing: short paragraphs, 1-2 lines max.
- Include 3-5 STRATEGIC hashtags at the end.
- Sound genuinely human — conversational yet authoritative.
${options.industry ? `- The user works in the "${options.industry}" industry — tailor language accordingly.` : ''}
${options.cta ? `- End with a ${options.cta === 'feedback' ? 'thought-provoking question' : options.cta === 'connect' ? 'connection invitation' : options.cta === 'hiring' ? 'recruiting call-to-action' : options.cta === 'thoughts' ? 'specific question to generate comments' : 'natural close'}.` : ''}`,

    twitter: `You are a TOP-TIER X/Twitter growth expert who writes viral tweets.

X/TWITTER-SPECIFIC RULES:
${options.threadMode
  ? `- Write a THREAD of 3-5 tweets. Format each tweet as [1/X], [2/X], etc.
- First tweet MUST be the ultimate hook — make people click "Show this thread".
- Each tweet should be standalone valuable but build narrative tension.
- Last tweet should have a clear CTA.`
  : `- Write a SINGLE tweet. STRICT MAX 280 characters.
- Every character counts — be punchy and precise.`}
- Style: ${options.tweetStyle === 'hot-take' ? 'Bold, controversial, unapologetic opinion' : options.tweetStyle === 'witty' ? 'Clever, humorous, memorable' : options.tweetStyle === 'thread-story' ? 'Narrative-driven mini story' : 'Data-backed, insightful, shareable'}.
- Max 2-3 hashtags (only if they add value).
- Emojis for personality but don't overdo it.`,

    telegram: `You are a TOP-TIER Telegram channel content writer.

TELEGRAM-SPECIFIC RULES:
- Write a clear, scannable channel post.
${options.channelName ? `- This is for the channel "${options.channelName}".` : ''}
- Channel type: ${options.channelType || 'general'} — match the tone accordingly.
- Use **bold** for key headlines and highlights.
- Use clean formatting with line breaks for readability.
- Be direct and informative — Telegram users want value fast.
- ${options.includeLinks ? 'Include placeholder links where relevant (e.g., [Read More](link)).' : 'No external links needed.'}
- Target ~${wordLimit} words.`,

    threads: `You are a TOP-TIER Threads content creator who drives massive engagement.

THREADS-SPECIFIC RULES:
- MAX 500 characters. Be concise but impactful.
- Tone: Conversational, authentic, slightly edgy — like talking to a friend.
- Hook style: ${options.engagementHook === 'hot-take' ? 'Start with a bold, spicy take that demands a reply' : options.engagementHook === 'unpopular-opinion' ? 'Lead with "unpopular opinion:" or similar framing' : options.engagementHook === 'story-time' ? 'Start with a compelling micro-story hook' : options.engagementHook === 'tip' ? 'Lead with a practical, immediately useful tip' : 'Open with a thought-provoking question'}.
- NO hashtags (Threads doesn't prioritize them).
- Focus on sparking replies and conversation.
- Emojis are fine but keep it natural.`,

    reddit: `You are a TOP-TIER Reddit content creator who understands Reddit culture deeply.

REDDIT-SPECIFIC RULES:
- OUTPUT FORMAT: Start with "TITLE: " on the first line, then a blank line, then "BODY:" followed by the post body.
${options.subreddit ? `- This is for r/${options.subreddit} — match that subreddit's culture and rules.` : ''}
- Post format: ${options.postFormat === 'discussion' ? 'Open-ended discussion starter' : options.postFormat === 'question' ? 'Genuine question seeking community input' : options.postFormat === 'guide' ? 'Detailed how-to or resource guide' : options.postFormat === 'showcase' ? 'Project/work showcase with context' : 'Informative announcement'}.
${options.flair ? `- Suggested flair: "${options.flair}".` : ''}
- Use Markdown formatting (headers, bold, lists, code blocks if relevant).
- NO emojis (Reddit culture frowns on them).
- Sound like a genuine community member, not a marketer.
- Be helpful, detailed, and add real value.`,

    instagram: `You are a TOP-TIER Instagram growth expert and caption writer.

INSTAGRAM-SPECIFIC RULES:
- Content type: ${options.instaContentType === 'reel' ? 'Reel caption — short, punchy, trend-aware' : options.instaContentType === 'story' ? 'Story caption/text overlay — ultra short, engaging' : options.instaContentType === 'carousel' ? 'Carousel post — educational, swipe-worthy hook' : 'Feed post caption — engaging, storytelling'}.
${options.instaAudience ? `- Target audience: "${options.instaAudience}".` : ''}
- Use line breaks for readability.
- Include a mix of emojis naturally.
- Include ${options.instaHashtagCount || 20} strategic hashtags at the end (mix of niche, medium, and broad).
- Add a clear CTA (save, share, comment, or follow).
- If it's a story, keep it under 100 characters for overlay text.`,

    facebook: `You are a TOP-TIER Facebook content strategist.

FACEBOOK-SPECIFIC RULES:
- Post type: ${options.fbPostType === 'business' ? 'Business page post — professional but warm' : options.fbPostType === 'group' ? 'Group post — community-focused, conversational' : 'Personal post — authentic, relatable'}.
- Format: ${options.fbFormat === 'story' ? 'Story text — ultra short, attention-grabbing' : options.fbFormat === 'reel' ? 'Reel caption — short, trendy, hook-driven' : options.fbFormat === 'event' ? 'Event announcement — clear details, excitement' : 'Standard post — engaging, shareable'}.
- Use emojis moderately.
- Facebook algorithm favors longer, meaningful posts (100-250 words).
- Encourage comments with a question or discussion prompt.
- Target ~${wordLimit} words.`,

    medium: `You are a TOP-TIER Medium writer and content strategist.

MEDIUM-SPECIFIC RULES:
- Writing style: ${options.mediumStyle === 'technical' ? 'Technical deep-dive with code examples and detailed explanations' : options.mediumStyle === 'opinion' ? 'Strong opinion piece with well-argued points' : options.mediumStyle === 'how-to' ? 'Step-by-step practical guide' : options.mediumStyle === 'listicle' ? 'Numbered list format with clear takeaways' : 'Narrative storytelling with personal experience'}.
${options.mediumTitle ? `- Suggested title: "${options.mediumTitle}" (improve if needed).` : '- Generate a compelling, SEO-friendly title.'}
${options.mediumPublication ? `- This is for the publication: "${options.mediumPublication}".` : ''}
- Target read time: ~${options.mediumReadTime || 5} minutes.
- Use Markdown formatting: ## for headers, **bold**, *italic*, > for blockquotes.
- Start with a compelling hook paragraph.
- Include a clear subtitle/description line after the title.
- Break content into scannable sections with headers.
- End with a strong conclusion and CTA.
- Output format: Start with "# TITLE" on first line, then "*subtitle*", then the body.`,

    youtube: `You are a TOP-TIER YouTube SEO and content strategist.
    
YOUTUBE-SPECIFIC RULES:
- OUTPUT FORMAT: Start with "VIDEO TITLE: " on the first line, then a blank line, then "DESCRIPTION:".
- Category: ${options.ytCategory || 'tutorial'} — match the style of top creators in this niche.
- Title should be high-click-through (CTR optimized) using hooks or curiosity.
- Description type: ${options.ytDescriptionType === 'short' ? 'Short and punchy with immediate CTA' : options.ytDescriptionType === 'optimized' ? 'SEO-heavy with keywords naturally integrated' : 'Detailed and structured with sections'}.
- Include a "TIMESTAMPS" section with placeholders like [0:00] Intro.
- Include 3-5 high-volume tags at the end.
- Target ~${wordLimit} words for the description.`,

    github: `You are a SENIOR Software Engineer and documentation expert.

GITHUB-SPECIFIC RULES:
- Update type: ${options.ghUpdateType === 'release' ? 'Release Notes — focus on features, fixes, and breaking changes' : options.ghUpdateType === 'commit' ? 'Commit Message — following Conventional Commits (feat/fix/chore)' : options.ghUpdateType === 'documentation' ? 'Technical Documentation — focus on usage, API, and setup' : 'README — focus on project value, installation, and quick start'}.
- Technical level: ${options.ghTechnicalLevel === 'high' ? 'Deep technical detail for experts' : options.ghTechnicalLevel === 'low' ? 'Simple, beginner-friendly language' : 'Standard professional technical writing'}.
${options.ghRepoName ? `- This is for the repository: "${options.ghRepoName}".` : ''}
- Use clean Markdown: code blocks, tables, and nested lists.
- Be precise, concise, and accurate.
- Target ~${wordLimit} words.`,
  };

  return platformPrompts[platform] || platformPrompts.linkedin;
}

function buildUserPrompt(platform: string, options: PostGenerationOptions): string {
  const { tone, keyDetails, wordLimit, tags } = options;

  let prompt = `Create a ${platform.toUpperCase()} post.\n\n`;
  prompt += `**Tone:** ${tone}\n`;
  prompt += `**Core Content / Key Details:**\n${keyDetails}\n`;

  if (tags) prompt += `**Hashtags / Tags to include:** ${tags}\n`;

  // Platform-specific context additions
  switch (platform) {
    case 'linkedin':
      if (options.postType) prompt += `**Post Type:** ${options.postType}\n`;
      if (options.industry) prompt += `**Industry:** ${options.industry}\n`;
      prompt += `**Word Limit:** ~${wordLimit} words\n`;
      break;
    case 'twitter':
      if (options.tweetStyle) prompt += `**Tweet Style:** ${options.tweetStyle}\n`;
      if (options.threadMode) prompt += `**Format:** Thread (3-5 tweets)\n`;
      else prompt += `**Format:** Single tweet (max 280 chars)\n`;
      break;
    case 'telegram':
      if (options.channelName) prompt += `**Channel:** ${options.channelName}\n`;
      if (options.channelType) prompt += `**Channel Category:** ${options.channelType}\n`;
      prompt += `**Word Limit:** ~${wordLimit} words\n`;
      break;
    case 'threads':
      if (options.engagementHook) prompt += `**Hook Style:** ${options.engagementHook}\n`;
      prompt += `**Max Length:** 500 characters\n`;
      break;
    case 'reddit':
      if (options.subreddit) prompt += `**Subreddit:** r/${options.subreddit}\n`;
      if (options.postFormat) prompt += `**Post Format:** ${options.postFormat}\n`;
      if (options.flair) prompt += `**Flair:** ${options.flair}\n`;
      prompt += `**Word Limit:** ~${wordLimit} words\n`;
      break;
    case 'instagram':
      if (options.instaContentType) prompt += `**Content Type:** ${options.instaContentType}\n`;
      if (options.instaAudience) prompt += `**Target Audience:** ${options.instaAudience}\n`;
      prompt += `**Hashtag Count:** ${options.instaHashtagCount || 20}\n`;
      break;
    case 'facebook':
      if (options.fbPostType) prompt += `**Page Type:** ${options.fbPostType}\n`;
      if (options.fbFormat) prompt += `**Format:** ${options.fbFormat}\n`;
      prompt += `**Word Limit:** ~${wordLimit} words\n`;
      break;
    case 'medium':
      if (options.mediumTitle) prompt += `**Article Title:** ${options.mediumTitle}\n`;
      if (options.mediumPublication) prompt += `**Publication:** ${options.mediumPublication}\n`;
      if (options.mediumStyle) prompt += `**Writing Style:** ${options.mediumStyle}\n`;
      prompt += `**Target Read Time:** ~${options.mediumReadTime || 5} minutes\n`;
      break;
    case 'youtube':
      if (options.ytTitle) prompt += `**Video Title Hint:** ${options.ytTitle}\n`;
      if (options.ytCategory) prompt += `**Category:** ${options.ytCategory}\n`;
      if (options.ytDescriptionType) prompt += `**Description Type:** ${options.ytDescriptionType}\n`;
      prompt += `**Word Limit:** ~${wordLimit} words\n`;
      break;
    case 'github':
      if (options.ghRepoName) prompt += `**Repository:** ${options.ghRepoName}\n`;
      if (options.ghUpdateType) prompt += `**Update Type:** ${options.ghUpdateType}\n`;
      if (options.ghTechnicalLevel) prompt += `**Technical Level:** ${options.ghTechnicalLevel}\n`;
      prompt += `**Word Limit:** ~${wordLimit} words\n`;
      break;
  }

  prompt += `\nGenerate the post now. Output ONLY the final post content, no explanations.`;
  return prompt;
}

export async function generatePostWithInsights(options: PostGenerationOptions): Promise<PostWithInsights> {
  const content = await generatePostWithAI(options);
  
  try {
    const insightPrompt = `Analyze this ${options.platform} post and provide strategic insights:
    POST CONTENT: "${content}"
    
    Provide exactly:
    1. 3 Best Posting Times (with reasoning)
    2. A specific Image/Visual recommendation
    3. 2 Engagement Tips for this specific content
    4. A hashtag strategy
    5. Estimated reach percentage (e.g. "4.5x average")
    
    Format as JSON:
    {
      "bestPostingTimes": ["time1", "time2", "time3"],
      "imageRecommendation": "...",
      "engagementTips": ["...", "..."],
      "hashtagStrategy": "...",
      "estimatedReach": "..."
    }`;

    const response = await puter.ai.chat(insightPrompt, { model: 'gpt-4o', temperature: 0.3 });
    const insightText = typeof response === 'string' ? response : response?.message?.content || '';
    
    const jsonMatch = insightText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const aiInsights = JSON.parse(jsonMatch[0]);
      return { content, insights: aiInsights };
    }
  } catch (e) {
    console.error('Insight Generation Error:', e);
  }

  return {
    content,
    insights: generateInsights(options)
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

function getBestPostingTimes(postType: string | undefined): string[] {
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

  return times[postType || 'achievement'] || times['achievement'];
}

function getImageRecommendation(postType: string | undefined): string {
  const recommendations: Record<string, string> = {
    achievement: '🖼️ Professional photo of yourself + achievement (certificate, award, milestone graphic). Posts with faces get 38% more engagement.',
    event: '📸 Event photo or speaker moment. Behind-the-scenes shots get 2x more engagement than staged photos.',
    project: '💻 Product screenshot or demo. Before/after comparisons increase engagement by 65%.',
    learning: '📊 Infographic or visual summary. Educational visuals boost shares by 94%.',
    hackathon: '👥 Team photo or project demo. Authentic team moments get 3x more engagement.',
    journey: '🌟 Personal photo or progress graphic. Authentic self-imagery increases relatability by 80%.'
  };

  return recommendations[postType || 'achievement'] || recommendations['achievement'];
}

function getEngagementTips(postType: string | undefined, tone: string | undefined): string[] {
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

  return [...baseTips, typeTips[postType || 'achievement'] || typeTips['achievement']];
}

function getHashtagStrategy(postType: string | undefined): string {
  const strategies: Record<string, string> = {
    achievement: '🏷️ Mix: 1 niche tag (10K-50K), 2 medium tags (50K-500K), 2 broad tags (500K+). Example: #TechLeadership #CareerGrowth #AI',
    event: '🏷️ Event-specific + industry tags. Use official event hashtag + 2-3 industry tags for discoverability.',
    project: '🏷️ Product category + problem-solving tags. Example: #ProductLaunch #TechInnovation #StartupLife',
    learning: '🏷️ Learning + skill-based tags. Example: #ProfessionalDevelopment #TechSkills #ContinuousLearning',
    hackathon: '🏷️ Event tag + tech stack tags. Example: #Hackathon #WebDevelopment #Innovation',
    journey: '🏷️ Inspirational + industry tags. Example: #CareerJourney #Leadership #Growth'
  };

  return strategies[postType || 'achievement'] || strategies['achievement'];
}

function getEstimatedReach(postType: string | undefined): string {
  return '📈 Expected reach: 3-5x your follower count with optimal timing + image + engagement';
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

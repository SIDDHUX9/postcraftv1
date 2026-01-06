import { PostGenerationOptions, processFormatting, toBold, toItalic } from './unicode';

// Template-based LinkedIn post generation
// Smart templates that create professional, varied posts without needing API keys

const hooks = {
  achievement: [
    "🚀 **Big milestone reached**",
    "🎯 **Something to celebrate**",
    "✨ **Proud to share this**",
    "🏆 **Achievement unlocked**"
  ],
  event: [
    "📅 **Just wrapped up an amazing event**",
    "🎤 **Key takeaways from today**",
    "💡 **Insights from the event**",
    "🎉 **What an incredible experience**"
  ],
  project: [
    "🛠️ **Just shipped something I'm proud of**",
    "⚡ **New project live**",
    "💻 **Built something worth sharing**",
    "🚀 **Excited to announce our latest**"
  ],
  learning: [
    "📚 **Key learnings from the past few weeks**",
    "🧠 **What I learned recently**",
    "💭 **Reflections on growth**",
    "🌱 **Lessons that stuck with me**"
  ],
  hackathon: [
    "⚡ **48 hours of building**",
    "🔥 **Hackathon recap**",
    "💻 **What we built this weekend**",
    "🏃 **From idea to prototype**"
  ],
  journey: [
    "🌟 **Reflecting on the journey**",
    "💪 **Progress update**",
    "🚀 **How far we've come**",
    "🙌 **Looking back and forward**"
  ]
};

const toneIntros = {
  professional: [
    "I'm excited to share that",
    "Pleased to announce",
    "Thrilled to report",
    "Happy to share"
  ],
  calm: [
    "Quietly proud to share",
    "Taking a moment to reflect",
    "Grateful to announce",
    "Appreciating this milestone"
  ],
  storytelling: [
    "Let me tell you about",
    "Here's what happened",
    "The story behind",
    "It started with"
  ],
  builder: [
    "We built something",
    "Shipping updates",
    "Here's what we made",
    "From concept to reality"
  ]
};

const bullets = ['✔️', '•', '➜', '→'];
const emojis = ['🎯', '✨', '🚀', '💡', '🌟', '⚡', '💪', '🙌', '🔥', '💻'];

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function generateSmartPost(options: PostGenerationOptions): string {
  const { postType, tone, keyDetails, wordLimit, eventName, date, tags, cta } = options;

  // Parse key details
  const details = keyDetails.split('\n').filter(d => d.trim()).map(d => d.trim());
  const mainPoint = details[0] || keyDetails;
  const subPoints = details.slice(1, 4);

  // Build post
  let post = '';

  // Hook
  post += `${getRandomItem(hooks[postType])}\n\n`;

  // Intro based on tone
  const intro = getRandomItem(toneIntros[tone]);
  post += `${intro} ${mainPoint.toLowerCase()}.\n\n`;

  // Event/Date info
  if (eventName || date) {
    if (eventName) post += `**Event:** ${eventName}\n`;
    if (date) post += `**When:** ${date}\n`;
    post += '\n';
  }

  // Key highlights
  if (subPoints.length > 0) {
    post += `**Key highlights:**\n`;
    subPoints.forEach(point => {
      post += `${getRandomItem(bullets)} ${capitalizeFirst(point)}\n`;
    });
    post += '\n';
  }

  // Closing based on tone
  const closings = {
    professional: ['Grateful for this opportunity', 'Excited for what\'s next', 'Proud of this progress'],
    calm: ['Grateful for the journey', 'Appreciating the process', 'Taking it one step at a time'],
    storytelling: ['And this is just the beginning', 'The journey continues', 'More to come'],
    builder: ['Excited to keep building', 'More features coming soon', 'Just getting started']
  };

  post += `${getRandomItem(closings[tone])} ${getRandomItem(emojis)}\n`;

  // CTA
  const ctaMap = {
    feedback: 'Always open to feedback 🤝',
    connect: 'Let\'s connect if this resonates 👋',
    hiring: 'We\'re hiring! DM me if interested 📩',
    thoughts: 'What are your thoughts? 💭',
    none: ''
  };

  if (cta !== 'none') {
    post += `${ctaMap[cta]}\n`;
  }

  // Tags
  if (tags && tags.trim()) {
    const tagList = tags.split(',').map(t => t.trim()).filter(t => t);
    if (tagList.length > 0) {
      post += `\n${tagList.slice(0, 5).map(tag => tag.startsWith('#') ? tag : `#${tag}`).join(' ')}`;
    }
  }

  // Apply Unicode formatting to markdown
  return processFormatting(post.trim());
}

function generateVariation(basePost: string, variation: number): string {
  // Create slight variations
  let post = basePost;

  if (variation === 1) {
    // Add emphasis to first key point
    post = post.replace(/✔️ /, '✔️ *');
    post = post.replace(/\n/, '*\n');
  } else if (variation === 2) {
    // Slightly different emoji
    const alternateEmojis = ['💫', '🌟', '✨', '⚡', '💪'];
    const lastEmoji = post.match(/[🎯✨🚀💡🌟⚡💪🙌🔥💻]/g)?.slice(-1)[0];
    if (lastEmoji) {
      const newEmoji = getRandomItem(alternateEmojis);
      post = post.replace(new RegExp(lastEmoji + '$', 'm'), newEmoji);
    }
  }

  return post;
}

export async function generatePostWithAI(options: PostGenerationOptions): Promise<string> {
  // Simulate a slight delay for UX (feels more like AI)
  await new Promise(resolve => setTimeout(resolve, 800));

  return generateSmartPost(options);
}

export async function generateMultipleVariants(options: PostGenerationOptions, count: number = 3): Promise<string[]> {
  const basePost = generateSmartPost(options);

  // Generate variations
  const variants = [
    basePost,
    generateVariation(basePost, 1),
    generateVariation(basePost, 2)
  ];

  // Simulate staggered generation for better UX
  await new Promise(resolve => setTimeout(resolve, 1200));

  return variants.slice(0, count);
}

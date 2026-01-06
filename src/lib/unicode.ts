// Unicode text formatting utilities for LinkedIn posts
// These convert normal text to Unicode bold characters that preserve formatting when copy-pasted

const unicodeBoldMap: Record<string, string> = {
  'a': '𝗮', 'b': '𝗯', 'c': '𝗰', 'd': '𝗱', 'e': '𝗲', 'f': '𝗳', 'g': '𝗴', 'h': '𝗵',
  'i': '𝗶', 'j': '𝗷', 'k': '𝗸', 'l': '𝗹', 'm': '𝗺', 'n': '𝗻', 'o': '𝗼', 'p': '𝗽',
  'q': '𝗾', 'r': '𝗿', 's': '𝘀', 't': '𝘁', 'u': '𝘂', 'v': '𝘃', 'w': '𝘄', 'x': '𝘅',
  'y': '𝘆', 'z': '𝘇',
  'A': '𝗔', 'B': '𝗕', 'C': '𝗖', 'D': '𝗗', 'E': '𝗘', 'F': '𝗙', 'G': '𝗚', 'H': '𝗛',
  'I': '𝗜', 'J': '𝗝', 'K': '𝗞', 'L': '𝗟', 'M': '𝗠', 'N': '𝗡', 'O': '𝗢', 'P': '𝗣',
  'Q': '𝗤', 'R': '𝗥', 'S': '𝗦', 'T': '𝗧', 'U': '𝗨', 'V': '𝗩', 'W': '𝗪', 'X': '𝗫',
  'Y': '𝗬', 'Z': '𝗭',
  '0': '𝟬', '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳',
  '8': '𝟴', '9': '𝟵'
};

export function toBold(text: string): string {
  return text.split('').map(char => unicodeBoldMap[char] || char).join('');
}

export interface PostGenerationOptions {
  postType: 'achievement' | 'event' | 'project' | 'learning' | 'hackathon' | 'journey';
  tone: 'professional' | 'calm' | 'storytelling' | 'builder';
  keyDetails: string;
  eventName?: string;
  date?: string;
  tags?: string;
  cta: 'feedback' | 'connect' | 'hiring' | 'thoughts' | 'none';
}

export interface GeneratedPost {
  content: string;
  variant: number;
}

const emojisByType = {
  achievement: ['🚀', '🎯', '✨', '🏆'],
  event: ['📅', '🎤', '🎉', '💡'],
  project: ['🛠️', '⚡', '🔧', '💻'],
  learning: ['📚', '🧠', '💭', '🌱'],
  hackathon: ['⚡', '🏃', '💻', '🔥'],
  journey: ['🌟', '🚀', '💪', '🙌']
};

const bulletPoints = ['✔️', '•', '➜', '→', '▸'];

function getRandomEmoji(type: PostGenerationOptions['postType']): string {
  const emojis = emojisByType[type];
  return emojis[Math.floor(Math.random() * emojis.length)];
}

function getRandomBullet(): string {
  return bulletPoints[Math.floor(Math.random() * bulletPoints.length)];
}

function generateHook(type: PostGenerationOptions['postType'], tone: string, details: string): string {
  const hooks = {
    achievement: [
      `${getRandomEmoji(type)} ${toBold('Just shipped something I\'m proud of')}`,
      `${toBold('Big milestone today')}`,
      `${getRandomEmoji(type)} ${toBold('Crossed a major goal off the list')}`
    ],
    event: [
      `${getRandomEmoji(type)} ${toBold('Excited to share what happened')}`,
      `${toBold('Just wrapped up an incredible experience')}`,
      `${getRandomEmoji(type)} ${toBold('Event recap')}`
    ],
    project: [
      `${getRandomEmoji(type)} ${toBold('Shipped a new project')}`,
      `${toBold('Built something worth sharing')}`,
      `${getRandomEmoji(type)} ${toBold('New project live')}`
    ],
    learning: [
      `${getRandomEmoji(type)} ${toBold('Key learnings from the past few weeks')}`,
      `${toBold('What I learned recently')}`,
      `${getRandomEmoji(type)} ${toBold('Growth update')}`
    ],
    hackathon: [
      `${getRandomEmoji(type)} ${toBold('Hackathon recap')}`,
      `${toBold('48 hours of building')}`,
      `${getRandomEmoji(type)} ${toBold('What we built this weekend')}`
    ],
    journey: [
      `${getRandomEmoji(type)} ${toBold('Reflecting on the journey')}`,
      `${toBold('Where we started vs where we are now')}`,
      `${getRandomEmoji(type)} ${toBold('Progress update')}`
    ]
  };

  return hooks[type][Math.floor(Math.random() * hooks[type].length)];
}

function generateCTA(cta: PostGenerationOptions['cta']): string {
  const ctas = {
    feedback: 'Always open to feedback 🤝',
    connect: 'Let\'s connect if this resonates 👋',
    hiring: 'We\'re hiring! DM me if interested 📩',
    thoughts: 'What are your thoughts? 💭',
    none: ''
  };
  return ctas[cta];
}

export function generateLinkedInPost(options: PostGenerationOptions): GeneratedPost[] {
  const { postType, tone, keyDetails, eventName, date, tags, cta } = options;

  const variants: GeneratedPost[] = [];

  // Generate 3 variants
  for (let i = 0; i < 3; i++) {
    const hook = generateHook(postType, tone, keyDetails);
    const bullet = getRandomBullet();

    // Parse key details into bullet points
    const detailLines = keyDetails.split('\n').filter(line => line.trim());
    const formattedDetails = detailLines.slice(0, 4).map(line => `${bullet} ${line.trim()}`).join('\n');

    // Build the post
    let post = `${hook}\n\n`;

    if (tone === 'storytelling') {
      post += `${keyDetails.split('\n')[0]}\n\n`;
    }

    if (eventName) {
      post += `${toBold('Event:')} ${eventName}\n`;
    }

    if (date) {
      post += `${toBold('When:')} ${date}\n`;
    }

    if (detailLines.length > 0) {
      post += `${toBold('Key highlights:')}\n${formattedDetails}\n\n`;
    }

    // Add closing
    if (tone === 'calm' || tone === 'professional') {
      post += 'Grateful for the experience 🙏\n';
    } else if (tone === 'builder') {
      post += 'Excited for what\'s next 🚀\n';
    }

    // Add CTA
    const ctaText = generateCTA(cta);
    if (ctaText) {
      post += `${ctaText}\n`;
    }

    // Add tags
    if (tags && tags.trim()) {
      const tagList = tags.split(',').map(t => t.trim()).filter(t => t);
      if (tagList.length > 0) {
        post += `\n${tagList.slice(0, 5).map(tag => tag.startsWith('#') ? tag : `#${tag}`).join(' ')}`;
      }
    }

    variants.push({
      content: post.trim(),
      variant: i + 1
    });
  }

  return variants;
}

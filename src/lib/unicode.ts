// Unicode text formatting utilities for LinkedIn posts
// These convert normal text to Unicode characters that preserve formatting when copy-pasted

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

const unicodeItalicMap: Record<string, string> = {
  'a': '𝘢', 'b': '𝘣', 'c': '𝘤', 'd': '𝘥', 'e': '𝘦', 'f': '𝘧', 'g': '𝘨', 'h': '𝘩',
  'i': '𝘪', 'j': '𝘫', 'k': '𝘬', 'l': '𝘭', 'm': '𝘮', 'n': '𝘯', 'o': '𝘰', 'p': '𝘱',
  'q': '𝘲', 'r': '𝘳', 's': '𝘴', 't': '𝘵', 'u': '𝘶', 'v': '𝘷', 'w': '𝘸', 'x': '𝘹',
  'y': '𝘺', 'z': '𝘻',
  'A': '𝘈', 'B': '𝘉', 'C': '𝘊', 'D': '𝘋', 'E': '𝘌', 'F': '𝘍', 'G': '𝘎', 'H': '𝘏',
  'I': '𝘐', 'J': '𝘑', 'K': '𝘒', 'L': '𝘓', 'M': '𝘔', 'N': '𝘕', 'O': '𝘖', 'P': '𝘗',
  'Q': '𝘘', 'R': '𝘙', 'S': '𝘚', 'T': '𝘛', 'U': '𝘜', 'V': '𝘝', 'W': '𝘞', 'X': '𝘟',
  'Y': '𝘠', 'Z': '𝘡'
};

export function toBold(text: string): string {
  return text.split('').map(char => unicodeBoldMap[char] || char).join('');
}

export function toItalic(text: string): string {
  return text.split('').map(char => unicodeItalicMap[char] || char).join('');
}

export function toStrikethrough(text: string): string {
  return text.split('').map(char => char + '\u0338').join('');
}

// Process markdown-like syntax to Unicode
export function processFormatting(text: string): string {
  // Bold: **text** or __text__
  text = text.replace(/\*\*(.+?)\*\*/g, (_, content) => toBold(content));
  text = text.replace(/__(.+?)__/g, (_, content) => toBold(content));

  // Italic: *text* or _text_
  text = text.replace(/\*(.+?)\*/g, (_, content) => toItalic(content));
  text = text.replace(/_(.+?)_/g, (_, content) => toItalic(content));

  // Strikethrough: ~~text~~
  text = text.replace(/~~(.+?)~~/g, (_, content) => toStrikethrough(content));

  return text;
}

export type PlatformType = 'linkedin' | 'twitter' | 'telegram' | 'threads' | 'reddit' | 'instagram' | 'facebook' | 'medium' | 'youtube' | 'github';

export interface PostGenerationOptions {
  platform: PlatformType;
  keyDetails: string;
  tone: string;
  wordLimit: number;
  tags?: string;

  // LinkedIn-specific
  postType?: 'achievement' | 'event' | 'project' | 'learning' | 'hackathon' | 'journey';
  cta?: 'feedback' | 'connect' | 'hiring' | 'thoughts' | 'none';
  industry?: string;

  // X / Twitter-specific
  threadMode?: boolean;
  tweetStyle?: 'hot-take' | 'informative' | 'witty' | 'thread-story';

  // Telegram-specific
  channelName?: string;
  channelType?: 'tech' | 'news' | 'educational' | 'community' | 'marketing';
  includeLinks?: boolean;

  // Threads-specific
  engagementHook?: 'question' | 'hot-take' | 'unpopular-opinion' | 'story-time' | 'tip';

  // Reddit-specific
  subreddit?: string;
  postFormat?: 'discussion' | 'announcement' | 'question' | 'guide' | 'showcase';
  flair?: string;

  // Instagram-specific
  instaContentType?: "post" | "reel" | "story" | "carousel";
  instaHashtagCount?: number;
  instaAudience?: string;

  // Facebook-specific
  fbPostType?: "personal" | "business" | "group";
  fbFormat?: "post" | "story" | "reel" | "event";

  // Medium-specific
  mediumTitle?: string;
  mediumPublication?: string;
  mediumReadTime?: number;
  mediumStyle?: 'technical' | 'opinion' | 'how-to' | 'storytelling' | 'listicle';

  // YouTube-specific
  ytTitle?: string;
  ytCategory?: 'tutorial' | 'vlog' | 'review' | 'news' | 'essay';
  ytDescriptionType?: 'short' | 'detailed' | 'optimized';

  // GitHub-specific
  ghRepoName?: string;
  ghUpdateType?: 'readme' | 'release' | 'commit' | 'documentation';
  ghTechnicalLevel?: 'high' | 'mid' | 'low';
  ghTechStack?: string;
}

export interface GeneratedPost {
  content: string;
  variant: number;
}

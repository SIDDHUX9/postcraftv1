# PostCraft - AI-Powered LinkedIn Post Generator

**Tagline:** LinkedIn posts. Perfectly formatted. Instantly.

A professional LinkedIn post generator that uses AI to create authentic, engaging posts with Unicode formatting that actually works on LinkedIn.

## Features

- **Real AI Generation**: Powered by OpenAI GPT-4o-mini for intelligent, context-aware content
- **Unicode Formatting**:
  - **Bold** (𝗕𝗼𝗹𝗱)
  - *Italic* (𝘐𝘵𝘢𝘭𝘪𝘤)
  - ~~Strikethrough~~ (s̸t̸r̸i̸k̸e̸)
- **Word Limit Control**: Adjust output length from 50-500 words
- **Multiple Variants**: Get 3 unique versions per generation
- **Professional Tones**: Professional, Calm, Storytelling, Builder
- **Post Types**: Achievement, Event, Project Launch, Learning, Hackathon, Personal Journey
- **Copy-Paste Ready**: All formatting preserved on LinkedIn

## Quick Start

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 2. Set Up OpenAI API Key

Create a `.env.local` file in the root directory and add your OpenAI API key:

```bash
VITE_OPENAI_API_KEY=sk-your-api-key-here
```

Get your API key from [OpenAI Platform](https://platform.openai.com/).

### 3. Start Development Server

```bash
npm run dev
# or
pnpm run dev
```

The app will be available at `http://localhost:5173/` (or another port if that's in use).

## How It Works

1. **Enter Details**: Fill in what you want to share
2. **Choose Settings**: Select post type, tone, and word limit
3. **Generate**: AI creates 3 professional variants
4. **Copy & Post**: Click copy and paste directly to LinkedIn

## Unicode Formatting Guide

The AI will automatically apply formatting using markdown syntax in its output, which gets converted to Unicode:

- `**text**` → 𝗕𝗼𝗹𝗱
- `*text*` → 𝘐𝘵𝘢𝘭𝘪𝘤
- `~~text~~` → s̸t̸r̸i̸k̸e̸t̸h̸r̸o̸u̸g̸h̸

These Unicode characters work perfectly on LinkedIn, Instagram, Twitter, and other platforms.

## Technology Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS v4
- **UI Components**: Radix UI + shadcn/ui
- **Animations**: Framer Motion
- **AI**: OpenAI GPT-4o-mini
- **Backend**: Convex (for future features)

## Project Structure

```
src/
├── components/
│   ├── PostGenerator.tsx    # Main post generation form
│   └── ui/                   # Reusable UI components
├── lib/
│   ├── ai.ts                 # AI generation logic
│   └── unicode.ts            # Unicode formatting utilities
└── pages/
    └── Landing.tsx           # Landing page
```

## Key Features Explained

### AI-Powered Generation

Uses OpenAI's GPT-4o-mini with custom prompts optimized for LinkedIn:
- Professional, authentic tone (never generic AI)
- Smart hooks that grab attention
- Proper spacing for LinkedIn feed
- Professional emoji usage (2-5 max)
- Natural, human-sounding language

### Unicode Formatting

Unlike Markdown or HTML, Unicode characters preserve formatting across platforms:
- No special rendering needed
- Works in any text field
- Copy-paste always works
- Looks professional on LinkedIn

### Word Limit Control

Slider control lets you adjust output length:
- Short posts (50-100 words) for quick updates
- Medium posts (100-250 words) for most content
- Long posts (250-500 words) for detailed stories

## API Usage & Costs

PostCraft uses OpenAI's API which charges per token:
- Model: `gpt-4o-mini`
- Cost: ~$0.15 per 1M input tokens, ~$0.60 per 1M output tokens
- Average post cost: < $0.01 per generation

Monitor usage at [OpenAI Usage Dashboard](https://platform.openai.com/usage)

## Troubleshooting

### "Failed to generate post" Error
- Verify API key is correct in `.env.local`
- Check you have credits in OpenAI account
- Restart dev server after adding key

### Formatting Not Working on LinkedIn
- Ensure you're copying from the PostCraft output box
- Don't modify the text before pasting
- Unicode formatting works on all platforms

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## Development

```bash
# Run development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint code
pnpm lint

# Format code
pnpm format
```

## Future Enhancements

- [ ] Save post history
- [ ] User accounts & authentication
- [ ] Export to multiple formats
- [ ] Schedule posts
- [ ] Analytics & engagement tracking
- [ ] Multi-language support
- [ ] Custom branding/voice
- [ ] LinkedIn direct posting integration

## License

MIT

## Credits

Built for builders, professionals, and creators who want to make every LinkedIn post count.

---

**PostCraft** - Make every post count. ✨

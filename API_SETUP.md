# PostCraft - API Setup Instructions

## Puter.js Setup

PostCraft uses Puter.js for AI post generation, so you do not need to manage a separate API key.

### 1. Install Dependencies

Run the app dependencies install command if you have not already:

```bash
pnpm install
```

### 2. Start the Development Server

Run the app normally:

```bash
pnpm dev
```

### 3. Sign In If Prompted

Puter.js may prompt users to authenticate depending on the selected model and account state. Follow the on-screen sign-in flow if it appears.

## Important Notes

- No `.env.local` API key is required for AI generation
- Puter.js handles the AI request directly from the frontend
- If generation fails, retry after confirming your internet connection and Puter account access

## Features

PostCraft generates LinkedIn posts with:

- **Unicode Formatting**: Bold (𝗕𝗼𝗹𝗱), Italic (𝘐𝘵𝘢𝘭𝘪𝘤), Strikethrough (s̸t̸r̸i̸k̸e̸)
- **AI-Powered Content**: Smart, context-aware post generation
- **Word Limit Control**: Adjust output length from 50-500 words
- **Multiple Variants**: Get 3 unique versions per generation
- **Professional Tone**: Authentic, human-sounding posts

## Troubleshooting

### "Failed to generate post" Error

1. Check that your API key is correct in `.env.local`
2. Ensure the environment variable name is `VITE_OPENAI_API_KEY`
3. Verify you have credits in your OpenAI account
4. Restart the development server after adding the key

### Format Not Preserved on LinkedIn

The app uses Unicode characters, not Markdown. These should work on LinkedIn:
- 𝗕𝗼𝗹𝗱 text
- 𝘐𝘵𝘢𝘭𝘪𝘤 text
- s̸t̸r̸i̸k̸e̸t̸h̸r̸o̸u̸g̸h̸

Copy and paste directly from PostCraft to LinkedIn.

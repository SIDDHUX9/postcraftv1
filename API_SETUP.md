# PostCraft - API Setup Instructions

## OpenAI API Key Setup

PostCraft uses OpenAI's GPT-4 API to generate professional LinkedIn posts. Follow these steps to set up your API key:

### 1. Get an OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to **API Keys** section
4. Click **Create new secret key**
5. Copy your API key (you won't be able to see it again!)

### 2. Add the API Key to Your Environment

Add the following line to your `.env.local` file:

```bash
VITE_OPENAI_API_KEY=sk-your-api-key-here
```

Replace `sk-your-api-key-here` with your actual OpenAI API key.

### 3. Restart the Development Server

After adding the API key, restart your development server:

```bash
npm run dev
```

## Important Notes

- **Never commit your API key** to version control
- The `.env.local` file is already in `.gitignore`
- Keep your API key secure and don't share it
- Monitor your OpenAI API usage on the [OpenAI dashboard](https://platform.openai.com/usage)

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

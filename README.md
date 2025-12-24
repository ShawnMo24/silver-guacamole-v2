# LPM V2 Cerebral Console - Vercel Ready

Life Preservation Model V2 - A comprehensive dispatch command center for The Moore Resource & Strategy Group (MRSG).

## Features

- **Dashboard** - Central command view with real-time incident tracking
- **Dispatch Board** - Dispatcher interface for managing incidents
- **Responder Interface** - Field responder mobile-optimized view
- **Citizen Portal** - Public interface for reporting and resources
- **Brain/Cerebral** - AI assistant grounded in the Life Preservation Model
- **Mind Center** - Analytics and cognitive support view

## Life Preservation Model Framework

The Brain AI uses the **5 R's of the Life Preservation Model**:

1. **RECOGNIZE** - Identify warning signs and situations
2. **RELATE** - Build connection and rapport
3. **REDIRECT** - Guide toward calmer, safer choices
4. **REFER** - Connect to appropriate support
5. **RETAIN** - Maintain the relationship and follow up

## Deployment to Vercel

### 1. Environment Variables

Set these in your Vercel project settings:

| Variable | Description | Required |
|----------|-------------|----------|
| `MAPBOX_MRSG` | MapBox public access token | Yes |
| `OPENAI_API_KEY_GOOGLE` | Google Gemini API key | Optional |
| `OPENAI_API_KEY_DEEPSEEK` | DeepSeek API key | Optional |
| `OPENAI_API_KEY` | OpenAI API key (fallback) | Optional |

### 2. Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to Vercel for automatic deployments.

## AI Provider Priority

The Brain uses AI providers in this order:
1. Google Gemini (gemini-2.5-flash-lite) - fastest
2. DeepSeek (deepseek-chat) - cost-effective
3. OpenAI (gpt-4o) - fallback

If no API keys are configured, the Brain uses built-in fallback responses grounded in the LPM framework.

## Local Development

```bash
npm install
npm run dev
```

## Safety Features

- "Not 911" safety banners on all pages
- Demo mode indicators
- Trauma-informed language throughout
- De-escalation focused responses

## License

Proprietary - The Moore Resource & Strategy Group

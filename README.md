# AI Translate CV

The initial version of [AI Translate CV](https://aitranslate.cv/), an AI translation website template with full SaaS functionality, is an AI starter suitable for beginners.

A professional AI-powered translation website with multiple language model support and tiered access system.

> 📖 **中文文档**: [README-zh.md](./README-zh.md) | **English Documentation**: README.md

## 🚀 Features

- **Multi-Model Translation**: Support for both free and premium AI models
- **Professional UI**: Clean, intuitive interface built with Next.js and Tailwind CSS
- **Language Support**: 50+ languages with smart language detection
- **Tiered Access**: Free, premium, and pay-per-use subscription models
- **Enhanced Results**: Confidence scores, alternative translations, and cultural notes
- **Real-time Translation**: Fast, responsive translation experience

## 🛠 Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **AI Integration**: OpenRouter.ai API
- **Authentication**: Supabase Auth (planned)
- **Database**: Supabase PostgreSQL (planned)
- **Deployment**: Vercel/Cloudflare Pages

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aitranslate.cv
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your API keys:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🏗 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── translate/     # Translation endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── layout/           # Layout components
│   └── translation/      # Translation-specific components
├── lib/                  # Utility libraries
│   ├── languages.ts      # Language definitions
│   └── openrouter.ts     # OpenRouter API integration
├── types/                # TypeScript type definitions
└── hooks/                # Custom React hooks
```

## 🤖 Supported Models

### Free Tier
- **Gemini 2.5 Flash** - Fast and efficient translation
- **Llama 3.2 3B** - Open-source reliable translation
- **Phi-3 Mini** - Compact and efficient model

### Premium Tier
- **GPT-4o** - State-of-the-art accuracy
- **Claude 3.5 Sonnet** - Advanced reasoning capabilities
- **Gemini 2.5 Pro** - Professional-grade translation
- **Llama 3.3 70B** - Large-scale high-quality translation

## 🌍 Supported Languages

50+ languages including:
- English, Spanish, French, German, Italian
- Portuguese, Russian, Japanese, Korean
- Chinese (Simplified & Traditional), Arabic, Hindi
- And many more...

## 🔮 Roadmap

### Phase 1: Foundation ✅
- [x] Next.js project setup
- [x] Tailwind CSS configuration
- [x] Basic UI components
- [x] OpenRouter.ai integration
- [x] Translation interface

### Phase 2: Core Features (In Progress)
- [ ] User authentication system
- [ ] Database integration
- [ ] Usage tracking
- [ ] Translation history

### Phase 3: Premium Features
- [ ] Subscription management
- [ ] Payment integration
- [ ] Advanced analytics
- [ ] API for third-party integration

### Phase 4: Enhancement
- [ ] Mobile app
- [ ] File translation
- [ ] Batch translation
- [ ] Advanced customization

## 🔑 API Keys Setup

### OpenRouter.ai
1. Visit [OpenRouter.ai](https://openrouter.ai/)
2. Create an account and get your API key
3. Add it to your `.env.local` file

### Supabase (Optional - for authentication)
1. Visit [Supabase](https://supabase.com/)
2. Create a new project
3. Get your project URL and anon key
4. Add them to your `.env.local` file

## 📝 License

This project is licensed under the ISC License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, please contact [your-email@domain.com] or create an issue in the repository.

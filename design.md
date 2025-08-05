# AI Translate CV - Design & Planning Document

## Project Overview

**Domain:** aitranslate.cv  
**Purpose:** AI-powered translation website with premium model access and tiered authentication  
**Target:** Users seeking high-quality, natural language translations with model flexibility

## Technology Stack

### Frontend
- **Framework:** Next.js 14+ with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui
- **State Management:** React Context + useState/useReducer
- **Form Handling:** React Hook Form with Zod validation

### Backend & Services
- **API Routes:** Next.js API routes
- **Authentication:** Supabase Auth
- **Database:** Supabase PostgreSQL
- **Translation API:** OpenRouter.ai
- **File Storage:** Supabase Storage (for future file uploads)

### Deployment
- **Primary:** Vercel (seamless Next.js integration)
- **Alternative:** Cloudflare Pages
- **Domain:** aitranslate.cv (already registered)

## Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Next.js API    │    │   External      │
│   (Next.js)     │◄──►│   Routes         │◄──►│   Services      │
│                 │    │                  │    │                 │
│ • Translation   │    │ • /api/translate │    │ • OpenRouter.ai │
│   Interface     │    │ • /api/models    │    │ • Supabase      │
│ • Model Select  │    │ • /api/usage     │    │                 │
│ • Auth UI       │    │ • /api/auth      │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## User Interface Design

### Layout Structure
```
┌─────────────────────────────────────────────────────────────┐
│ Header: Logo | Navigation | User Menu/Login                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ┌─────────────────┐  ┌───────────────────────────────────┐ │
│ │ Source Language │  │ Target Language                   │ │
│ │ [Dropdown]      │  │ [Dropdown]                        │ │
│ └─────────────────┘  └───────────────────────────────────┘ │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Model Selection                                         │ │
│ │ ○ Basic Models (Free)  ○ Premium Models (Auth Required)│ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Source Text Input                                       │ │
│ │ [Large textarea with character count]                   │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│                    [Translate Button]                       │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Translation Results                                     │ │
│ │ • Primary Translation                                   │ │
│ │ • Alternative Suggestions                               │ │
│ │ • Confidence Score                                      │ │
│ │ • Grammar Notes                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Key UI Components

1. **Language Selector**
   - Dropdown with flag icons
   - Search functionality
   - Popular languages at top

2. **Model Selection Panel**
   - Card-based layout
   - Clear tier indicators (Free/Premium)
   - Model descriptions and capabilities
   - Pricing information for premium models

3. **Translation Interface**
   - Split-pane design (source/target)
   - Real-time character counting
   - Copy/share functionality
   - Translation history

4. **Results Display**
   - Primary translation prominently displayed
   - Expandable sections for additional info
   - Confidence indicators
   - Alternative translations

## Feature Specifications

### Core Translation Features

1. **Text Translation**
   - Support for 100+ languages
   - Real-time translation
   - Batch translation capability
   - Character limit based on user tier

2. **Model Selection**
   - **Free Tier Models:**
     - google/gemini-2.5-flash
     - meta-llama/llama-3.2-3b-instruct:free
     - microsoft/phi-3-mini-128k-instruct:free
   
   - **Premium Tier Models:**
     - openai/gpt-4o
     - anthropic/claude-3.5-sonnet
     - google/gemini-2.5-pro
     - meta-llama/llama-3.3-70b-instruct

3. **Enhanced Results**
   - Primary translation
   - Alternative phrasings
   - Confidence scoring
   - Grammar explanations
   - Cultural context notes

### Authentication & User Management

1. **User Tiers**
   - **Anonymous:** Basic models, 10 translations/day
   - **Free Account:** Basic models, 50 translations/day
   - **Premium:** All models, unlimited translations
   - **Pay-per-use:** Credit-based system for occasional premium use

2. **Authentication Flow**
   - Email/password signup
   - Social login (Google, GitHub)
   - Magic link authentication
   - Password reset functionality

### Monetization Features

1. **Subscription Management**
   - Monthly/yearly premium plans
   - Credit packages for pay-per-use
   - Usage tracking and limits
   - Billing history

2. **Usage Analytics**
   - Translation count tracking
   - Model usage statistics
   - Cost calculation
   - Usage alerts

## Database Schema

### Users Table
```sql
users (
  id: uuid (primary key)
  email: string (unique)
  created_at: timestamp
  subscription_tier: enum ('free', 'premium', 'pay_per_use')
  subscription_expires_at: timestamp
  credits_remaining: integer
  daily_usage_count: integer
  last_usage_reset: date
)
```

### Translations Table
```sql
translations (
  id: uuid (primary key)
  user_id: uuid (foreign key, nullable for anonymous)
  source_language: string
  target_language: string
  source_text: text
  translated_text: text
  model_used: string
  confidence_score: float
  created_at: timestamp
  cost_credits: integer
)
```

### Usage Tracking Table
```sql
usage_logs (
  id: uuid (primary key)
  user_id: uuid (foreign key, nullable)
  model_used: string
  characters_translated: integer
  cost_credits: integer
  created_at: timestamp
)
```

## API Integration Strategy

### OpenRouter.ai Integration

1. **Configuration**
   ```typescript
   const openai = new OpenAI({
     baseURL: "https://openrouter.ai/api/v1",
     apiKey: process.env.OPENROUTER_API_KEY,
     defaultHeaders: {
       "HTTP-Referer": "https://aitranslate.cv",
       "X-Title": "AI Translate CV",
     },
   });
   ```

2. **Translation Prompt Engineering**
   ```typescript
   const translationPrompt = `
   Translate the following text from ${sourceLanguage} to ${targetLanguage}.
   
   Requirements:
   - Maintain natural fluency
   - Preserve original meaning and tone
   - Consider cultural context
   - Provide confidence level (1-10)
   - Suggest alternative translations if applicable
   
   Text to translate: "${sourceText}"
   
   Respond in JSON format:
   {
     "translation": "primary translation",
     "alternatives": ["alt1", "alt2"],
     "confidence": 8.5,
     "notes": "cultural or grammar notes"
   }
   `;
   ```

3. **Model Management**
   - Dynamic model list fetching
   - Cost calculation per model
   - Rate limiting implementation
   - Error handling and fallbacks

### API Routes Structure

```
/api/
├── translate/
│   ├── POST /api/translate
│   └── GET /api/translate/history
├── models/
│   ├── GET /api/models
│   └── GET /api/models/pricing
├── auth/
│   ├── POST /api/auth/signup
│   ├── POST /api/auth/signin
│   └── GET /api/auth/user
└── usage/
    ├── GET /api/usage/stats
    └── POST /api/usage/track
```

## Authentication Flow

### User Journey
1. **Anonymous User**
   - Access basic models immediately
   - See premium model previews (locked)
   - Prompted to sign up after usage limits

2. **Registration Process**
   - Email verification
   - Welcome tutorial
   - Free tier activation
   - Premium upgrade prompts

3. **Premium Upgrade**
   - Subscription plan selection
   - Payment processing (Stripe)
   - Immediate access activation
   - Usage tracking initialization

### Security Measures
- JWT token management
- Rate limiting per user/IP
- API key protection
- Input sanitization
- CORS configuration

## Development Roadmap

### Phase 1: Foundation (Week 1-2)
- [ ] Next.js project setup with TypeScript
- [ ] Tailwind CSS and shadcn/ui integration
- [ ] Basic UI layout and components
- [ ] Supabase project setup
- [ ] OpenRouter.ai API integration

### Phase 2: Core Features (Week 3-4)
- [ ] Translation interface implementation
- [ ] Model selection functionality
- [ ] Basic authentication system
- [ ] Database schema implementation
- [ ] Usage tracking system

### Phase 3: Premium Features (Week 5-6)
- [ ] Subscription management
- [ ] Payment integration (Stripe)
- [ ] Advanced translation features
- [ ] User dashboard
- [ ] Usage analytics

### Phase 4: Polish & Deploy (Week 7-8)
- [ ] UI/UX refinements
- [ ] Performance optimization
- [ ] Testing and bug fixes
- [ ] Documentation
- [ ] Production deployment

### Phase 5: Enhancement (Ongoing)
- [ ] Mobile app development
- [ ] API for third-party integration
- [ ] Advanced analytics
- [ ] Multi-language support for UI
- [ ] File translation capabilities

## Deployment Strategy

### Environment Setup
- **Development:** Local with Supabase local development
- **Staging:** Vercel preview deployments
- **Production:** Vercel with custom domain

### Environment Variables
```
OPENROUTER_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
```

### Performance Considerations
- Edge runtime for API routes
- Image optimization
- Code splitting
- Caching strategies
- CDN utilization

## Success Metrics

### Technical KPIs
- Translation accuracy rate
- API response time < 2s
- 99.9% uptime
- User session duration

### Business KPIs
- User conversion rate (free to premium)
- Monthly recurring revenue
- Daily active users
- Customer acquisition cost

## Risk Mitigation

### Technical Risks
- **API Rate Limits:** Implement queuing and fallback models
- **Cost Overruns:** Usage caps and monitoring
- **Performance:** Caching and optimization
- **Security:** Regular audits and updates

### Business Risks
- **Competition:** Focus on unique features and UX
- **Market Changes:** Flexible architecture for pivoting
- **Regulatory:** GDPR compliance and data protection

---

*This document serves as the foundation for the AI Translate CV project and will be updated as development progresses.*

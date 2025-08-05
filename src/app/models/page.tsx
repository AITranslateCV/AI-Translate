interface AIModel {
  name: string
  provider: string
  tier: 'free' | 'premium'
  description: string
  strengths: string[]
  creditCost: string
  icon: string
}

const AI_MODELS: AIModel[] = [
  {
    name: 'Gemma 3 4B',
    provider: 'Google',
    tier: 'free',
    description: 'Free multimodal model with vision-language support and 140+ languages. Perfect for everyday translation needs.',
    strengths: ['Multimodal support', '140+ languages', 'Vision-language', 'Free to use'],
    creditCost: '2-25 credits',
    icon: '🆓',
  },
  {
    name: 'Gemini 2.5 Flash Lite',
    provider: 'Google',
    tier: 'premium',
    description: 'Ultra-low latency reasoning model optimized for speed and efficiency. Ideal for real-time translations.',
    strengths: ['Ultra-low latency', 'Fast reasoning', 'Speed optimized', '1M context'],
    creditCost: '5-75 credits',
    icon: '⚡',
  },
  {
    name: 'Gemini 2.5 Flash',
    provider: 'Google',
    tier: 'premium',
    description: 'Advanced reasoning model for coding, mathematics, and scientific tasks. Excellent for technical content.',
    strengths: ['Advanced reasoning', 'Technical content', 'Mathematics', 'Multimodal'],
    creditCost: '15-225 credits',
    icon: '🧮',
  },
  {
    name: 'Claude Sonnet 4',
    provider: 'Anthropic',
    tier: 'premium',
    description: 'State-of-the-art coding and reasoning with enhanced precision. Best for complex and nuanced translations.',
    strengths: ['Highest precision', 'Complex reasoning', 'Cultural nuance', 'Professional quality'],
    creditCost: '50-300 credits',
    icon: '🎯',
  },
  {
    name: 'GPT-4.1',
    provider: 'OpenAI',
    tier: 'premium',
    description: 'Flagship model for advanced instruction following and software engineering. Superior context understanding.',
    strengths: ['Flagship quality', 'Long context', 'Instruction following', 'Software engineering'],
    creditCost: '30-180 credits',
    icon: '🚀',
  },
  {
    name: 'Grok 4',
    provider: 'xAI',
    tier: 'premium',
    description: 'Latest reasoning model with parallel tool calling and structured outputs. Innovative approach to translation.',
    strengths: ['Tool calling', 'Structured outputs', 'Parallel processing', 'Innovation'],
    creditCost: '50-300 credits',
    icon: '🔧',
  },
]

export default function ModelsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              AI Translation Models
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from the world's most advanced AI models, each optimized for different translation needs and use cases.
            </p>
          </div>

          {/* Credit Usage Info */}
          <div className="mb-12 p-6 bg-muted/50 rounded-lg border">
            <h3 className="text-lg font-semibold text-foreground mb-4">💡 Understanding Credit Usage</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl mb-2">📝</div>
                <h4 className="font-medium text-foreground">Text Length</h4>
                <p className="text-muted-foreground">Longer texts consume more credits</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="font-medium text-foreground">Model Complexity</h4>
                <p className="text-muted-foreground">Premium models use more credits</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🔧</div>
                <h4 className="font-medium text-foreground">Text Complexity</h4>
                <p className="text-muted-foreground">Technical content costs more</p>
              </div>
            </div>
          </div>

          {/* Free Models */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 mr-3">
                Free
              </span>
              Free Models
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {AI_MODELS.filter(model => model.tier === 'free').map((model) => (
                <div key={model.name} className="border border-border rounded-lg p-6 bg-card">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{model.icon}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{model.name}</h3>
                        <p className="text-sm text-muted-foreground">{model.provider}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-foreground">{model.creditCost}</div>
                      <div className="text-xs text-muted-foreground">per translation</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{model.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {model.strengths.map((strength) => (
                      <span
                        key={strength}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground"
                      >
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Premium Models */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 mr-3">
                Premium
              </span>
              Premium Models
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {AI_MODELS.filter(model => model.tier === 'premium').map((model) => (
                <div key={model.name} className="border border-border rounded-lg p-6 bg-card hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{model.icon}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{model.name}</h3>
                        <p className="text-sm text-muted-foreground">{model.provider}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-foreground">{model.creditCost}</div>
                      <div className="text-xs text-muted-foreground">per translation</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{model.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {model.strengths.map((strength) => (
                      <span
                        key={strength}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary"
                      >
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Model Selection Guide */}
          <div className="bg-muted/50 rounded-lg p-6 border">
            <h3 className="text-lg font-semibold text-foreground mb-4">🎯 Which Model Should You Choose?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-foreground mb-2">For Everyday Use</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Simple texts, emails, casual conversations, general purpose
                </p>
                <p className="text-sm font-medium text-primary">→ Gemma 3 4B (Free)</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-2">For Speed & Efficiency</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Real-time translations, quick responses, low latency needs
                </p>
                <p className="text-sm font-medium text-primary">→ Gemini 2.5 Flash Lite</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-2">For Technical Content</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Code, mathematics, scientific papers, technical documentation
                </p>
                <p className="text-sm font-medium text-primary">→ Gemini 2.5 Flash or GPT-4.1</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-2">For Premium Quality</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Complex texts, cultural nuance, professional documents
                </p>
                <p className="text-sm font-medium text-primary">→ Claude Sonnet 4 or Grok 4</p>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

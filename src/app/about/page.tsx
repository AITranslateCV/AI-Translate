import { getSupportEmailLink, getCompanyName } from '@/lib/config'

export default function AboutPage() {
  const companyName = getCompanyName()
  const supportEmailLink = getSupportEmailLink()
  const salesEmailLink = getSupportEmailLink('Enterprise Sales Inquiry', 'I am interested in enterprise solutions for my organization.')
  return (
    <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              About {companyName}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional AI-powered translation platform leveraging cutting-edge language models
              to deliver accurate, contextual translations for businesses and individuals worldwide.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="mb-16">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  At {companyName}, we democratize global communication by breaking down language barriers
                  through advanced AI technology. Our mission is to provide professional-grade translation
                  services that are accurate, contextual, and accessible to everyone.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We empower businesses, researchers, students, and individuals to communicate effectively
                  across languages, fostering international collaboration and understanding.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To become the world's most trusted AI translation platform, where language diversity
                  enhances rather than hinders global communication and collaboration.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We envision a future where every document, conversation, and idea can be seamlessly
                  shared across cultures with perfect clarity and cultural sensitivity.
                </p>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">Accuracy First</h3>
                <p className="text-sm text-muted-foreground">
                  We prioritize translation accuracy and contextual understanding over speed,
                  ensuring every translation maintains the original meaning and intent.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔒</span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">Privacy & Security</h3>
                <p className="text-sm text-muted-foreground">
                  Your data is protected with enterprise-grade security. We never store sensitive
                  content permanently and comply with international privacy standards.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">Innovation</h3>
                <p className="text-sm text-muted-foreground">
                  We continuously integrate the latest AI breakthroughs to provide cutting-edge
                  translation capabilities and stay ahead of industry standards.
                </p>
              </div>
            </div>
          </div>

          {/* AI Models Showcase */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Advanced AI Models</h2>
            <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
              We integrate with the world's most advanced AI language models through OpenRouter.ai,
              ensuring you always have access to cutting-edge translation technology.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 font-bold">GPT</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">GPT-4 Turbo</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  OpenAI's flagship model for complex, nuanced translations with excellent context understanding.
                </p>
                <div className="text-xs text-primary">Premium Tier</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-purple-600 font-bold">Claude</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Claude Sonnet</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Anthropic's advanced model excelling in cultural context and professional document translation.
                </p>
                <div className="text-xs text-primary">Premium Tier</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold">Gemini</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Gemini Pro</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Google's multimodal AI with strong performance in technical and scientific content translation.
                </p>
                <div className="text-xs text-primary">Premium Tier</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-orange-600 font-bold">Free</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Gemma 3 4B</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  High-quality open-source model available for all users, perfect for everyday translations.
                </p>
                <div className="text-xs text-green-600">Free Tier</div>
              </div>
            </div>
          </div>

          {/* Service Tiers */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Service Tiers</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Free</h3>
                  <div className="text-2xl font-bold text-foreground">$0</div>
                  <div className="text-sm text-muted-foreground">Forever</div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">Basic AI models</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">50+ languages</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-red-500 mr-2">✗</span>
                    <span className="text-muted-foreground">Translation history</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-red-500 mr-2">✗</span>
                    <span className="text-muted-foreground">Premium models</span>
                  </li>
                </ul>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Starter</h3>
                  <div className="text-2xl font-bold text-foreground">$9.99</div>
                  <div className="text-sm text-muted-foreground">per month</div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">10,000 credits/month</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">Premium AI models</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">30-day history</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">Email support</span>
                  </li>
                </ul>
              </div>
              <div className="bg-card border border-primary rounded-lg p-6 relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </span>
                </div>
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Pro</h3>
                  <div className="text-2xl font-bold text-foreground">$19.99</div>
                  <div className="text-sm text-muted-foreground">per month</div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">25,000 credits/month</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">All AI models</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">90-day history</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">Priority support</span>
                  </li>
                </ul>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Enterprise</h3>
                  <div className="text-2xl font-bold text-foreground">$49.99</div>
                  <div className="text-sm text-muted-foreground">per month</div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">75,000 credits/month</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">Unlimited history</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">API access</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-muted-foreground">Dedicated support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Credit System */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Credit System</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">How Credits Work</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Token-Based Calculation</h4>
                      <p className="text-sm text-muted-foreground">
                        Credits are calculated based on the number of tokens (words/characters) processed
                        and the AI model used for translation.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Model-Specific Pricing</h4>
                      <p className="text-sm text-muted-foreground">
                        Premium models like GPT-4 and Claude consume more credits due to their
                        advanced capabilities and higher computational costs.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Monthly Reset</h4>
                      <p className="text-sm text-muted-foreground">
                        Credits reset on your billing date each month. Unused credits don't roll over,
                        ensuring fair usage and consistent service quality.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Credit Examples</h3>
                <div className="bg-muted/50 rounded-lg p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Short email (100 words)</span>
                      <span className="font-medium text-foreground">~5-15 credits</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Business document (500 words)</span>
                      <span className="font-medium text-foreground">~25-75 credits</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Academic paper (2000 words)</span>
                      <span className="font-medium text-foreground">~100-300 credits</span>
                    </div>
                    <div className="border-t border-border pt-4">
                      <p className="text-xs text-muted-foreground">
                        * Credit usage varies based on text complexity and selected AI model.
                        Premium models provide higher quality but consume more credits.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Translation Scenarios</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-blue-600 text-xl">💼</span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">Business & Commerce</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Contract translations</li>
                  <li>• Marketing materials</li>
                  <li>• Product descriptions</li>
                  <li>• Business correspondence</li>
                  <li>• Financial reports</li>
                </ul>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-green-600 text-xl">🎓</span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">Academic & Research</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Research papers</li>
                  <li>• Academic articles</li>
                  <li>• Thesis translations</li>
                  <li>• Educational content</li>
                  <li>• Scientific documentation</li>
                </ul>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-purple-600 text-xl">👤</span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">Personal & Creative</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Personal documents</li>
                  <li>• Travel communications</li>
                  <li>• Creative writing</li>
                  <li>• Social media content</li>
                  <li>• Personal correspondence</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Technology Architecture</h2>
            <div className="bg-muted/50 rounded-lg p-8 border">
              <p className="text-muted-foreground leading-relaxed mb-8 text-center max-w-3xl mx-auto">
                Our platform is built on modern, scalable technologies that ensure reliability,
                security, and performance. We integrate with industry-leading services to provide
                the best possible translation experience.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-lg">▲</span>
                  </div>
                  <h4 className="font-medium text-foreground mb-2">Next.js 15</h4>
                  <p className="text-xs text-muted-foreground">
                    React framework for production-grade web applications with server-side rendering
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-lg">S</span>
                  </div>
                  <h4 className="font-medium text-foreground mb-2">Supabase</h4>
                  <p className="text-xs text-muted-foreground">
                    PostgreSQL database with real-time subscriptions and built-in authentication
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-lg">OR</span>
                  </div>
                  <h4 className="font-medium text-foreground mb-2">OpenRouter</h4>
                  <p className="text-xs text-muted-foreground">
                    Unified API access to multiple AI models from OpenAI, Anthropic, Google, and more
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-lg">C</span>
                  </div>
                  <h4 className="font-medium text-foreground mb-2">Creem.io</h4>
                  <p className="text-xs text-muted-foreground">
                    Subscription management and billing platform for seamless payment processing
                  </p>
                </div>
              </div>
              <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                <div className="bg-background rounded-lg p-4">
                  <span className="text-2xl mb-2 block">🎨</span>
                  <p className="text-sm font-medium text-foreground">Tailwind CSS</p>
                  <p className="text-xs text-muted-foreground">Utility-first styling</p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <span className="text-2xl mb-2 block">📘</span>
                  <p className="text-sm font-medium text-foreground">TypeScript</p>
                  <p className="text-xs text-muted-foreground">Type-safe development</p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <span className="text-2xl mb-2 block">☁️</span>
                  <p className="text-sm font-medium text-foreground">Vercel</p>
                  <p className="text-xs text-muted-foreground">Global edge deployment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Security & Privacy */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Security & Privacy</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Data Protection</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-green-600">🔒</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">End-to-End Encryption</h4>
                      <p className="text-sm text-muted-foreground">
                        All data is encrypted in transit using TLS 1.3 and at rest using AES-256 encryption.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-green-600">🗑️</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Automatic Data Deletion</h4>
                      <p className="text-sm text-muted-foreground">
                        Translation content is automatically deleted after processing. Only metadata
                        is retained for service improvement.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-green-600">🛡️</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Zero-Knowledge Architecture</h4>
                      <p className="text-sm text-muted-foreground">
                        We cannot access your translation content. All processing happens through
                        secure, encrypted channels.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Compliance Standards</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600">🇪🇺</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">GDPR Compliant</h4>
                      <p className="text-sm text-muted-foreground">
                        Full compliance with European General Data Protection Regulation,
                        including data portability and right to deletion.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600">🏛️</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">SOC 2 Type II</h4>
                      <p className="text-sm text-muted-foreground">
                        Our infrastructure partners maintain SOC 2 Type II compliance for
                        security, availability, and confidentiality.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600">🔍</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Regular Security Audits</h4>
                      <p className="text-sm text-muted-foreground">
                        Quarterly security assessments and penetration testing to ensure
                        the highest security standards.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Support */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Customer Support</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary text-2xl">📧</span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">Email Support</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get help from our support team. We respond within 24 hours considering international time zones.
                </p>
                <div className="text-sm">
                  <p className="font-medium text-foreground">Within 24 hours</p>
                  <p className="text-muted-foreground">All subscription tiers</p>
                </div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">Priority Support</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Pro subscribers get priority queue with faster response times across time zones.
                </p>
                <div className="text-sm">
                  <p className="font-medium text-foreground">8-12 hours</p>
                  <p className="text-muted-foreground">Pro subscribers</p>
                </div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-purple-600 text-2xl">🎯</span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">Dedicated Support</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Enterprise customers get dedicated support with priority handling across all time zones.
                </p>
                <div className="text-sm">
                  <p className="font-medium text-foreground">4-8 hours</p>
                  <p className="text-muted-foreground">Enterprise only</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quality Assurance */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Quality Assurance</h2>
            <div className="bg-muted/50 rounded-lg p-8 border">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Translation Quality</h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Multiple AI models for optimal accuracy across different content types</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Context-aware translations that preserve meaning and tone</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Cultural sensitivity and localization considerations</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Continuous model updates and improvements</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Service Reliability</h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>99.9% uptime SLA with global CDN distribution</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Automatic failover and redundancy systems</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Real-time monitoring and alerting</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Regular performance optimization and scaling</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Ready to break down language barriers? Whether you're an individual user or an enterprise
              looking for custom solutions, we're here to help you communicate globally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href={supportEmailLink}
                className="inline-flex items-center justify-center px-6 py-3 border border-border rounded-lg hover:bg-muted transition-colors"
              >
                <span className="mr-2">📧</span>
                General Support
              </a>
              <a
                href={salesEmailLink}
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                <span className="mr-2">💼</span>
                Enterprise Sales
              </a>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Response time: Within 24 hours for general inquiries, 8-12 hours for Pro, 4-8 hours for Enterprise</p>
            </div>
          </div>
        </div>
      </div>
  )
}

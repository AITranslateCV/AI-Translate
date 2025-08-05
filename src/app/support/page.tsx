import { getSupportEmail, getSupportEmailLink, getCompanyName } from '@/lib/config'

export default function SupportPage() {
  const supportEmail = getSupportEmail()
  const companyName = getCompanyName()
  const supportEmailLink = getSupportEmailLink('Support Request', 'Please describe your issue or question:')
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Customer Support
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're here to help! Get answers to your questions and resolve any issues with our AI translation service.
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Email Support */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Email Support</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Get personalized help from our support team. We typically respond within 24 hours.
              </p>
              <div className="space-y-2">
                <p className="text-foreground font-medium">{supportEmail}</p>
                <p className="text-sm text-muted-foreground">Response time: Within 24 hours</p>
              </div>
            </div>

            {/* Live Chat */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Priority Support</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Pro and Enterprise subscribers get priority email support with faster response times.
              </p>
              <div className="space-y-2">
                <p className="text-foreground font-medium">Priority Queue</p>
                <p className="text-sm text-muted-foreground">Response time: 8-12 hours</p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              
              {/* Account & Billing */}
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Account & Billing</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">How do I upgrade my subscription?</h4>
                    <p className="text-muted-foreground text-sm">
                      Visit your Account page and click "Upgrade Plan". Changes take effect immediately with prorated billing.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Can I cancel my subscription anytime?</h4>
                    <p className="text-muted-foreground text-sm">
                      Yes, you can cancel anytime. You'll retain access until the end of your billing period, and your credits will be preserved for use with free models.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Do unused credits roll over?</h4>
                    <p className="text-muted-foreground text-sm">
                      No, credits reset monthly and don't carry over. This ensures fair usage and consistent service quality.
                    </p>
                  </div>
                </div>
              </div>

              {/* Translation Service */}
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Translation Service</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Which AI models do you use?</h4>
                    <p className="text-muted-foreground text-sm">
                      We use multiple state-of-the-art models including GPT-4, Claude, Gemini, and specialized translation models through OpenRouter.ai.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">How accurate are the translations?</h4>
                    <p className="text-muted-foreground text-sm">
                      Our AI models provide professional-quality translations with high accuracy. However, we recommend human review for critical documents.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">What languages do you support?</h4>
                    <p className="text-muted-foreground text-sm">
                      We support 50+ languages with automatic language detection. Popular languages include English, Spanish, French, German, Chinese, Japanese, and many more.
                    </p>
                  </div>
                </div>
              </div>

              {/* Technical Issues */}
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Technical Issues</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Translation is taking too long</h4>
                    <p className="text-muted-foreground text-sm">
                      Large texts or complex translations may take longer. Try breaking your text into smaller chunks or contact support if the issue persists.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">I can't access my translation history</h4>
                    <p className="text-muted-foreground text-sm">
                      Translation history is available based on your subscription tier. Free users don't have access to history. Upgrade to Starter or higher for history access.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Error messages or failed translations</h4>
                    <p className="text-muted-foreground text-sm">
                      Check your internet connection and try again. If the problem persists, contact support with the error message details.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-muted/50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Still Need Help?</h2>
            <div className="max-w-2xl mx-auto">
              <p className="text-muted-foreground text-center mb-6">
                Can't find what you're looking for? Send us a message and we'll get back to you as soon as possible.
              </p>
              
              <div className="text-center">
                <a
                  href={supportEmailLink}
                  className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Send Support Email
                </a>
              </div>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>When contacting support, please include:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Your account email address</li>
                  <li>Description of the issue</li>
                  <li>Steps you've already tried</li>
                  <li>Any error messages you received</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="mt-12 text-center">
            <h3 className="text-lg font-semibold text-foreground mb-4">Support Hours</h3>
            <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="bg-card border border-border rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">Email Support</h4>
                <p className="text-sm text-muted-foreground">24/7 - Within 24 hours response</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">Priority Support</h4>
                <p className="text-sm text-muted-foreground">Pro subscribers - 8-12 hour response</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">Enterprise Support</h4>
                <p className="text-sm text-muted-foreground">Dedicated support - 4-8 hour response</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

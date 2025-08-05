import { getSupportEmail, getCompanyName } from '@/lib/config'
import { generateMetadata as generateSEOMetadata, seoConfigs } from '@/lib/seo'

export const metadata = generateSEOMetadata(seoConfigs.terms)

export default function TermsOfServicePage() {
  const supportEmail = getSupportEmail()
  const companyName = getCompanyName()
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Terms of Service
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-gray max-w-none">
            <div className="space-y-8">
              
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">1. Agreement to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms of Service ("Terms") govern your use of {companyName} ("Service")
                  operated by {companyName} ("us", "we", or "our"). By accessing or using our
                  Service, you agree to be bound by these Terms. If you disagree with any part
                  of these terms, then you may not access the Service.
                </p>
              </section>

              {/* Service Description */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">2. Description of Service</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {companyName} is a professional AI-powered translation service that provides:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>High-quality text translation using advanced AI models</li>
                  <li>Support for 50+ languages with intelligent language detection</li>
                  <li>Multiple subscription tiers with different features and credit allocations</li>
                  <li>Translation history and account management</li>
                  <li>API access for developers (Pro and Enterprise plans)</li>
                </ul>
              </section>

              {/* User Accounts */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">3. User Accounts</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">3.1 Account Creation</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To access certain features of our Service, you must create an account. You agree to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain and update your account information</li>
                  <li>Keep your password secure and confidential</li>
                  <li>Accept responsibility for all activities under your account</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">3.2 Account Termination</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to terminate or suspend your account at any time for 
                  violations of these Terms or for any other reason at our sole discretion.
                </p>
              </section>

              {/* Subscription and Billing */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">4. Subscription and Billing</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">4.1 Subscription Plans</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We offer multiple subscription tiers:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                  <li><strong>Free:</strong> Limited access with basic AI models</li>
                  <li><strong>Starter:</strong> 10,000 monthly credits with premium AI models</li>
                  <li><strong>Pro:</strong> 25,000 monthly credits with advanced features</li>
                  <li><strong>Enterprise:</strong> 75,000 monthly credits with full access</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">4.2 Credit System</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our service operates on a credit-based system:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                  <li>Credits are consumed based on translation complexity and AI model used</li>
                  <li>Credits reset monthly on your billing date</li>
                  <li>Unused credits do not roll over to the next billing period</li>
                  <li>Credits are non-transferable and non-refundable</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">4.3 Billing and Payments</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Payment terms:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Subscriptions are billed monthly in advance</li>
                  <li>All fees are non-refundable except as required by law</li>
                  <li>We use Creem.io for secure payment processing</li>
                  <li>You authorize us to charge your payment method for all fees</li>
                  <li>Price changes will be communicated 30 days in advance</li>
                </ul>
              </section>

              {/* Acceptable Use */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">5. Acceptable Use Policy</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">5.1 Permitted Use</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You may use our Service for legitimate translation purposes including:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                  <li>Business documents and communications</li>
                  <li>Academic and educational materials</li>
                  <li>Personal correspondence and content</li>
                  <li>Creative writing and literature</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">5.2 Prohibited Use</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You agree not to use our Service for:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Illegal, harmful, or fraudulent activities</li>
                  <li>Harassment, abuse, or hate speech</li>
                  <li>Spam, phishing, or malicious content</li>
                  <li>Copyright infringement or intellectual property violations</li>
                  <li>Automated or bulk processing without authorization</li>
                  <li>Reverse engineering or attempting to extract our AI models</li>
                </ul>
              </section>

              {/* Intellectual Property */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">6. Intellectual Property Rights</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">6.1 Your Content</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You retain ownership of the content you submit for translation. By using our Service, you grant us:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                  <li>A limited license to process your content for translation purposes</li>
                  <li>The right to use anonymized data for service improvement</li>
                  <li>The right to store your content as specified in our Privacy Policy</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">6.2 Our Service</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The Service, including its design, functionality, and underlying technology, 
                  is owned by us and protected by intellectual property laws. You may not 
                  copy, modify, or create derivative works of our Service.
                </p>
              </section>

              {/* Privacy and Data Protection */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">7. Privacy and Data Protection</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Your privacy is important to us. Our collection and use of personal information 
                  is governed by our Privacy Policy, which is incorporated into these Terms by reference.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate security measures to protect your data, but cannot 
                  guarantee absolute security. You use our Service at your own risk.
                </p>
              </section>

              {/* Service Availability */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">8. Service Availability and Modifications</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">8.1 Service Availability</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We strive to provide reliable service but do not guarantee:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                  <li>Uninterrupted or error-free operation</li>
                  <li>100% accuracy of translations</li>
                  <li>Availability during maintenance periods</li>
                  <li>Compatibility with all devices or browsers</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">8.2 Service Modifications</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify, suspend, or discontinue any part of our 
                  Service at any time with reasonable notice to users.
                </p>
              </section>

              {/* Disclaimers and Limitations */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">9. Disclaimers and Limitation of Liability</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">9.1 Disclaimers</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DISCLAIM 
                  ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR 
                  A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                </p>

                <h3 className="text-xl font-medium text-foreground mb-3">9.2 Limitation of Liability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY 
                  INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES ARISING FROM YOUR 
                  USE OF THE SERVICE.
                </p>
              </section>

              {/* Termination */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">10. Termination</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Either party may terminate these Terms at any time:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>You may cancel your subscription and delete your account</li>
                  <li>We may terminate your access for violations of these Terms</li>
                  <li>Upon termination, your right to use the Service ceases immediately</li>
                  <li>Certain provisions will survive termination (payment obligations, disclaimers, etc.)</li>
                </ul>
              </section>

              {/* Governing Law */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">11. Governing Law and Dispute Resolution</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms are governed by and construed in accordance with applicable laws. 
                  Any disputes arising from these Terms or your use of the Service will be 
                  resolved through binding arbitration or in courts of competent jurisdiction.
                </p>
              </section>

              {/* Changes to Terms */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">12. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update these Terms from time to time. We will notify you of material 
                  changes by posting the updated Terms on our website and updating the "Last updated" 
                  date. Your continued use of the Service after changes constitutes acceptance of the new Terms.
                </p>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">13. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-muted/50 rounded-lg p-6">
                  <p className="text-foreground font-medium mb-2">{companyName} Support</p>
                  <p className="text-muted-foreground">Email: {supportEmail}</p>
                  <p className="text-muted-foreground">Website: https://aitranslate.cv</p>
                </div>
              </section>

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

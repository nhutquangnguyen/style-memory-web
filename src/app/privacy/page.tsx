import Link from 'next/link'
import Layout from '@/components/Layout'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - StyleMem',
  description: 'StyleMem privacy policy and data protection information.',
  openGraph: {
    title: 'Privacy Policy - StyleMem',
    description: 'StyleMem privacy policy and data protection information.',
    type: 'website',
  },
}

export default function PrivacyPage() {
  return (
    <Layout>
      <div className="bg-white pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last updated: November 24, 2024</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                StyleMem ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy
                explains how we collect, use, disclose, and safeguard your information when you use our platform,
                including our website and mobile applications (collectively, the "Service").
              </p>
              <p className="text-gray-700 leading-relaxed">
                By using our Service, you agree to the collection and use of information in accordance with this policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Information</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may collect the following personal information:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6">
                <li>Name and contact information (email, phone number)</li>
                <li>Salon business information (name, address, services offered)</li>
                <li>Account credentials and preferences</li>
                <li>Payment information (processed securely through third-party providers)</li>
                <li>Client information you choose to store (with appropriate consent)</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">Photos and Content</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our Service allows you to upload and store photos and other content. This may include:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6">
                <li>Before and after photos of salon services</li>
                <li>Salon and stylist photos</li>
                <li>Client portfolio content</li>
                <li>Service descriptions and notes</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">Automatically Collected Information</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-6">
                <li>Device information and identifiers</li>
                <li>Usage data and analytics</li>
                <li>Log files and IP addresses</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We use the collected information for various purposes:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6">
                <li>Provide, operate, and maintain our Service</li>
                <li>Create and manage client portfolios</li>
                <li>Process payments and transactions</li>
                <li>Send important notifications and updates</li>
                <li>Provide customer support and respond to inquiries</li>
                <li>Improve our Service and develop new features</li>
                <li>Monitor usage and prevent fraudulent activity</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Information Sharing and Disclosure</h2>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">With Your Consent</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may share your information when you give us explicit consent to do so, such as when
                you share client portfolios with others.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">Service Providers</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may employ third-party companies and individuals to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6">
                <li>Facilitate our Service (hosting, storage, analytics)</li>
                <li>Process payments</li>
                <li>Provide customer support</li>
                <li>Analyze how our Service is used</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">Legal Requirements</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may disclose your information if required to do so by law or in response to valid
                requests by public authorities.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We implement appropriate technical and organizational security measures to protect your
                information against unauthorized access, alteration, disclosure, or destruction. However,
                no method of transmission over the internet or electronic storage is 100% secure.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our security measures include:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6">
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security assessments and updates</li>
                <li>Access controls and authentication requirements</li>
                <li>Employee training on data protection practices</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights and Choices</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You have certain rights regarding your personal information:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6">
                <li><strong>Access:</strong> You can request access to your personal information</li>
                <li><strong>Correction:</strong> You can request correction of inaccurate information</li>
                <li><strong>Deletion:</strong> You can request deletion of your personal information</li>
                <li><strong>Portability:</strong> You can request transfer of your data</li>
                <li><strong>Opt-out:</strong> You can opt out of marketing communications</li>
              </ul>
              <p className="text-gray-700 leading-relaxed">
                To exercise these rights, please contact us using the information provided below.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Retention</h2>
              <p className="text-gray-700 leading-relaxed">
                We retain your personal information only as long as necessary to fulfill the purposes
                outlined in this Privacy Policy, unless a longer retention period is required by law.
                When we no longer need your information, we will securely delete or anonymize it.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Children's Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                Our Service is not intended for children under the age of 13. We do not knowingly
                collect personal information from children under 13. If you become aware that a child
                has provided us with personal information, please contact us immediately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Privacy Policy</h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes
                by posting the new Privacy Policy on this page and updating the "Last updated" date.
                We encourage you to review this Privacy Policy periodically for any changes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">International Data Transfers</h2>
              <p className="text-gray-700 leading-relaxed">
                Your information may be transferred to and processed in countries other than your own.
                We ensure that any such transfers comply with applicable data protection laws and that
                appropriate safeguards are in place.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our privacy practices, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Email:</strong> privacy@stylemem.com</p>
                <p className="text-gray-700 mb-2"><strong>Address:</strong> StyleMem Privacy Team</p>
                <p className="text-gray-700 mb-2">123 Beauty Street, Suite 100</p>
                <p className="text-gray-700">San Francisco, CA 94105</p>
              </div>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link href="/" className="text-indigo-600 hover:text-indigo-500 font-medium mb-4 sm:mb-0">
                ← Back to Home
              </Link>
              <div className="flex space-x-4">
                <Link href="/terms" className="text-gray-600 hover:text-gray-900">
                  Terms of Service
                </Link>
                <Link href="/business" className="text-gray-600 hover:text-gray-900">
                  For Business
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </Layout>
  )
}
import { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy | Edmonton Dental Clinic',
  description: 'Privacy policy for Edmonton Dental Clinic. Learn how we protect your personal health information.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="section">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-neutral-900 mb-6">Privacy Policy</h1>
            <div className="prose prose-lg text-neutral-700">
              <p><strong>Effective Date:</strong> January 1, 2025</p>

              <h2>Introduction</h2>
              <p>
                Edmonton Dental Clinic is committed to protecting your privacy and personal health information in accordance with Alberta\'s Health Information Act and other applicable privacy laws.
              </p>

              <h2>Information We Collect</h2>
              <p>We collect the following types of information:</p>
              <ul>
                <li>Personal health information (medical history, dental records)</li>
                <li>Contact information (name, phone, email, address)</li>
                <li>Insurance information</li>
                <li>Payment information</li>
              </ul>

              <h2>How We Use Your Information</h2>
              <p>Your information is used to:</p>
              <ul>
                <li>Provide dental treatment and care</li>
                <li>Process insurance claims</li>
                <li>Communicate about appointments and treatment</li>
                <li>Maintain dental records</li>
                <li>Meet legal and regulatory requirements</li>
              </ul>

              <h2>Disclosure of Information</h2>
              <p>
                We do not sell your personal information. We may disclose your information to:
              </p>
              <ul>
                <li>Insurance companies for billing purposes (with your consent)</li>
                <li>Other healthcare providers (with your consent or as required for continuity of care)</li>
                <li>Regulatory authorities as required by law</li>
              </ul>

              <h2>Data Security</h2>
              <p>
                We implement appropriate security measures to protect your information against unauthorized access, alteration, disclosure, or destruction.
              </p>

              <h2>Your Rights</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access your personal health information</li>
                <li>Request corrections to your information</li>
                <li>Withdraw consent for certain uses of your information</li>
                <li>File a complaint with the Information and Privacy Commissioner of Alberta</li>
              </ul>

              <h2>Contact Us</h2>
              <p>
                For questions about this privacy policy or our privacy practices, please contact us at:
              </p>
              <p>
                Edmonton Dental Clinic<br />
                123 Main Street<br />
                Edmonton, AB T5J 1R9<br />
                Phone: (780) 555-1234<br />
                Email: info@edmontondental.example.com
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

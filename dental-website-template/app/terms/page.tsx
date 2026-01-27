import { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Terms of Service | Edmonton Dental Clinic',
  description: 'Terms of service for Edmonton Dental Clinic.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="section">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-neutral-900 mb-6">Terms of Service</h1>
            <div className="prose prose-lg text-neutral-700">
              <p><strong>Effective Date:</strong> January 1, 2025</p>

              <h2>Acceptance of Terms</h2>
              <p>
                By accessing or using the services of Edmonton Dental Clinic, you agree to be bound by these Terms of Service.
              </p>

              <h2>Medical Services</h2>
              <p>
                The information provided on this website is for general informational purposes only and does not constitute medical advice. Always consult with a qualified dental professional for medical advice.
              </p>

              <h2>Appointments</h2>
              <ul>
                <li>Appointments can be scheduled by phone or through our website</li>
                <li>We require 24-hour notice for appointment cancellations</li>
                <li>Missed appointments may be subject to a fee</li>
                <li>We strive to see patients at their scheduled time but delays may occur</li>
              </ul>

              <h2>Payment & Insurance</h2>
              <ul>
                <li>Payment is due at the time of service</li>
                <li>We accept cash, debit, and most credit cards</li>
                <li>We direct bill most insurance plans</li>
                <li>You are responsible for any amounts not covered by insurance</li>
                <li>A fee may apply for NSF cheques</li>
              </ul>

              <h2>Privacy</h2>
              <p>
                Your privacy is important to us. Please review our Privacy Policy for details on how we collect, use, and protect your information.
              </p>

              <h2>Limitation of Liability</h2>
              <p>
                Edmonton Dental Clinic shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use of our services.
              </p>

              <h2>Intellectual Property</h2>
              <p>
                All content on this website, including text, graphics, logos, and images, is the property of Edmonton Dental Clinic and protected by copyright laws.
              </p>

              <h2>Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Continued use of our services after changes constitutes acceptance of the new terms.
              </p>

              <h2>Governing Law</h2>
              <p>
                These terms are governed by the laws of Alberta, Canada.
              </p>

              <h2>Contact Us</h2>
              <p>
                For questions about these terms, please contact us at:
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

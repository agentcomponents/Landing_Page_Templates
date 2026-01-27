import { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { GraduationCap, Heart, Award, Users, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | Meet Your Edmonton Dentist Team',
  description: 'Learn about Edmonton Dental Clinic, our experienced team, and our commitment to providing quality dental care for Edmonton families since 2010.',
  keywords: ['dentist Edmonton', 'Edmonton dental team', 'about Edmonton dentist', 'dental clinic Edmonton AB'],
  openGraph: {
    title: 'About Us | Meet Your Edmonton Dentist Team',
    description: 'Learn about Edmonton Dental Clinic, our experienced team, and our commitment to providing quality dental care for Edmonton families.',
  },
}

const team = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'General Dentist, Owner',
    bio: 'Dr. Mitchell founded Edmonton Dental Clinic in 2010 with a vision to provide gentle, patient-centered care. A University of Alberta graduate, she stays current with the latest techniques through continuing education.',
    education: 'DDS, University of Alberta, 2008',
  },
  {
    name: 'Dr. James Chen',
    role: 'General Dentist',
    bio: 'Dr. Chen brings expertise in restorative dentistry and a calm, reassuring manner that puts anxious patients at ease. He joined our practice in 2015.',
    education: 'DDS, University of British Columbia, 2012',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Dental Hygienist',
    bio: 'Emily has been with our team since 2012 and is known for her gentle cleanings and patient education. She makes every visit comfortable.',
    education: 'Dental Hygiene Diploma, NAIT, 2011',
  },
]

const values = [
  {
    icon: Heart,
    title: 'Patient-First Care',
    description: 'Every treatment decision is made with your best interests in mind. We listen, explain, and involve you in the process.',
  },
  {
    icon: Shield,
    title: 'Excellence in Dentistry',
    description: 'We invest in continuing education and modern technology to provide you with the highest quality care available.',
  },
  {
    icon: Users,
    title: 'Community Focus',
    description: 'We\'re proud to serve Edmonton families and participate in local community health initiatives.',
  },
  {
    icon: Award,
    title: 'Integrity & Transparency',
    description: 'Honest recommendations, clear pricing, and no unnecessary treatments. That\'s our promise to you.',
  },
]

export default function AboutPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    mainEntity: {
      '@type': 'LocalBusiness',
      name: 'Edmonton Dental Clinic',
      description: 'Providing quality dental care for Edmonton families since 2010',
      founder: {
        '@type': 'Person',
        name: 'Dr. Sarah Mitchell',
        jobTitle: 'General Dentist, Owner',
      },
      employee: [
        {
          '@type': 'Person',
          name: 'Dr. Sarah Mitchell',
          jobTitle: 'General Dentist, Owner',
        },
        {
          '@type': 'Person',
          name: 'Dr. James Chen',
          jobTitle: 'General Dentist',
        },
        {
          '@type': 'Person',
          name: 'Emily Rodriguez',
          jobTitle: 'Dental Hygienist',
        },
      ],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
          <div className="section-compact">
            <div className="container">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">About Edmonton Dental Clinic</h1>
              <p className="text-xl text-primary-100 max-w-3xl">
                Providing quality dental care for Edmonton families since 2010. We\'re committed to making your smile our priority.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="section bg-white">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Our Story</h2>
              <div className="prose prose-lg text-neutral-700 space-y-4">
                <p>
                  Edmonton Dental Clinic opened its doors in 2010 with a simple mission: to provide Edmonton residents with honest, gentle, and high-quality dental care in a comfortable environment.
                </p>
                <p>
                  What started as a small practice has grown into a trusted community resource, but our core values remain unchanged. We believe every patient deserves to be treated with respect, to understand their treatment options, and to receive care that genuinely improves their health and quality of life.
                </p>
                <p>
                  We\'ve invested in modern technology like digital X-rays and intraoral cameras because they help us diagnose problems earlier and treat them more precisely. But technology alone isn\'t enough—that\'s why we combine advanced tools with a personal touch, taking time to listen to your concerns and answer your questions.
                </p>
                <p>
                  Today, we\'re proud to serve thousands of Edmonton patients, from children seeing the dentist for the first time to seniors maintaining their oral health. Thank you for trusting us with your smile.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="section bg-neutral-50">
          <div className="container">
            <div className="section-header">
              <h2>Our Core Values</h2>
              <p className="text-lg text-neutral-600">The principles that guide everything we do.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div key={index} className="card text-center">
                  <value.icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-neutral-600 text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="section bg-white">
          <div className="container">
            <div className="section-header">
              <h2>Meet Our Team</h2>
              <p className="text-lg text-neutral-600">Experienced professionals who care about your smile.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="card">
                  <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">{index === 0 ? '👩‍⚕️' : index === 1 ? '👨‍⚕️' : '👩'}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-1">{member.name}</h3>
                  <p className="text-primary-600 text-center font-medium mb-3">{member.role}</p>
                  <div className="flex items-start space-x-2 text-sm text-neutral-600 mb-3">
                    <GraduationCap className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>{member.education}</span>
                  </div>
                  <p className="text-neutral-700 text-sm">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials & Affiliations */}
        <section className="section bg-neutral-50">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">Professional Affiliations</h2>
              <div className="card">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0" />
                    <span>Alberta Dental Association & College</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0" />
                    <span>Canadian Dental Association</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0" />
                    <span>Edmonton District Dental Society</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0" />
                    <span>Academy of General Dentistry</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-primary-700 text-white">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Experience the Difference</h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              We\'d love to welcome you to our practice. Book your appointment today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+17805551234" className="btn bg-white text-primary-700 hover:bg-neutral-50">
                Call (780) 555-1234
              </a>
              <a href="/contact" className="btn border-2 border-white text-white hover:bg-white/10">
                Schedule Online
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

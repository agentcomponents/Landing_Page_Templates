import Link from 'next/link'
import { ArrowRight, CheckCircle2, Shield, Clock, Star, Phone } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function HomePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Edmonton Dental Clinic',
    description: 'Professional general dentistry services in Edmonton, Alberta',
    url: 'https://edmonton-dentist.example.com',
    telephone: '+1-780-555-1234',
    email: 'info@edmontondental.example.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Main Street',
      addressLocality: 'Edmonton',
      addressRegion: 'AB',
      postalCode: 'T5J 1R9',
      addressCountry: 'CA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '53.5461',
      longitude: '-113.4938',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '15:00',
      },
    ],
    priceRange: '$$',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '127',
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
        {/* Hero Section - Outcome Focused */}
        <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white">
          <div className="section">
            <div className="container">
              <div className="max-w-3xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  A Healthy Smile You Can Be Proud Of—Without the Stress
                </h1>
                <p className="text-xl md:text-2xl text-primary-100 mb-8 leading-relaxed">
                  Gentle, professional dental care in Edmonton. We accept most insurance plans and offer evening appointments for busy families.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" className="btn bg-white text-primary-700 hover:bg-neutral-50">
                    Book Your Visit Today
                  </Link>
                  <a href="tel:+17805551234" className="btn border-2 border-white text-white hover:bg-white/10 flex items-center justify-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>(780) 555-1234</span>
                  </a>
                </div>
                <div className="mt-8 flex items-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary-400" />
                    <span>Same-Day Appointments</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary-400" />
                    <span>Direct Insurance Billing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section - Pain Points */}
        <section className="section bg-white">
          <div className="container">
            <div className="section-header">
              <h2>We Understand Why You've Been Putting Off Dental Care</h2>
              <p className="text-lg text-neutral-600">
                Many Edmonton residents delay visiting the dentist until problems become painful. Here's why we're different.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">😰</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Dental Anxiety is Real</h3>
                <p className="text-neutral-600">
                  Fear of discomfort keeps 30% of Canadians from regular check-ups. We offer gentle care and sedation options to keep you comfortable.
                </p>
              </div>
              <div className="card text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">💸</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Unexpected Costs</h3>
                <p className="text-neutral-600">
                  Hidden fees and expensive treatments make people avoid care. We provide clear treatment plans upfront and direct bill your insurance.
                </p>
              </div>
              <div className="card text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⏰</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Busy Schedules</h3>
                <p className="text-neutral-600">
                  Finding time for appointments is hard. We offer early morning, evening, and Saturday hours to fit your life.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Solution/How It Works Section */}
        <section className="section bg-neutral-50">
          <div className="container">
            <div className="section-header">
              <h2>Your Path to Better Dental Health in 3 Simple Steps</h2>
              <p className="text-lg text-neutral-600">
                We've made starting your dental journey as easy as possible.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-3">Book Your Appointment</h3>
                <p className="text-neutral-600">
                  Call us or book online in under 2 minutes. New patients welcome—we'll reserve time for your first visit.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-3">Get a Comprehensive Exam</h3>
                <p className="text-neutral-600">
                  Digital X-rays, thorough cleaning, and a personalized treatment plan. We explain everything—no surprises.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-3">Enjoy a Healthier Smile</h3>
                <p className="text-neutral-600">
                  Follow your customized plan, schedule regular check-ups, and let us help you maintain optimal oral health for life.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="section bg-white">
          <div className="container">
            <div className="section-header">
              <h2>Comprehensive General Dentistry Services</h2>
              <p className="text-lg text-neutral-600">
                Everything you need for a healthy smile under one roof.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Dental Exams & Cleanings',
                  description: 'Comprehensive exams and professional cleanings to prevent problems before they start.',
                  icon: '🦷',
                },
                {
                  title: 'Fillings & Restorations',
                  description: 'Tooth-colored fillings that blend naturally with your smile.',
                  icon: '🔧',
                },
                {
                  title: 'Root Canal Therapy',
                  description: 'Save your natural tooth with gentle, effective root canal treatment.',
                  icon: '💉',
                },
                {
                  title: 'Crowns & Bridges',
                  description: 'Restore damaged teeth or replace missing ones with durable, natural-looking restorations.',
                  icon: '👑',
                },
                {
                  title: 'Preventive Care',
                  description: 'Fluoride treatments, sealants, and education to keep your teeth healthy.',
                  icon: '🛡️',
                },
                {
                  title: 'Emergency Dentistry',
                  description: 'Same-day appointments for toothaches, broken teeth, and urgent care needs.',
                  icon: '🚨',
                },
              ].map((service, index) => (
                <div key={index} className="card hover:shadow-lg transition-shadow duration-200">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-neutral-600 text-sm">{service.description}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/services" className="btn-outline inline-flex items-center space-x-2">
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Social Proof & Trust Section */}
        <section className="section bg-neutral-50">
          <div className="container">
            <div className="section-header">
              <h2>Why Edmonton Families Choose Us</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card text-center">
                <div className="flex justify-center mb-4">
                  <Star className="w-12 h-12 text-amber-400 fill-amber-400" />
                </div>
                <div className="text-4xl font-bold text-primary-600 mb-2">4.9/5</div>
                <p className="text-neutral-600 text-sm">Average rating from 127+ reviews</p>
              </div>
              <div className="card text-center">
                <div className="flex justify-center mb-4">
                  <Shield className="w-12 h-12 text-primary-600" />
                </div>
                <div className="text-4xl font-bold text-primary-600 mb-2">15+</div>
                <p className="text-neutral-600 text-sm">Years serving Edmonton</p>
              </div>
              <div className="card text-center">
                <div className="flex justify-center mb-4">
                  <Clock className="w-12 h-12 text-secondary-600" />
                </div>
                <div className="text-4xl font-bold text-primary-600 mb-2">10,000+</div>
                <p className="text-neutral-600 text-sm">Patients cared for</p>
              </div>
              <div className="card text-center">
                <div className="flex justify-center mb-4">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-primary-600 mb-2">Most Insurance</div>
                <p className="text-neutral-600 text-sm">Plans accepted & direct billing</p>
              </div>
            </div>

            {/* Trust Signals */}
            <div className="mt-12 bg-green-50 border border-green-200 rounded-xl p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-green-900 mb-2">Our Promise to You</h3>
                  <ul className="space-y-2 text-green-800">
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <span>Transparent pricing with no hidden fees</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <span>Comfortable, anxiety-free environment</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <span>Latest technology for accurate diagnosis</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-6 text-center">
                  <p className="text-3xl font-bold text-green-700 mb-2">30-Day</p>
                  <p className="text-green-700">Satisfaction Guarantee</p>
                  <p className="text-sm text-green-600 mt-2">Not happy? We'll make it right.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section bg-primary-700 text-white">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Prioritize Your Dental Health?
              </h2>
              <p className="text-xl text-primary-100 mb-8">
                Book your appointment today and take the first step toward a healthier smile. New patients always welcome.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn bg-white text-primary-700 hover:bg-neutral-50">
                  Schedule Your Visit
                </Link>
                <a href="tel:+17805551234" className="btn border-2 border-white text-white hover:bg-white/10">
                  Call (780) 555-1234
                </a>
              </div>
              <p className="mt-6 text-sm text-primary-200">
                Evening & Saturday appointments available • Direct insurance billing
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

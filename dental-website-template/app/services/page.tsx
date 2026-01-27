import { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CheckCircle2, Clock, Shield, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Dental Services | General Dentistry Edmonton, AB',
  description: 'Comprehensive general dentistry services in Edmonton including exams, cleanings, fillings, root canals, crowns, bridges, and emergency care. Learn more about our services.',
  keywords: ['dental services Edmonton', 'general dentistry services', 'teeth cleaning Edmonton', 'root canal Edmonton', 'dental crowns Edmonton'],
  openGraph: {
    title: 'Dental Services | General Dentistry Edmonton, AB',
    description: 'Comprehensive general dentistry services in Edmonton including exams, cleanings, fillings, root canals, crowns, bridges, and emergency care.',
  },
}

const services = [
  {
    id: 'exams',
    title: 'Dental Exams & Cleanings',
    description: 'Regular check-ups and professional cleanings are the foundation of good oral health.',
    icon: '🦷',
    details: [
      'Comprehensive oral examination',
      'Digital X-rays for precise diagnosis',
      'Professional plaque and tartar removal',
      'Polishing for a brighter smile',
      'Oral cancer screening',
      'Personalized hygiene instructions',
    ],
    duration: '45-60 minutes',
  },
  {
    id: 'cleaning',
    title: 'Preventive Care',
    description: 'Protect your teeth from decay and gum disease with proactive preventive treatments.',
    icon: '🛡️',
    details: [
      'Fluoride treatments to strengthen enamel',
      'Dental sealants for cavity prevention',
      'Periodontal (gum) disease screening',
      'Custom night guards for teeth grinding',
      'Athletic mouth guards for sports protection',
    ],
    duration: '30-45 minutes',
  },
  {
    id: 'fillings',
    title: 'Tooth-Colored Fillings',
    description: 'Restore cavities with natural-looking composite resin fillings that blend seamlessly.',
    icon: '🔧',
    details: [
      'Metal-free composite materials',
      'Color-matched to your natural teeth',
      'Conservative tooth preparation',
      'Durable and long-lasting',
      'Mercury-free options available',
    ],
    duration: '30-60 minutes per filling',
  },
  {
    id: 'root-canals',
    title: 'Root Canal Therapy',
    description: 'Save your natural tooth with gentle, effective root canal treatment.',
    icon: '💉',
    details: [
      'Gentle anesthesia for comfort',
      'Advanced rotary instrumentation',
      'Thorough disinfection of canals',
      'Sealing to prevent reinfection',
      'Crown placement for protection',
    ],
    duration: '60-90 minutes',
  },
  {
    id: 'crowns',
    title: 'Crowns & Bridges',
    description: 'Restore damaged teeth or replace missing ones with durable, natural-looking restorations.',
    icon: '👑',
    details: [
      'Porcelain and ceramic crowns',
      'Custom shade matching',
      'Dental bridges for tooth replacement',
      'Implant crown restoration',
      'Same-day CEREC options available',
    ],
    duration: '2 visits (crowns)',
  },
  {
    id: 'emergency',
    title: 'Emergency Dentistry',
    description: 'Same-day care for toothaches, broken teeth, and urgent dental needs.',
    icon: '🚨',
    details: [
      'Same-day appointments available',
      'Toothache relief and diagnosis',
      'Repair of chipped or broken teeth',
      'Lost filling or crown replacement',
      'Dental trauma treatment',
      'Emergency root canal when needed',
    ],
    duration: 'Varies by treatment',
  },
  {
    id: 'extractions',
    title: 'Tooth Extractions',
    description: 'Gentle tooth removal when necessary, including wisdom teeth extraction.',
    icon: '🦷',
    details: [
      'Simple and surgical extractions',
      'Wisdom teeth removal',
      'Pre-prosthetic extractions',
      'Comfort-focused techniques',
      'Post-extraction care instructions',
      'Replacement options discussed',
    ],
    duration: '30-60 minutes',
  },
  {
    id: 'oral-hygiene',
    title: 'Oral Hygiene Education',
    description: 'Learn proper techniques to maintain your oral health between visits.',
    icon: '📚',
    details: [
      'Personalized brushing technique review',
      'Flossing and interdental cleaning',
      'Dietary recommendations',
      'Risk assessment for decay and gum disease',
      'Product recommendations',
    ],
    duration: 'Included in exam',
  },
]

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
          <div className="section-compact">
            <div className="container">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Dental Services</h1>
              <p className="text-xl text-primary-100 max-w-3xl">
                Comprehensive general dentistry for Edmonton families. From preventive care to restorative treatments, we've got you covered.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="section bg-white">
          <div className="container">
            <div className="space-y-12">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className={`grid grid-cols-1 lg:grid-cols-3 gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="lg:col-span-1">
                    <div className="card text-center h-full">
                      <div className="text-6xl mb-4">{service.icon}</div>
                      <div className="flex items-center justify-center space-x-2 text-sm text-neutral-600 mb-2">
                        <Clock className="w-4 h-4" />
                        <span>{service.duration}</span>
                      </div>
                      <h3 className="text-xl font-semibold">{service.title}</h3>
                    </div>
                  </div>
                  <div className="lg:col-span-2">
                    <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4">{service.title}</h2>
                    <p className="text-lg text-neutral-600 mb-6">{service.description}</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {service.details.map((detail, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-neutral-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section bg-neutral-50">
          <div className="container">
            <div className="section-header">
              <h2>Why Patients Choose Our Practice</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center">
                <Shield className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Evidence-Based Treatment</h3>
                <p className="text-neutral-600 text-sm">
                  We recommend only what you truly need based on current dental science and your unique situation.
                </p>
              </div>
              <div className="card text-center">
                <Sparkles className="w-12 h-12 text-secondary-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Latest Technology</h3>
                <p className="text-neutral-600 text-sm">
                  Digital X-rays, intraoral cameras, and modern techniques for more accurate diagnosis and comfortable treatment.
                </p>
              </div>
              <div className="card text-center">
                <Clock className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Respect for Your Time</h3>
                <p className="text-neutral-600 text-sm">
                  We run on schedule and offer evening and Saturday appointments to fit your busy life.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Insurance & Payment */}
        <section className="section bg-white">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="card bg-green-50 border-green-200">
                <h2 className="text-2xl font-bold text-green-900 mb-4 text-center">Insurance & Payment Options</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-green-800 mb-2">We Accept Most Insurance Plans</h3>
                    <ul className="space-y-1 text-sm text-green-700">
                      <li>• Direct billing available</li>
                      <li>• We handle the paperwork</li>
                      <li>• Insurance estimates provided</li>
                      <li>• Payment plans available</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-800 mb-2">Payment Options</h3>
                    <ul className="space-y-1 text-sm text-green-700">
                      <li>• Cash, Debit, Credit accepted</li>
                      <li>• Financing available</li>
                      <li>• Transparent pricing</li>
                      <li>• No surprise fees</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-primary-700 text-white">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Book Your Appointment?</h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Our friendly team is here to help. Call us today or schedule your visit online.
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

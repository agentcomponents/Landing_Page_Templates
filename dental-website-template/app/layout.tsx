import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  metadataBase: new URL('https://edmonton-dentist.example.com'),
  title: {
    default: 'Edmonton General Dentistry | Your Trusted Family Dentist in Edmonton, AB',
    template: '%s | Edmonton Dental Clinic'
  },
  description: 'Professional general dentistry services in Edmonton, Alberta. Comprehensive dental care including exams, cleanings, fillings, and more for your whole family. Book your visit today.',
  keywords: ['dentist Edmonton', 'general dentistry Edmonton', 'dental clinic Edmonton', 'family dentist Edmonton AB', 'dentist near me'],
  authors: [{ name: 'Edmonton Dental Clinic' }],
  creator: 'Edmonton Dental Clinic',
  publisher: 'Edmonton Dental Clinic',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://edmonton-dentist.example.com',
    title: 'Edmonton General Dentistry | Your Trusted Family Dentist in Edmonton, AB',
    description: 'Professional general dentistry services in Edmonton, Alberta. Comprehensive dental care for your whole family.',
    siteName: 'Edmonton Dental Clinic',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Edmonton General Dentistry | Your Trusted Family Dentist in Edmonton, AB',
    description: 'Professional general dentistry services in Edmonton, Alberta. Comprehensive dental care for your whole family.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-CA" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://edmonton-dentist.example.com" />
      </head>
      <body>{children}</body>
    </html>
  )
}

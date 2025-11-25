import Layout from '@/components/Layout'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'For Business - StyleMem | Professional Salon Portfolio Platform',
  description: 'Transform your salon business with StyleMem. Create stunning client portfolios, boost customer engagement, and grow your business.',
  keywords: 'salon portfolio, hair stylist platform, salon management, client portfolios, beauty business',
  openGraph: {
    title: 'StyleMem for Business - Salon Portfolio Platform',
    description: 'Transform your salon business with StyleMem. Create stunning client portfolios, boost customer engagement, and grow your business.',
    type: 'website',
  },
}

export default function BusinessPage() {
  return (
    <Layout className="bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <CTA />
    </Layout>
  )
}
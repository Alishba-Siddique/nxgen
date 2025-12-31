import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Product from '@/components/Product'
import Story from '@/components/Story'
import Portfolio from '@/components/Portfolio'
import Testimonials from '@/components/Testimonials'
import InvestorRelations from '@/components/InvestorRelations'
import ConnectAndFooter from '@/components/ConnectAndFooter'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <Product />
      <Story />
      <Portfolio />
      <Testimonials />
      <InvestorRelations />
      <ConnectAndFooter />
    </main>
  )
}


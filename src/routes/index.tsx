import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { TrendingNFTs } from '@/components/TrendingNFTs'
import { TopArtists } from '@/components/TopArtists'
import { HowItWorks } from '@/components/HowItWorks'
import { CTABanner } from '@/components/CTABanner'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="bg-dark min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrendingNFTs />
        <TopArtists />
        <HowItWorks />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}

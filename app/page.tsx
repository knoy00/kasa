import { Nav, Reveal } from '@/components/Client'
import { Daily, Hero, How, Join, Pricing, Try } from '@/components/Sections'

export default function Home() {
  return (
    <>
      <Reveal />
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <Try />
        <How />
        <Daily />
        <Pricing />
        <Join />
      </main>
    </>
  )
}

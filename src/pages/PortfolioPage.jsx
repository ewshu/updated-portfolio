import { useState } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { FilterPills, Panel } from "../components/Portfolio"
import { portfolio } from "../data/portfolio"

function PortfolioPage() {
  const [category, setCategory] = useState(null)
  const visible = portfolio.filter((item) => !category || item.category === category)

  return (
    <div className="bg-paper text-text min-h-screen">
      <Header />

      <main className="container mx-auto max-w-3xl px-4 max-[760px]:px-7 pt-6 sm:pt-8 pb-4 md:pb-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-2">
          <h1
            className="text-[40px] max-[760px]:text-[32px] leading-tight tracking-normal text-ink"
            style={{ fontFamily: "'Instrument Serif', 'Times New Roman', serif", fontWeight: 400 }}
          >
            Engineering Portfolio
          </h1>
          <FilterPills category={category} onChange={setCategory} />
        </div>
        <div className="border-t border-dotted border-rule mb-3"></div>
        <p className="text-[15px] text-text mb-5">To open a PDF version of my portfolio, <a href="/logos/portfolio.pdf" target="_blank" rel="noopener noreferrer" className="text-link underline hover:text-sub">click here</a>.</p>

        <div className="grid grid-cols-1 gap-5">
          {visible.map((item) => (
            <Panel key={item.id} item={item} hideClose titleAs="h2" />
          ))}
        </div>

        <Footer />
      </main>
    </div>
  )
}

export default PortfolioPage

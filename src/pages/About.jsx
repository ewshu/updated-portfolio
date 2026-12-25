import { ArrowUpRight } from "lucide-react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import FilmsCarousel from "../components/FilmsCarousel"

const garamond = { fontFamily: "'EB Garamond', 'Times New Roman', serif" }

// cuisine is optional; when filled in it shows after the area
const beliTop5 = [
  { name: "Bungalow", area: "East Village, Manhattan", cuisine: "", score: "10.0" },
  { name: "ROOH Columbus", area: "Victorian Village, Columbus, OH", cuisine: "", score: "10.0" },
  { name: "Rasika West End", area: "West End, Washington, DC", cuisine: "", score: "9.9" },
  { name: "Alice Comfort Cocktail", area: "Alexandria Historical District, Alexandria, VA", cuisine: "", score: "9.9" },
  { name: "Somenya", area: "Chinatown, Boston, MA", cuisine: "", score: "9.9" },
]

function About() {
  return (
    <div className="bg-paper text-text min-h-screen">
      <Header />

      <main className="container mx-auto max-w-3xl px-2 sm:px-4 pt-6 sm:pt-8 pb-4 md:pb-6">
        <section id="about" className="mb-8 sm:mb-10 flex max-[760px]:flex-col gap-10 max-[760px]:gap-6">
          <div className="min-w-0 flex-1">
            <h1 className="small-heading mb-4">About</h1>
            <div className="space-y-[18px] text-[20px] leading-[1.75] max-[760px]:text-[18px] max-[760px]:leading-[1.7] text-ink max-w-[34em]" style={garamond}>
              <p>Hello! I’m Eshwar Pamula, a Mechanical Engineer at Lila Sciences, where I help build autonomous labs for scientific discovery. I graduated from The Ohio State University with an Honors B.S. in Mechanical Engineering and a minor in Economics.</p>
              <p>I like hardware that has to work in the real world, and I’m happiest owning a part from CAD to the machine shop to the test bench.</p>
              <p>Outside of work, I love hiking, ranking restaurants on Beli, learning piano, and racking up Dunkin points.</p>
              <p>Feel free to reach out at <a href="mailto:eshwar.pamula@gmail.com" className="text-sub underline decoration-dotted underline-offset-4 hover:text-ink">eshwar.pamula@gmail.com</a>!</p>
            </div>
          </div>
          <img src="/logos/eshwarp-web.jpg" alt="Eshwar Pamula" className="self-start flex-shrink-0 w-[200px] max-[760px]:w-[160px] aspect-[4/5] rounded-[12px] object-cover object-[50%_73%]" />
        </section>

        <section id="beli" className="w-full py-2 mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="small-heading">My Top 5 on Beli</h2>
            <a href="https://beliapp.co/profile/eshwarp" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg text-[9.5px] sm:text-xs font-normal bg-panel text-text hover:bg-hover transition-colors border border-line">
              Follow on Beli <ArrowUpRight className="w-2 h-2 sm:w-3 sm:h-3 ml-0.5 sm:ml-1" />
            </a>
          </div>
          <div className="border-t border-dotted border-rule mb-0"></div>
          <ol className="divide-y divide-dashed divide-dash">
            {beliTop5.map(({ name, area, cuisine, score }, i) => (
              <li key={name} className="flex items-center gap-4 py-2">
                <span className="w-4 flex-shrink-0 text-[18px] text-sub" style={garamond}>{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[19px] max-[760px]:text-[18px] leading-snug text-ink" style={garamond}>{name}</p>
                  <p className="text-[13px] text-sub">{[area, cuisine].filter(Boolean).join(", ")}</p>
                </div>
                <span className="text-[14px] font-semibold text-beli">{score}</span>
              </li>
            ))}
          </ol>
        </section>

        <FilmsCarousel smallHeading />

        <Footer />
      </main>
    </div>
  )
}

export default About

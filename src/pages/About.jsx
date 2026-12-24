import { ArrowUpRight } from "lucide-react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import FilmsCarousel from "../components/FilmsCarousel"

const instrumentSerif = "'Instrument Serif', 'Times New Roman', serif"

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
    <div className="bg-[hsl(45,30%,94%)] text-[hsl(0,0%,20%)] min-h-screen">
      <Header />

      <main className="container mx-auto max-w-3xl px-2 sm:px-4 pt-16 sm:pt-28 pb-4 md:pb-6">
        <section id="about" className="mb-8 sm:mb-10 flex flex-col md:flex-row gap-8 md:gap-10">
          <div className="min-w-0 flex-1">
            <h1 className="mb-3" style={{ fontFamily: instrumentSerif, fontSize: "44px", fontWeight: 400, lineHeight: 1.1 }}>About</h1>
            <div className="space-y-4 text-[16.5px] leading-[1.7] max-w-[36em]">
              <p>Hello! I’m Eshwar Pamula, a Mechanical Engineer at Lila Sciences, where I help build autonomous labs for scientific discovery. I graduated from The Ohio State University with an Honors B.S. in Mechanical Engineering and a minor in Economics.</p>
              <p>I like hardware that has to work in the real world, and I’m happiest owning a part from CAD to the machine shop to the test bench.</p>
              <p>In my free time, I love hiking, ranking restaurants on Beli, learning piano, and racking up Dunkin points.</p>
              <p>Feel free to reach out at <a href="mailto:eshwar.pamula@gmail.com" className="underline hover:text-black">eshwar.pamula@gmail.com</a>!</p>
            </div>
          </div>
          {/* Beside the text the photo stretches to end level with the last line; stacked on phones it is 4:5 */}
          <div className="relative self-start md:self-stretch w-[260px] max-w-full aspect-[4/5] md:aspect-auto md:mb-1 flex-shrink-0 rounded-[12px] overflow-hidden">
            <img src="/logos/eshwarp-web.jpg" alt="Eshwar Pamula" className="absolute inset-0 w-full h-full object-cover object-[50%_73%]" />
          </div>
        </section>

        <section id="beli" className="w-full py-2 mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-0">
            <h2 className="section-heading">My Top 5 on Beli</h2>
            <a href="https://beliapp.co/profile/eshwarp" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg text-[9.5px] sm:text-xs font-normal bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors border border-gray-200">
              Follow on Beli <ArrowUpRight className="w-2 h-2 sm:w-3 sm:h-3 ml-0.5 sm:ml-1" />
            </a>
          </div>
          <div className="border-t border-dotted border-gray-400 mb-0"></div>
          <ol className="divide-y divide-dashed divide-gray-300">
            {beliTop5.map(({ name, area, cuisine, score }, i) => (
              <li key={name} className="flex items-center gap-4 py-2">
                <span className="w-6 flex-shrink-0 text-[26px] leading-none" style={{ fontFamily: instrumentSerif }}>{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[15.5px] font-medium">{name}</p>
                  <p className="text-[14px] text-[#5F646D]">{[area, cuisine].filter(Boolean).join(", ")}</p>
                </div>
                <span className="text-[14px] font-semibold text-[#1F6B4F]">{score}</span>
              </li>
            ))}
          </ol>
        </section>

        <FilmsCarousel />

        <Footer />
      </main>
    </div>
  )
}

export default About

import { ArrowUpRight } from "lucide-react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import FilmsCarousel from "../components/FilmsCarousel"

// cuisine is optional; when filled in it shows after the area
const beliTop5 = [
  { name: "Bungalow", link: "https://www.bungalowny.com/", area: "East Village, Manhattan", cuisine: "", score: "10.0" },
  { name: "ROOH Columbus", link: "https://www.roohcolumbus.com/", area: "Victorian Village, Columbus, OH", cuisine: "", score: "10.0" },
  { name: "Rasika West End", link: "https://www.rasikarestaurant.com/", area: "West End, Washington, DC", cuisine: "", score: "9.9" },
  { name: "Alice Cocktail Bar", link: "https://alicebar.site/", area: "Alexandria Historical District, Alexandria, VA", cuisine: "", score: "9.9" },
  { name: "Somenya", link: "https://www.somenya.com/", area: "Chinatown, Boston, MA", cuisine: "", score: "9.9" },
]

// A link inside the text; other websites open in a new tab
function TextLink({ href, children }) {
  const isExternal = href.startsWith("http")
  return (
    <a href={href} target={isExternal ? "_blank" : undefined} rel={isExternal ? "noopener noreferrer" : undefined} className="text-link underline decoration-dotted underline-offset-4 hover:text-sub">{children}</a>
  )
}

function About() {
  return (
    <div className="bg-paper text-text min-h-screen">
      <Header />

      <main className="container mx-auto max-w-3xl px-4 max-[760px]:px-7 pt-6 sm:pt-8 pb-4 md:pb-6">
        <section id="about" className="mb-8 sm:mb-10">
          <h1 className="small-heading mb-4">About</h1>
          <div className="space-y-[18px] max-w-[680px] text-[16px] leading-[1.7] text-text">
            <p>I’m a mechanical engineer at <TextLink href="https://www.lila.ai/">Lila Sciences</TextLink>, where I help build autonomous labs for scientific discovery. Robots run the experiments, and my job is the hardware that lets them do it without a person in the loop. Lila is backed by General Catalyst and NVIDIA.</p>
            <p>I moved to the US at 17 for college and graduated from Ohio State with an Honors B.S. in Mechanical Engineering and a minor in Economics. I spent two and a half years on the suspension team at Formula Buckeyes, where we finished 3rd at FSAE Michigan in 2023, our best result since 2001, and then won it in 2024. I also TA’d Statics and Mechanics of Materials for 500+ students across four semesters and won the MAE department’s Best Teaching Assistant award. Teaching statics to 500 people is a great way to find out if you actually understand it. Somewhere in there I did research on AI-driven topology optimization and polymer gears.</p>
            <p>Before Lila, I worked in the energy industry at <TextLink href="https://www.engie-na.com/">ENGIE</TextLink> and <TextLink href="https://ecosystem-energy.com">Ecosystem Energy</TextLink>, at an S&P 500 company with <TextLink href="https://www.allegion.com">Allegion</TextLink>, and at <TextLink href="https://fluxmarine.com">Flux Marine</TextLink>, a startup building electric boat motors.</p>
            <p>Not everything I’ve done is engineering. Back in 2021 I was an OG clipper, cutting clips for channels like My First Million, Codie Sanchez and Alex Hormozi. That turned into running the multi-platform social strategy at <TextLink href="https://www.linkedin.com/company/ourfuturehq/home/">Our Future</TextLink>, where we grew HubSpot’s YouTube from 50K to 175K subscribers and 50M+ views a year, and <TextLink href="https://www.morningbrew.com/">Morning Brew</TextLink> acquired us in March 2023. I was also the only intern on a $25M search fund at <TextLink href="https://www.linkedin.com/company/welsh-house/home/">Welsh House Capital</TextLink>, screening businesses under $10M in EBITDA and building LBO models for them. Engineering taught me how things get built. The search fund taught me how someone decides whether a business is worth buying. I like seeing both sides.</p>
            <p>Outside of work, I love hiking, ranking restaurants on Beli (my top 5 are below), and racking up Dunkin points. I also shoot film, and my favorites are on the <TextLink href="/photos">photos</TextLink> page. Right now I’m learning to play the piano and working toward my soccer coaching license.</p>
            <p>Feel free to reach out at <TextLink href="mailto:eshwar.pamula@gmail.com">eshwar.pamula@gmail.com</TextLink>!</p>
          </div>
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
            {beliTop5.map(({ name, link, area, cuisine, score }, i) => (
              <li key={name} className="flex items-center gap-4 py-2">
                <span className="w-4 flex-shrink-0 text-[16px] text-sub">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[16px] leading-snug text-ink">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center hover:underline">
                      {name} <ArrowUpRight className="ml-0.5 sm:ml-1 w-3 h-3" />
                    </a>
                  </p>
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

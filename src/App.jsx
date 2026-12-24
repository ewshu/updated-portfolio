import { ArrowUpRight } from "lucide-react"
import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Portfolio from './components/Portfolio'
import FilmsCarousel from './components/FilmsCarousel'
import './index.css'

// Data-driven content
const engineeringExperience = [
  { title: "Lila Sciences", subtitle: "Mechanical Engineer I", logo: "/logos/lila.jpeg", link: "https://www.lila.ai/", year: "2026–Present", bg: "#000000", logoCover: true, desc: "Helping build autonomous labs for life and physical sciences. Backed by General Catalyst and NVIDIA." },
  { title: "Flux Marine", subtitle: "Powertrain Engineering Intern", logo: "/logos/fluxmarine.png", link: "https://fluxmarine.com", year: "2025", bg: "#191919", desc: "Helped build the second generation of electric motors for boating, and ran dyno tests on the first." },
  { title: "Allegion", subtitle: "Electro-Mechanical Engineering Intern (R&D)", logo: "/logos/allegion.svg", link: "https://www.allegion.com", year: "2024", bg: "#ffffff", desc: "New product development on Schlage residential locks (NYSE: ALLE)." },
  { title: "Ecosystem Energy", subtitle: "Mechanical Engineering Intern", logo: "/logos/ee.png", link: "https://ecosystem-energy.com", year: "2023", bg: "#ffffff", desc: "Energy Conservation projects for Ohio State." },
  { title: "Engie", subtitle: "Project Engineering Intern", logo: "/logos/engielogo.png", link: "https://www.engie-na.com/", year: "2022-23", bg: "#ffffff", desc: "$300M Combined Heat & Power Plant (CHP) for Ohio State." },
]

const research = [
  { title: "Multi-functional Materials and Intelligent Design Lab", subtitle: "AI-Driven Topology Optimization", link: "https://mae.osu.edu/mmidl", year: "2025" },
  { title: "Gear and Power Transmission Laboratory", subtitle: "Polymer (torlon) gear properties", link: "https://mae.osu.edu/gearlab", year: "2023-24" },
]

const education = [
  { title: "The Ohio State University", subtitle: "Honors Mechanical Engineering, Bachelors", logo: "/logos/osulogo.png", link: "https://mae.osu.edu/", year: "2021-25", bg: "#f0f0f0" },
]

const otherExperience = [
  { title: "Welsh House Capital", subtitle: "Private Equity Analyst", logo: "/logos/welshhouse.png", link: "https://welshhouse.co", year: "2023-25", bg: "#ffffff", desc: "Only intern on a $25M search fund" },
  { title: "Our Future", subtitle: "Content Strategy (acq. Morning Brew)", logo: "/logos/morningbrew.png", link: "https://www.morningbrew.com/", year: "2022-23", bg: "#82A6C6", desc: "Generated 50M+ views for My First Million podcast." },
  { title: "Ohio State University", subtitle: "UTA for Statics & Mechanics of Materials", logo: "/logos/osulogo.png", link: "https://mae.osu.edu/", year: "2023-25", bg: "#f0f0f0", desc: "Taught core engineering principles to over 500 students across four semesters." },
];

function App() {
  const [expandedEngineering, setExpandedEngineering] = useState(null);
  const [expandedOther, setExpandedOther] = useState(null);

  return (
    <div className="bg-[hsl(45,30%,94%)] text-[hsl(0,0%,20%)] min-h-screen">
      <Header />

      <main className="container mx-auto max-w-3xl px-2 sm:px-4 pt-16 sm:pt-24 pb-4 md:pb-6">
        {/* About/Intro */}
        <section id="about" className="mb-6 sm:mb-8">
          <p className="text-[21px] font-medium leading-snug text-[#111] mb-3">Mechanical Engineer at Lila Sciences building autonomous labs.</p>
          <p className="mb-2 text-xs sm:text-sm md:text-base">You can find me on <a href="https://www.linkedin.com/in/eshwarpamula/" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">LinkedIn</a> or reach out at <a href="mailto:eshwar.pamula@gmail.com" className="underline hover:text-black">eshwar.pamula@gmail.com</a>.</p>
          <p className="mb-2 text-xs sm:text-sm md:text-base">To download a PDF of my portfolio, <a href="/logos/portfolio.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">click here</a>.</p>
        </section>

        <Portfolio />

        <SectionList
          id="work"
          title="Engineering Work Experience"
          resumeLink="/resume"
          items={engineeringExperience}
          expanded={expandedEngineering}
          setExpanded={setExpandedEngineering}
          isWork={true}
        />
        <div className="my-6 sm:my-8"></div>
        <SectionList
          id="other-work"
          title="Other Work Experience"
          items={otherExperience}
          expanded={expandedOther}
          setExpanded={setExpandedOther}
          isWork={true}
        />
        <div className="my-6 sm:my-8"></div>
        <SectionList id="research" title="Research" items={research} />
        <div className="my-6 sm:my-8"></div>
        <SectionList id="education" title="Education" items={education} />

        <FilmsCarousel />

        <Footer />
      </main>
    </div>
  )
}

function Project({ title, link, description }) {
  const isExternal = link.startsWith("http");

  return (
    <div className="space-y-1">
      <a
        href={link}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="font-medium hover:underline underline-offset-4 text-sm md:text-base"
      >
        {title}
        <ArrowUpRight className="inline ml-1 h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
      </a>
      <p className="text-xs md:text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

function Experience({ title, subtitle, logo, link, bg }) {
  const bgColor = logo ? bg : "#f8f8f8";

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <a href={link} target="_blank" rel="noopener noreferrer" className="w-5 h-5 sm:w-10 sm:h-10 rounded-md p-0.5 sm:p-1 flex items-center justify-center transition-all hover:brightness-90 border border-gray-200" style={{ backgroundColor: bgColor }}>
        {logo && <img src={logo} alt={title} className="w-3 h-3 sm:w-8 sm:h-8 object-contain" />}
      </a>
      <div>
        <p className="text-[9.5px] sm:text-base text-black font-medium">{title}</p>
        <p className="text-[9.5px] sm:text-sm text-gray-600">{subtitle}</p>
      </div>
    </div>
  )
}

function Research({ title, link, description }) {
  return (
    <div className="space-y-0.5 sm:space-y-1">
      <a href={link} target="_blank" rel="noopener noreferrer" className="font-medium text-black hover:underline underline-offset-4 text-[9.5px] sm:text-base">
        {title}
        <ArrowUpRight className="inline ml-0.5 sm:ml-1 h-2 w-2 sm:h-4 sm:w-4 text-gray-600" />
      </a>
      <p className="text-[9.5px] sm:text-sm text-gray-600">{description}</p>
    </div>
  )
}

// SectionList: clickable, hover, expandable for Work/Software Builds, dotted line under title
function SectionList({ id, title, items, resumeLink, expanded, setExpanded, isWork, className }) {
  return (
    <section id={id} className={`w-full py-2 ${className || ''}`}>
      <div className="flex items-center justify-between mb-0">
        <h2 className="section-heading">{title}</h2>
        {resumeLink && (
          <a href={resumeLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg text-[9.5px] sm:text-xs font-normal bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors border border-gray-200">
            <ArrowUpRight className="w-2 h-2 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" /> Resume
          </a>
        )}
      </div>
      <div className="border-t border-dotted border-gray-400 mb-0"></div>
      <ul className="divide-y divide-dashed divide-gray-300">
        {items.map((item, i) => {
          const isExpanded = expanded === i;
          const description = item.desc || item.description || "No description provided.";
          const isClickable = isWork;
          return (
            <li
              key={item.title}
              className={`flex flex-col transition-all duration-200 ${isClickable ? 'cursor-pointer' : ''}`}
              onClick={isClickable ? () => setExpanded(isExpanded ? null : i) : undefined}
            >
              <div
                className={`flex items-center justify-between px-0 py-0.5 sm:py-1 text-[9.5px] sm:text-sm w-full transition-all duration-200 ${isClickable && !isExpanded ? 'hover:bg-gray-200' : ''}`}
                style={{ minHeight: '28px' }}
              >
                <div className="flex items-center min-w-0 gap-1 sm:gap-2">
                  {item.logo && (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className={`w-4 h-4 sm:w-7 sm:h-7 rounded-md flex items-center justify-center border border-gray-200 transition-all hover:brightness-90 ${item.logoCover ? 'p-0 overflow-hidden' : 'p-0.5 sm:p-1'}`} style={{ backgroundColor: item.bg || '#fff' }} onClick={e => e.stopPropagation()}>
                      <img src={item.logo} alt={item.title} className={item.logoCover ? 'w-full h-full object-cover' : 'w-3 h-3 sm:w-5 sm:h-5 object-contain'} />
                    </a>
                  )}
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1 sm:gap-2 min-w-0">
                      {isWork ? (
                        <span className="section-list-item-title truncate text-[9.5px] sm:text-base">{item.title}</span>
                      ) : (
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="section-list-item-title truncate hover:underline inline-flex items-center text-[9.5px] sm:text-base" onClick={e => e.stopPropagation()}>
                          {item.title}
                          {item.link && <ArrowUpRight className="ml-0.5 sm:ml-1 w-2 h-2 sm:w-3 sm:h-3 inline" />}
                        </a>
                      )}
                      {item.subtitle && (
                        <span className="section-list-item-subtitle truncate ml-0.5 sm:ml-1 text-[9.5px] sm:text-sm">{item.subtitle}</span>
                      )}
                    </div>
                  </div>
                </div>
                {item.year && (
                  <span className="section-list-item-year ml-1 sm:ml-2 whitespace-nowrap text-[9.5px] sm:text-sm">{item.year}</span>
                )}
              </div>
              {isClickable && isExpanded && (
                <div className="w-full px-2 sm:px-3 py-1 sm:py-2 text-[9.5px] sm:text-sm text-gray-700" style={{ background: 'hsl(45,30%,94%)' }}>
                  {description}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default App

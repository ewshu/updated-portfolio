import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react"

// category: HW = hardware, SW = software.
// **Double asterisks** in highlight text mark the bold phrases.
// panelImages: photos fill their cell; CAD renders and diagrams use `contain` so nothing is cropped.
const portfolio = [
  {
    id: "lila-sciences",
    category: "HW",
    title: "Lila Sciences",
    subtitle: "Mechanical engineer, autonomous labs",
    image: "/logos/lila-fixture.png",
    imageClass: "portfolio-img-multiply",
    panelImages: [
      { src: "/logos/lila-fixture.png", alt: "CAD render of a multi-sample fixture, angled view", contain: true },
      { src: "/logos/lila-fixture-top.jpg", alt: "CAD render of the same fixture from above", contain: true },
    ],
    meta: "Mechanical Engineer I, 2026 – present",
    summary: "Helping build autonomous labs for life and physical sciences, backed by General Catalyst and NVIDIA.",
    note: "Some work isn’t shown because of NDA restrictions.",
    highlights: [
      { label: "Sputtering target swap", text: "Patent pending. An inert gas isolation system **eliminated a 2-day vacuum recovery** after every experiment." },
      { label: "Adaptive gripper", text: "Designed and tested for a 6-DOF Franka FR3 Duo arm running lab workflows." },
      { label: "Nanoindenter fixture", text: "Redesigned for automated pick and place. Exposure went from 0.8 to 1.5 mm, **pick +150%, place +220%, unit cost −54%.**" },
    ],
    link: "/lila-sciences",
  },
  {
    id: "flux-marine",
    category: "HW",
    title: "Flux Marine",
    subtitle: "Powertrain intern, electric boat motors",
    image: "/logos/fluxoutboard.png",
    panelImages: [
      { src: "/logos/jigisometric.png", alt: "CAD render of the stator shrink-fit jig", contain: true },
      { src: "/logos/boat3-web.jpg", alt: "Electric outboard boat passing a suspension bridge" },
    ],
    meta: "Powertrain Engineering Intern, 2025",
    summary: "Helped build the second generation of electric motors for boating, and ran dyno tests on the first.",
    note: "Some work isn’t shown because of NDA restrictions.",
    highlights: [
      { label: "Stator shrink-fit jig", text: "A rack-and-pinion arbor press on linear rails for a 190 °C housing, inside a 30–60 s window. **35% less time per stator, down from 60 s, under $500.**" },
      { label: "Motor build", text: "Segmented stator windings, assembly and potting, plus rotor magnets and carbon fiber wrap." },
      { label: "Test and production", text: "Ran dyno tests, built Gen 2 battery pack test fixtures, and made parts for the outboard line for Highfield and Scout boats." },
    ],
    link: "/flux-marine",
  },
  {
    id: "formula-buckeyes",
    category: "HW",
    title: "Formula Buckeyes",
    subtitle: "FSAE suspension design",
    image: "/logos/formula-buckeyes.png",
    panelImages: [
      { src: "/logos/fsae-arb.jpg", alt: "Machined anti-roll bar on a workbench" },
      { src: "/logos/fb6-web.jpg", alt: "Formula Buckeyes race car number 88 on track" },
    ],
    meta: "Suspension Engineer, 2022 – 2024",
    summary: "Two and a half years on Ohio State’s Formula SAE suspension team.",
    highlights: [
      { label: "Anti-roll bars", text: "Helped design adjustable front and rear ARBs, with three front inboard mounting positions to tune load transfer and anti-dive." },
      { label: "Mounts and hard points", text: "Designed and machined them on the mill and lathe for the control arms and sway bar." },
      { label: "Results", text: "**3rd overall at FSAE Michigan 2023,** the team’s best since 2001, then **1st overall in 2024.**" },
    ],
    link: "/formula-buckeyes",
  },
  {
    id: "allegion",
    category: "HW",
    title: "Allegion",
    subtitle: "R&D intern, electro-mechanical locks",
    image: "/logos/interconnect-design.png",
    panelImages: [
      { src: "/logos/allegionlock.jpg", alt: "Lock prototype on a door stand, thumbturn in the locked position" },
      { src: "/logos/allegionunlock.jpg", alt: "Lock prototype on a door stand, thumbturn in the unlocked position" },
      { src: "/logos/allegion-assembly.png", alt: "Labeled exploded view of the interconnect lock assembly", contain: true },
    ],
    meta: "Electro-Mechanical Engineering Intern (R&D), 2024",
    summary: "New product development on Schlage residential locks.",
    highlights: [
      { label: "The problem", text: "Homes with a mechanical deadbolt and an electronic touchpad lock need two separate actions to unlock." },
      { label: "Dual-cam interconnect", text: "Unlocking the electronic lock by code, card or phone also unlocks the deadbolt. Inside, **one pull of the lever unlocks both.**" },
      { label: "Products", text: "Apollo Interconnect slider for the Schlage B560F with indicator and the Schlage Encode." },
    ],
    link: "/allegion",
  },
  {
    id: "brushless-motor",
    category: "HW",
    title: "Brushless mini motor",
    subtitle: "First build from scratch",
    image: "/logos/miscproject1.png",
    panelImages: [
      { src: "/logos/motor-stator.jpg", alt: "Hand-wound copper stator held between two fingers" },
      { src: "/logos/minirotor-web.JPG", alt: "3D-printed rotor with magnets around the rim" },
      { src: "/logos/finalmotor-web.png", alt: "Finished brushless mini motor held in a hand", contain: true },
    ],
    meta: "Personal build",
    summary: "My first attempt at building a brushless DC motor from scratch.",
    highlights: [
      { label: "Parts", text: "MR95ZZ bearings, a threaded 5 mm shaft, 0.5 mm copper at 18 × 20 turns, and 10 × 5 × 2 mm magnets." },
      { label: "Build", text: "Wound the stator in a Y configuration, and rebuilt the rotor after too much epoxy on the first try." },
      { label: "Result", text: "It ran but needed a push to start, likely from print tolerances and magnet spacing. Next: a full-size axial flux motor." },
    ],
    link: "/miscellaneous-projects",
  },
  {
    id: "mini-keyboard",
    category: "HW",
    title: "5-key mini keyboard",
    subtitle: "Custom PCB, QMK firmware",
    image: "/logos/mini-keyboard.png",
    panelImages: [
      { src: "/logos/keyboard-photo.jpg", alt: "Finished mini keyboard with blue keycaps next to a laptop" },
      { src: "/logos/mini-keyboard.png", alt: "Render of the five-key mini keyboard with white keycaps", contain: true },
    ],
    meta: "Personal build",
    summary: "Space, Enter, Escape, Shift and Delete, taken from idea to finished product in my garage.",
    highlights: [
      { label: "Electronics", text: "Arduino Pro Micro (ATmega32U4) for native USB HID, a custom single-layer PCB, and USB-C with ESD protection." },
      { label: "Enclosure", text: "Five stacked 3 mm acrylic layers and PBT double-shot keycaps." },
      { label: "Firmware", text: "Modified QMK for custom key maps and macros." },
    ],
    link: "/mini-keyboard",
  },
  {
    id: "arduino",
    category: "HW",
    title: "Arduino projects",
    subtitle: "RFID door lock and Alexa blinds",
    image: "/logos/rfiddoorlock.png",
    panelImages: [
      { src: "/logos/rfiddoorlock.png", alt: "CAD render of the door lock gears and servo", contain: true },
      { src: "/logos/arduino-board.jpg", alt: "Arduino Nano wired up on a perfboard with its LEDs lit" },
      { src: "/logos/blinds4.jpg", alt: "Arduino Uno, breadboard and stepper motor for the smart blinds" },
    ],
    meta: "Smart home builds, 2024",
    summary: "An RFID door lock and Alexa-controlled blinds for my room.",
    highlights: [
      { label: "RFID door lock", text: "Replaces only the interior half of a Schlage deadbolt, using the original screws. A master card adds or removes cards in EEPROM." },
      { label: "Hardware", text: "Arduino Nano, MFRC522 reader, continuous-rotation servo, 3D-printed bracket, and a sleep mode for battery life." },
      { label: "Alexa blinds", text: "A NEMA 17 stepper turns the blinds, an ESP8266 connects them to Alexa, and an IR sensor tracks position." },
    ],
    link: "/arduino-projects",
  },
  {
    id: "four-bar",
    category: "SW",
    title: "Four-bar mechanism",
    subtitle: "Software, motion study",
    image: "/logos/4bar1.png",
    panelImages: [
      { src: "/logos/4bar1.png", alt: "CAD render of the four-bar linkage", contain: true },
      { src: "/logos/fourbar-velocity.jpg", alt: "Graph of the extension midpoint’s vertical velocity over time", contain: true },
    ],
    meta: "Motion study, 2023",
    summary: "Assembled a four-bar linkage and ran a motion study for torque, power and reaction forces.",
    highlights: [
      { label: "Result", text: "Peak vertical bearing forces of **0.35 N and 0.17 N,** used to check that the assembly holds up." },
    ],
    link: "/four-bar-motion",
  },
  {
    id: "sensors",
    category: "SW",
    title: "Sensor calibrations",
    subtitle: "Software, data analysis",
    image: "/logos/sensor.png",
    panelImages: [
      { src: "/logos/sensor.png", alt: "CAD render of a sensor circuit board", contain: true },
    ],
    meta: "Measurements and data analysis, 2023",
    summary: "Two measurement courses at Ohio State using an NI 9234 DAQ and LabVIEW.",
    highlights: [
      { label: "Sensors", text: "Thermocouples, a pressure transducer on a Wheatstone bridge, accelerometers, tachometers and Helmholtz resonators." },
      { label: "Projects", text: "PID control, an optical sensor for an automatic hand wash, and thermal modeling of a heat sink." },
    ],
    link: "/sensors",
    linkLabel: "Final reports",
  },
  {
    id: "pathfinder-robot",
    category: "SW",
    title: "Pathfinder robot",
    subtitle: "Software, A* path planning",
    image: "/logos/pathfinder-robot.png",
    panelImages: [
      { src: "/logos/pathfinder-robot.png", alt: "Six-wheeled delivery robot", contain: true },
    ],
    meta: "Team project, MATLAB, 2023",
    summary: "A model of a restaurant waiter robot that finds its way around the tables.",
    highlights: [
      { label: "Approach", text: "A* path planning on a grid map to avoid obstacles and find the shortest delivery route." },
    ],
    link: "/pathfinder-robot",
    linkLabel: "Report and demo video",
  },
  {
    id: "robot-arm",
    category: "HW",
    title: "Robot arm",
    subtitle: "6-DOF arm, in progress",
    image: "/logos/robotarm.png",
    panelImages: [
      { src: "/logos/robotarm.png", alt: "CAD render of a six-axis robot arm with a gripper", contain: true },
    ],
    meta: "Personal build, 2025, in progress",
    summary: "A six-axis robotic arm, currently in design.",
    highlights: [
      // TODO: replace with the real payload, reach and actuators
      { label: "Next", text: "[Payload, reach and actuators once they’re set.]" },
    ],
    link: "/robotarm",
  },
  {
    id: "rocket-landing",
    category: "SW",
    title: "Rocket landing optimization",
    subtitle: "Software, trajectory simulation",
    image: "/logos/rocket-optimization.png",
    panelImages: [
      { src: "/logos/rocket-optimization.png", alt: "Starship rocket standing upright", contain: true },
      { src: "/logos/rocketrajectory.webp", alt: "Sketch of a straight path next to a winding path to the same target" },
    ],
    meta: "Software build, 2025",
    summary: "A 2D simulation of Starship’s belly-flop to vertical landing, built from first principles.",
    highlights: [
      { label: "Model", text: "Physics-based flight dynamics with no empirical data, recreating the flip-and-burn landing." },
      { label: "Optimization", text: "A cost function that balances engine effort against stability to pick the landing path." },
    ],
    link: "/rocket-optimization",
  },
  {
    id: "topology-optimization",
    category: "SW",
    title: "AI-driven topology optimization",
    subtitle: "Research, machine learning",
    image: "/logos/topology.png",
    imageClass: "portfolio-img-multiply portfolio-img-pixelated",
    panelImages: [
      { src: "/logos/topology.png", alt: "Pixelated topology-optimized beam shape", contain: true, pixelated: true },
    ],
    meta: "Undergraduate research, 2025",
    summary: "Machine learning that turns organic topology-optimized shapes into simple, buildable geometry.",
    highlights: [
      { label: "Data", text: "Generated cantilever and MBB beam datasets with TopOpt across mesh sizes, volume fractions and penalties." },
      { label: "Pipeline", text: "Thresholding, cleanup, edge detection and skeletonization to pull out each design’s structure." },
      { label: "Model", text: "Detects L, T, X and Y junctions with high precision, so designs can be rebuilt from fixed-thickness members." },
    ],
  },
]

const filters = [
  { label: "All", category: null },
  { label: "Hardware", category: "HW" },
  { label: "Software", category: "SW" },
]

function RichText({ text }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold text-[#1F1F1F]">{part}</strong> : part
  )
}

// Images fill a two-column grid that stretches to the text's height. They are
// absolutely positioned, so they never make the panel taller.
function PanelImages({ images }) {
  // 1 or 2 images: full-width rows. 3: two on top, one across the bottom. 4: 2 x 2.
  const isWide = (i) => images.length <= 2 || (images.length === 3 && i === 2)
  return (
    <div className="grid grid-cols-2 auto-rows-fr gap-2 min-h-[320px] max-[760px]:min-h-0 max-[760px]:h-[240px]">
      {images.map((image, i) => (
        <div key={image.src} className={`relative rounded-[8px] overflow-hidden border border-[#E2DED2] bg-white ${isWide(i) ? "col-span-2" : ""}`}>
          <img
            src={image.src}
            alt={image.alt}
            className={`absolute inset-0 w-full h-full ${image.contain ? "object-contain" : "object-cover"} ${image.pixelated ? "portfolio-img-pixelated" : ""}`}
          />
        </div>
      ))}
    </div>
  )
}

function Panel({ item, onClose }) {
  return (
    <div
      id={`panel-${item.id}`}
      role="region"
      aria-labelledby={`panel-title-${item.id}`}
      className="col-span-full grid grid-cols-[280px_minmax(0,1fr)] max-[760px]:grid-cols-1 gap-8 items-stretch p-6 bg-[#FBFAF6] border border-[#E2DED2] rounded-[12px]"
    >
      <PanelImages images={item.panelImages} />
      <div className="min-w-0">
        <h3 id={`panel-title-${item.id}`} className="text-[26px] leading-tight font-normal text-[#1F1F1F]" style={{ fontFamily: "'Instrument Serif', 'Times New Roman', serif" }}>{item.title}</h3>
        <p className="text-[14px] text-[#5F646D]">{item.meta}</p>
        <p className="mt-3 text-[15.5px] leading-[1.6]">{item.summary}</p>
        {item.note && <p className="mt-2 text-[13px] italic text-[#5F646D]">{item.note}</p>}
        <dl className="mt-4">
          {item.highlights.map(({ label, text }) => (
            <div key={label} className="flex flex-wrap gap-x-4 gap-y-1 py-[10px] border-t border-dotted border-[#9EA3AE] text-[14.5px]">
              <dt className="w-[160px] font-semibold">{label}</dt>
              <dd className="min-w-0 text-[#4E5562]" style={{ flex: "1 1 180px" }}><RichText text={text} /></dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-[14.5px]">
          {item.link && (
            <a href={item.link} className="inline-flex items-center min-h-[44px] font-medium underline underline-offset-4 hover:text-black">
              {item.linkLabel || "Full write-up"} ↗
            </a>
          )}
          <button type="button" onClick={onClose} className="min-h-[44px] px-4 border border-[#C9C5BA] rounded-[8px] hover:bg-gray-200 transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

function Portfolio() {
  const [category, setCategory] = useState(null)
  const [openId, setOpenId] = useState(null)
  const sectionRef = useRef(null)
  const tileRefs = useRef({})
  const anchor = useRef(null)

  // /#projects from another page: the section doesn't exist until React renders.
  // Skip refresh and back/forward, where the browser restores the scroll position.
  useEffect(() => {
    const isNewVisit = performance.getEntriesByType("navigation")[0]?.type === "navigate"
    if (isNewVisit && window.location.hash === "#projects") {
      sectionRef.current.scrollIntoView({ behavior: "instant" })
    }
  }, [])

  // Closing a panel above the clicked tile would shift the page, so keep the tile where it was
  useLayoutEffect(() => {
    if (!anchor.current) return
    const { tile, top } = anchor.current
    anchor.current = null
    window.scrollBy({ top: tile.getBoundingClientRect().top - top, behavior: "instant" })
  }, [openId])

  const toggle = (id) => {
    const tile = tileRefs.current[id]
    anchor.current = { tile, top: tile.getBoundingClientRect().top }
    setOpenId(openId === id ? null : id)
  }

  const close = (id) => {
    setOpenId(null)
    tileRefs.current[id].focus()
  }

  const visible = portfolio.filter((item) => !category || item.category === category)

  return (
    <section id="projects" ref={sectionRef} className="mb-6 sm:mb-8 scroll-mt-16 sm:scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h2 className="section-heading">Engineering Portfolio</h2>
        <div className="flex gap-2">
          {filters.map((filter) => {
            const selected = filter.category === category
            return (
              <button
                key={filter.label}
                type="button"
                aria-pressed={selected}
                onClick={() => setCategory(filter.category)}
                className={`rounded-full border border-[#C9C5BA] px-[14px] py-[8px] text-[14px] leading-tight transition-colors ${selected ? "bg-[#333] text-[#F4F2EC]" : "bg-transparent text-[#333]"}`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      </div>
      <div className="border-t border-dotted border-gray-400 mb-3 sm:mb-4"></div>
      <div className="grid grid-cols-3 max-[760px]:grid-cols-2 gap-3 sm:gap-4 md:gap-6" style={{ gridAutoFlow: "row dense" }}>
        {visible.map((item) => {
          const isOpen = item.id === openId
          return (
            <Fragment key={item.id}>
              <button
                type="button"
                ref={(el) => { tileRefs.current[item.id] = el }}
                aria-expanded={isOpen}
                aria-controls={`panel-${item.id}`}
                onClick={() => toggle(item.id)}
                className="portfolio-tile flex flex-col items-center min-w-0 text-center scroll-mt-16 sm:scroll-mt-24"
              >
                <img src={item.image} alt="" className={`portfolio-img w-full h-[180px] object-contain ${item.imageClass || ""}`} />
                <span className={`mt-2 text-[16px] font-medium text-black ${isOpen ? "underline decoration-dotted underline-offset-4" : ""}`}>{item.title}</span>
                <span className="text-[14px] text-[#5F646D]">{item.subtitle}</span>
              </button>
              {isOpen && <Panel item={item} onClose={() => close(item.id)} />}
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}

export default Portfolio

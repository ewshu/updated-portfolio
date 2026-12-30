import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import Header from "../components/Header"

const serif = { fontFamily: "'Instrument Serif', 'Times New Roman', serif" }
const inter = { fontFamily: "'Inter', Arial, sans-serif" }

const pageLinks = [
  { label: "Inert gas target swap", href: "#target-swap" },
  { label: "Inconel substrate fixtures", href: "#inconel-fixtures" },
  { label: "Nanoindenter fixture", href: "#nanoindenter" },
  { label: "Other projects at Lila", href: "#other-projects" },
]

// A titled section with a dotted line above it
function Project({ id, title, tag, children }) {
  return (
    <section id={id} className="mt-10 pt-10 border-t border-dotted border-rule">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="mb-0 text-[28px] max-[760px]:text-[24px] leading-tight font-normal text-ink" style={serif}>{title}</h2>
        {tag && <span className="whitespace-nowrap rounded-full border border-line px-[10px] py-[2px] text-[12px] text-sub">{tag}</span>}
      </div>
      <div className="mt-5 space-y-6 max-w-[42em] text-[16px] max-[760px]:text-[15px] leading-[1.65] text-text">
        {children}
      </div>
    </section>
  )
}

// Problem, What I did or Result. `boxed` sets the Result apart for anyone skimming.
function Block({ label, boxed = false, children }) {
  return (
    <div className={boxed ? "bg-panel border border-line rounded-[10px] px-4 py-[14px]" : ""}>
      <h3 className="small-heading mb-[6px]">{label}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

function Bullets({ children }) {
  return <ul className="list-disc pl-5 space-y-2">{children}</ul>
}

function Name({ children }) {
  return <strong className="font-semibold text-ink">{children}</strong>
}

function LilaSciences() {
  return (
    <div className="min-h-screen bg-paper text-text">
      <Header wide />

      <div className="container mx-auto px-4 max-[760px]:px-7 py-6 md:py-8">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-5">
          <header className="space-y-2 md:space-y-3">
            <h1 className="text-2xl md:text-4xl font-bold text-ink">Lila Sciences</h1>
            <p className="text-sm md:text-base text-sub">Mechanical Engineer I | 2026 – present</p>
          </header>

          {/* Overview Section */}
          <section className="space-y-4 md:space-y-5">
            <div className="space-y-3 md:space-y-4 text-sm md:text-base text-text">
              <p>
                <em>Due to NDA restrictions, I cannot share images or disclose all technical projects or proprietary information from my work at Lila Sciences.</em>
              </p>
            </div>
          </section>

          {/* Write-up */}
          <div style={inter}>
            <p className="max-w-[42em] text-[16px] leading-[1.65] text-text">Lila is building autonomous labs for life and physical sciences, backed by General Catalyst and NVIDIA. I design the hardware that lets robots and instruments run experiments without a person in the loop. Three of my projects are below, followed by a few others.</p>

            <nav aria-label="On this page" className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[14px] text-sub">
              <span>On this page</span>
              {pageLinks.map(({ label, href }) => (
                <a key={href} href={href} className="underline decoration-dotted underline-offset-4 hover:text-ink">{label}</a>
              ))}
            </nav>

            <Project id="target-swap" title="Inert Gas Target Swap System" tag="Patent pending">
              <Block label="Problem">
                <p>Every sputtering target change on the AJA PVD tool meant breaking vacuum. The chamber was opened to air, then had to go through a full pump-down and bake-out before experiments could resume. That cost about 2 days of downtime per swap, and swaps were frequent enough to choke the vacuum synthesis workflow. There was no way to change a target without contaminating the chamber.</p>
              </Block>
              <Block label="What I did">
                <p>I designed a glove-bag-style flexible enclosure that seals around the chamber’s dome-to-base interface. It creates an inert pocket, so targets can be swapped without ever venting the main chamber to air.</p>
                <Bullets>
                  <li>Split the enclosure into three zones: flexible top and bottom sections that stretch through 14+ inches of dome-lift travel, and a rigid middle band that carries sealed gloves and an antechamber.</li>
                  <li>Sized the antechamber to hold all 6 targets at once without stacking, so a full change takes one intervention, about 1.5 hours for 6 targets.</li>
                  <li>Chose materials that survive chamber surfaces at about 90 °C, which ruled out standard TPU and PVC, and specified a gas-tight welded zipper seal. Nothing attaches to the vacuum sealing surfaces.</li>
                  <li>Defined two inert gas modes: pump-and-backfill (preferred, fastest recovery) and purge-only as a fallback. Wrote the validation plan: leak checks, dome-lift deformation testing, and confirming recovery to base pressure.</li>
                  <li>Ran requirements with the experimental team (operating conditions and acceptance criteria) and EH&S (purging, venting and solvent handling), and designed it to adapt to other vendors’ sputter tools, not just the AJA.</li>
                </Bullets>
              </Block>
              <Block label="Result" boxed>
                <p>The 2-day vacuum recovery after every swap is gone. The chamber now recovers to the low 10⁻⁹ Torr range overnight instead of needing a multi-day re-bake. The design passed a formal preliminary design review (PDR) and is patent pending. It bridges the gap until in-situ robotic target changes are ready, and it will still cover manual maintenance that automation can’t.</p>
              </Block>
            </Project>

            <Project id="inconel-fixtures" title="Inconel Substrate Fixtures for Vacuum Synthesis (20 × 20 mm)">
              <Block label="Problem">
                <p>Sample-handling fixtures were the bottleneck of the autonomous lab, with three failures stacking up:</p>
                <Bullets>
                  <li>Picks touched the top of the sample, contaminating it and releasing unreliably. Dropped samples “pancaked” onto the samples below, damaging both.</li>
                  <li>The tolerance stack didn’t close. Sample, gripper, robot and destination errors added up to −0.25 mm of worst-case margin, so correct placement was never geometrically guaranteed.</li>
                  <li>Samples didn’t seat flat, and insertion had to be taught by eye to about 0.01 mm.</li>
                </Bullets>
              </Block>
              <Block label="What I did">
                <p>I led fixture standardization for vacuum synthesis and the development of the Inconel substrate fixture architecture, built around pin-based datums and GD&T.</p>
                <Bullets>
                  <li>Designed a standard locating architecture: edge-only locating with no top-surface contact, a parallel-jaw edge grip, Ø3 mm end-effector holes and Ø6 mm fixture datums. Pins locate the robot instead of a taught pose, which relaxed the teach requirement from about 0.01 mm to 0.25 mm.</li>
                  <li>Rebuilt the lead-in geometry, the one tolerance term the fixture controls, with bullet-nose pins and lead-in chamfers. That took the stack from −0.25 mm to +0.2 mm of margin.</li>
                  <li>Added poka-yoke orientation (an asymmetric Ø10 mm notch so a mis-clocked fixture can’t be loaded), corner reliefs, and an SBS-footprint envelope so fixtures reuse grip behavior already validated on the Franka arms.</li>
                  <li>Standardized the 23.5 mm pitch, pocket fit and locating features across every new fixture, so one robot teach serves all deposition and analysis tools, including the Korvus, the AJA and the characterization nests.</li>
                  <li>Traded fixture density for reliability where needed (for example, analysis fixtures went from 4 × 4 to 3 × 3) and documented that trade as a design principle.</li>
                </Bullets>
              </Block>
              <Block label="Result" boxed>
                <p>The fixture family reached 99.9% robotic pick-and-place reliability at 99.9% confidence, with no top-surface contact and no edge damage. The standard is now the approved basis of design for every new sample-handling fixture in the lab. Any deviation needs sign-off and full re-validation against the 99.9% target.</p>
              </Block>
            </Project>

            <Project id="nanoindenter" title="Nanoindenter Fixture Redesign">
              <Block label="Problem">
                <p>The original Bruker work-holding fixture was designed for hands, not a robot.</p>
                <Bullets>
                  <li>The sample slots had ±0.27 mm of play in X and ±0.42 mm in Y, with only a 0.075 mm lead-in on 1.5 mm pins, so an offset sample had nothing to guide it in.</li>
                  <li>Only 0.8 mm of each calibration sample was exposed.</li>
                  <li>The 8 samples and 2 calibration samples didn’t fit inside the indenter’s 88.5 × 44.5 mm test area.</li>
                  <li>The suction cup had a 3 mm band, with no margin before it hit the edge or the test zone.</li>
                </Bullets>
              </Block>
              <Block label="What I did">
                <p>I rebuilt the fixture around a worst-case tolerance stack-up, picking at MMC and placing at LMC across every fixture combination.</p>
                <Bullets>
                  <li>Specified larger 1.6 mm tapered pins with a 0.493 mm conical lead-in, about 6.5× the original, and ISO P7/h6 press fits. Tightened clearance to ±0.15 mm in both axes.</li>
                  <li>Lengthened the calibration cavity to expose more of each sample, and made it shallower (1.5 → 1.0 mm) so the indenter head can’t collide. Re-packed the layout so all 10 samples sit inside the test area.</li>
                  <li>Agreed on a wider suction band with the science team (3.0 → 3.8 mm) for pick margin, and replaced the missing side plug with an M4 sealing bolt sized for the 18.7 kPa vacuum.</li>
                </Bullets>
              </Block>
              <Block label="Result" boxed>
                <p>Calibration sample exposure rose from 0.8 mm to about 1.5 mm, automated pick reliability improved by 150% and place reliability by 220%, and unit cost dropped about 54%. The design is documented so the next engineer can validate reliability without re-deriving the analysis.</p>
              </Block>
            </Project>

            <Project id="other-projects" title="Other projects at Lila">
              <Bullets>
                <li><Name>Z-θ in-situ target-swap arm:</Name> a concept for a Z + θ transfer arm with a cartridge puck system and a garage chamber, to swap targets inside UHV without venting. Used a DFMEA to choose UHV-compatible lubricant and hardware, the cartridge architecture and the transfer mechanism, and compared central-rotation and port-mounted boom concepts.</li>
                <li><Name>Adaptive gripper for the Franka FR3 Duo:</Name> designed and tested a gripper for 6-DOF lab workflows that supports the edge-grip, pin-locate pick architecture.</li>
                <li><Name>Autonomous lab chassis standardization:</Name> led mechanical standardization of Lila’s chassis platform for 24/7 large-scale labs, covering mounting interfaces, robot infrastructure and GD&T tolerance stack-ups, so labs can be deployed quickly and uniformly.</li>
              </Bullets>
            </Project>
          </div>

          {/* Bottom Navigation */}
          <div className="pt-6 md:pt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm md:text-base text-text hover:text-ink transition-colors underline underline-offset-4 font-medium"
            >
              <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
              Back to Portfolio
            </Link>
          </div>

          {/* Copyright Footer */}
          <div className="text-center text-sm text-sub mt-8 md:mt-12">
            © 2026 Eshwar Pamula
          </div>
        </div>
      </div>
    </div>
  )
}

export default LilaSciences

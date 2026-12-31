import { Block, Bullets, ImageGrid, Name, Project, WriteUp } from "../components/WriteUp"

const pageLinks = [
  { label: "Shrink-fit jig", href: "#shrink-fit" },
  { label: "Stator clamping", href: "#stator-clamping" },
  { label: "Dynamometer testing", href: "#dyno" },
  { label: "Other work at Flux", href: "#other-flux" },
  { label: "Pictures from the water", href: "#water" },
]

const jigRenders = [
  { src: "/logos/jigisometric.png", width: 492, height: 508, alt: "CAD render of the full jig: an aluminum extrusion frame around a stator housing", caption: "Jig assembly, isometric" },
  { src: "/logos/jigback.png", width: 472, height: 529, alt: "CAD render of the jig from behind, with the press plate resting on the stator", caption: "Jig, back view" },
  { src: "/logos/guiderail.png", width: 516, height: 483, alt: "CAD render of the vertical gear rack passing through its housing and bearings", caption: "Vertical guide rail and crossbeam" },
]

const jigPhotos = [
  { src: "/logos/shrinkfitcomplete.JPG", width: 3024, height: 4032, alt: "Finished jig on a workbench, with its press handle and aluminum base plate", caption: "Completed jig" },
  { src: "/logos/shrinkfitcomplete2.JPG", width: 3024, height: 4032, alt: "Finished jig with a segmented stator sitting in the motor housing below the press plate", caption: "Completed jig" },
]

const boatPhotos = [
  { src: "/logos/boat1.jpg", width: 3024, height: 4032, alt: "Person at the helm of a boat, seen from behind, with a suspension bridge ahead" },
  { src: "/logos/boat2.jpg", width: 3024, height: 4032, alt: "Boat with a digital helm display docked at a marina" },
  { src: "/logos/boat3.jpg", width: 1170, height: 769, alt: "Electric outboard boat passing a suspension bridge" },
  { src: "/logos/boat4.jpg", width: 1170, height: 1108, alt: "Outboard boat on open water with a mountain behind it" },
]

function FluxMarine() {
  return (
    <WriteUp
      title="Flux Marine"
      subtitle="Powertrain Engineering | Summer 2025"
      note="Note: Due to NDA restrictions, I cannot disclose all technical details or proprietary information from my work at Flux."
      intro="Flux Marine builds electric outboard motors. I spent summer 2025, an 8-week internship, on the powertrain team, working on the in-house R&D motor and the tooling used to build it."
      links={pageLinks}
    >
      <Project id="shrink-fit" title="Stator Shrink-Fit Assembly Jig">
        <Block label="Problem">
          <Bullets>
            <li>Manual stator insertion into the motor housing was inconsistent and hard to align.</li>
            <li>The housing is heated to 190 °C, which leaves only a 30–60 second window to seat the stator before the fit closes up.</li>
            <li>Every stator segment had to seat flush, the same way, every time.</li>
          </Bullets>
        </Block>
        <Block label="What I did">
          <p>I designed and built the first-generation fixture: a fixture-guided arbor press. It was built around three requirements: precise alignment and positioning, controlled axial pressing force, and fast, repeatable assembly.</p>
          <Bullets>
            <li>Structural frame: 40-series aluminum extrusion for a rigid, modular frame, with every fastener torqued to 20 N·m. Extrusion kept it easy to modify and the total fixture cost under $500.</li>
            <li>Controlled pressing: a rack and pinion for fast manual actuation inside the 30–60 s window, linear rails and bearings that keep the press plate moving straight down, and a quick-release so the clamp comes off before final insertion.</li>
            <li>Thermal interface: a high-temperature silicone sheet between the 190 °C housing and the aluminum base, so heat doesn’t soak into the fixture. I validated the material experimentally at operating temperature.</li>
            <li>Three main assemblies: the base plate, the vertical guide rail and the push mechanism (gear rack, pinion, bearings, 3D-printed housing, handle mount, machined guide-rail holders, linear bearings and an 80/20 crossbeam).</li>
            <li>Validated the design through CAD reviews, assembly checks and manufacturing feedback, and folded in changes for stability, alignment and operator use.</li>
          </Bullets>
        </Block>
        <ImageGrid images={jigRenders} />
        <Block label="Result" boxed>
          <Bullets>
            <li>Assembly time dropped from 60 s to 33 s per stator, about 45% faster.</li>
            <li>A fixture-guided process replaced manual insertion, so stator positioning is repeatable.</li>
            <li>It cost under $500 and was delivered ahead of the next motor-build deadline.</li>
          </Bullets>
        </Block>
        <ImageGrid images={jigPhotos} />
      </Project>

      <Project id="stator-clamping" title="Segmented Stator Core Clamping System">
        <Block label="Problem">
          <p>The segmented stator core pieces could shift while being assembled into the hot housing, so each segment had to be held in exact position at high temperature.</p>
        </Block>
        <Block label="What I did">
          <p>I created a clamping system that combines 3D-printed positioning fixtures with metal rings that sit on the heated motor housing, so each segment is placed accurately even at that temperature.</p>
        </Block>
        <Block label="Result" boxed>
          <p>Consistent segment alignment, with no segment movement during assembly.</p>
        </Block>
      </Project>

      <Project id="dyno" title="Dynamometer Testing">
        <Block label="Problem">
          <p>Prototype and existing electric outboard motors needed test data to validate design parameters before the next motor build.</p>
        </Block>
        <Block label="What I did">
          <Bullets>
            <li>Ran validation tests on prototype and existing motors using the in-house dynamometer.</li>
            <li>Collected data for thermal performance, efficiency mapping and durability.</li>
          </Bullets>
        </Block>
        <Block label="Result" boxed>
          <p>The data validated design parameters and fed into future motor development. Testing data and setup details are available on request, within NDA limits.</p>
        </Block>
      </Project>

      <Project id="other-flux" title="Other work at Flux">
        <Bullets>
          <li><Name>R&D motor build:</Name> helped build the stator (segmented windings, assembly and potting) and the rotor (magnet assembly and carbon fiber wrap) for the motor built in house.</li>
          <li><Name>Battery pack test fixtures:</Name> helped design and build fixtures for testing the updated battery packs for the Gen 2 outboard.</li>
          <li><Name>Assembly line parts:</Name> designed and built parts for the outboard assembly line for Highfield and Scout boats.</li>
        </Bullets>
      </Project>

      <Project id="water" title="Pictures from the water">
        <ImageGrid images={boatPhotos} />
      </Project>
    </WriteUp>
  )
}

export default FluxMarine

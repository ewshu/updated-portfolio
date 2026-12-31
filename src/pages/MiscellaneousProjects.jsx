import { Block, ImageGrid, Project, WriteUp } from "../components/WriteUp"

const pageLinks = [
  { label: "Bill of materials", href: "#materials" },
  { label: "Design", href: "#design" },
  { label: "Building the rotor", href: "#rotor" },
  { label: "Building the stator", href: "#stator" },
  { label: "Final result", href: "#result" },
]

const design = [
  { src: "/logos/shaft.jpg", width: 1580, height: 780, alt: "CAD render of the assembled motor with its shaft" },
  { src: "/logos/motorassembled.jpg", width: 1580, height: 780, alt: "Exploded CAD view of the motor parts along the shaft" },
]

const rotor = [
  { src: "/logos/minirotor1.JPG", width: 2104, height: 2293, alt: "3D-printed rotor before the magnets were added" },
  { src: "/logos/minirotor.JPG", width: 2120, height: 1869, alt: "3D-printed rotor with magnets around the rim" },
]

const stator = [
  { src: "/logos/ministator2.png", width: 586, height: 471, alt: "Close-up of the stator with its copper windings" },
  { src: "/logos/wiring.png", width: 492, height: 508, alt: "Winding diagram for the three phases in a Y configuration", tall: true },
  { src: "/logos/ministator.png", width: 1920, height: 908, alt: "Hand-wound copper stator held between two fingers" },
]

const finishedMotor = [
  { src: "/logos/finalmotor.png", width: 1920, height: 737, alt: "Finished brushless mini motor held in a hand" },
]

const runningVideo = [
  { src: "/logos/motorrunning.mov", width: 1474, height: 918, alt: "Video of the finished motor running", videoProps: { controls: true, poster: "/logos/finalmotor.png" } },
]

function BrushlessMiniMotor() {
  return (
    <WriteUp title="Brushless Mini Motor" subtitle="First build from scratch" links={pageLinks}>
      <Project id="materials" title="Bill of Materials">
        <ol className="list-decimal pl-5 space-y-2">
          <li>5mm diameter metal rod.</li>
          <li>M5 Die (for threading)</li>
          <li>4 x MR95ZZ bearings (9 x 5 x 3 mm)</li>
          <li>4 x M3 brass inserts</li>
          <li>4 x M3 screws</li>
          <li>0.5mm copper wire (enough length for 18 x 20 turns)</li>
          <li>Magnets (10 x 5 x 2 mm)</li>
        </ol>
      </Project>

      <Project id="design" title="Design">
        <ImageGrid images={design} />
      </Project>

      <Project id="rotor" title="Building the Rotor">
        <p>Alternate between North and South Poles on each of the magnet within the rotor. I used JB Weld epoxy to keep the magnets firm in place.</p>
        <p>Ended up using too much epoxy for the first build and failed to remove excess and had to rebuild the rotor.</p>
        <ImageGrid images={rotor} />
      </Project>

      <Project id="stator" title="Building the Stator">
        <p>All coils must be wound in the same direction at every third slot. I used a Y configuration for winding.</p>
        <p>The three ends should be connected to each other and beginning to the ESC.</p>
        <ImageGrid images={stator} />
      </Project>

      <Project id="result" title="Final Result">
        <Block label="Result" boxed>
          <p>The motor did run but needed a slight push at the start which I believe to be as a result of the 3D print and/or the magnets having too much of a separation within the rotor.</p>
        </Block>
        <ImageGrid images={finishedMotor} />
        <Block label="Final Running Video">
          <ImageGrid images={runningVideo} />
        </Block>
      </Project>
    </WriteUp>
  )
}

export default BrushlessMiniMotor

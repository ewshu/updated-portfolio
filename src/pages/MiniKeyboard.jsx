import { Block, ImageGrid, Project, WriteUp } from "../components/WriteUp"

const pageLinks = [
  { label: "Ideation", href: "#ideation" },
  { label: "Components", href: "#components" },
  { label: "Fabrication process", href: "#fabrication" },
  { label: "Final product", href: "#final-product" },
]

const demo = [
  { src: "/logos/keyboard.gif", width: 480, height: 270, alt: "Mini keyboard being used with a computer" },
]

const photos = [
  { src: "/logos/keyboard1.jpg", width: 2500, height: 2500, alt: "Finished mini keyboard with blue keycaps next to a laptop" },
  { src: "/logos/keyboard3.jpeg", width: 750, height: 1124, alt: "Mini keyboard on a white desk beside a laptop" },
]

function MiniKeyboard() {
  return (
    <WriteUp
      title="5-Key Mini Keyboard"
      subtitle="Custom Keyboard Design and Fabrication | Personal Project"
      intro="I took up this personal project in my garage from ideation to production after coming across a similar concept on Amazon. The idea was to make a mini keyboard with 5 of my most frequently used keys: Space, Enter, Escape, Shift, and Delete."
      links={pageLinks}
    >
      <Project id="ideation" title="Ideation">
        <p>I wanted to have one long row with 5 keys, so the case design would be a stacked acrylic concept that would house the PCB and Arduino that would connect to the standard MX Cherry-style keyboard switches.</p>
      </Project>

      <Project id="components" title="Components">
        <p>The keyboard uses an Arduino Pro Micro (ATmega32U4) microcontroller which natively supports USB HID functionality, making it ideal for keyboard applications. For the switches, I selected Gateron Brown tactile mechanical switches with a 45g actuation force, providing a satisfying typing experience without being too loud.</p>
        <p>The keycaps are custom PBT double-shot with side-printed legends for durability and a premium feel. The case consists of a 5-layer stacked acrylic design (3mm thickness per layer) which provides structural integrity while showcasing the internal components.</p>
        <p>To connect everything, I designed a custom single-layer PCB with through-hole components, and added a USB-C port with ESD protection circuit for modern connectivity. The firmware is a modified version of QMK, allowing for custom key mapping and macros.</p>
      </Project>

      <Project id="fabrication" title="Fabrication Process">
        <p>I began by designing the PCB layout using KiCad, carefully optimizing the trace routing for this compact form factor. The case was designed in Fusion 360 with precise measurements to ensure the switches would mount properly and align with the PCB.</p>
        <p>I laser-cut the acrylic layers with 0.1mm tolerance for perfect alignment between layers. All components were hand-soldered, including diodes and controller pins, which required steady hands and careful attention to detail. The programming of the Arduino involved creating custom firmware with key macros and layer functionality.</p>
        <p>Final assembly used brass standoffs and screws to hold the acrylic layers together, providing a durable yet visually appealing finished product.</p>
      </Project>

      <Project id="final-product" title="Final Product">
        <Block label="Result" boxed>
          <p>The result is a compact, portable solution for my most frequently used keys, which can be reprogrammed for different applications like video editing, gaming, or general productivity.</p>
        </Block>
        <ImageGrid images={demo} />
        <ImageGrid images={photos} />
      </Project>
    </WriteUp>
  )
}

export default MiniKeyboard

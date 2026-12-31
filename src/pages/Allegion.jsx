import { Block, Bullets, ImageGrid, Name, Project, WriteUp } from "../components/WriteUp"

const pageLinks = [
  { label: "Project scope", href: "#scope" },
  { label: "Interconnect system", href: "#interconnect" },
]

const lockStates = [
  { src: "/logos/allegionunlock.jpg", width: 281, height: 376, alt: "Lock prototype on a door stand in the locked position", caption: "Locked Position" },
  { src: "/logos/allegionlock.jpg", width: 284, height: 379, alt: "Lock prototype on a door stand in the unlocked position", caption: "Unlocked Position" },
]

const explodedAssembly = [
  { src: "/logos/allegionassembly.png", width: 667, height: 374, alt: "Labeled exploded view of the interconnect lock assembly" },
]

const mechanism = [
  { src: "/logos/interconnect-design.png", width: 299, height: 840, alt: "CAD render of the interconnect slider mechanism" },
  { src: "/logos/allegionworking.mp4", width: 720, height: 1280, alt: "Video of the interconnect mechanism working" },
]

function Allegion() {
  return (
    <WriteUp
      title="Interconnect Design @ Allegion"
      subtitle="R&D Mechanical Engineering Internship | Summer 2024"
      intro="As a part of my summer internship as a mechanical engineering intern at Allegion, I was tasked to develop a series of lock integration solutions (mechanical and electronic) and develop a new Apollo Interconnect Slider Asset."
      links={pageLinks}
    >
      <Project id="scope" title="Project Scope">
        <Block label="Worked on Two New Products">
          <ol className="list-decimal pl-5 space-y-2">
            <li>Schlage B560F with Indicator and IC Slider Asset</li>
            <li>Schlage Encode and IC Slider Asset</li>
          </ol>
          <p>These products are on the roadmap for Residential New Product Development for <Name>2025</Name>.</p>
        </Block>
      </Project>

      <Project id="interconnect" title="Interconnect System">
        <Block label="The Challenge">
          <p>Design an interconnect system that would solve a frustration in residential security: the disconnect between traditional mechanical door locks and modern electronic touchpad locks.</p>
          <p>Traditionally, homeowners have had to operate two separate locking mechanisms: the standard mechanical deadbolt that comes with their home, and an additional electronic touchpad lock they might install later. This creates a cumbersome experience, requiring users to operate two different locks.</p>
        </Block>
        <Block label="Proposed Solution">
          <Bullets>
            <li><Name>From outside the home:</Name> When the electronic lock is unlocked via code, card, or smartphone, the mechanism simultaneously unlocks the traditional deadbolt.</li>
            <li><Name>From inside the home:</Name> A single action of pulling down the interior lever unlocks both the electronic and mechanical locks together.</li>
          </Bullets>
          <p>The double-CAM design was critical to enabling smooth, reliable mechanical transfer between the two lock types, creating a single security solution.</p>
        </Block>
        <Block label="Operational States">
          <ImageGrid images={lockStates} />
        </Block>
        <Block label="Exploded Assembly">
          <ImageGrid images={explodedAssembly} />
        </Block>
        <Block label="Interconnect Mechanism">
          <ImageGrid images={mechanism} />
        </Block>
      </Project>
    </WriteUp>
  )
}

export default Allegion

import { Block, Bullets, ImageGrid, Project, WriteUp } from "../components/WriteUp"

const pageLinks = [
  { label: "My work", href: "#my-work" },
  { label: "Front anti-roll bar", href: "#front-arb" },
  { label: "Images from the competition", href: "#competition" },
]

const antiRollBar = [
  { src: "/logos/arb1.png", width: 486, height: 324, alt: "CAD render of the T-shaped front anti-roll bar" },
  { src: "/logos/arb2.png", width: 734, height: 394, alt: "Machined anti-roll bar on a workbench" },
  { src: "/logos/arboncar1.png", width: 770, height: 348, alt: "CAD view of the anti-roll bar mount and shock, with the limited space marked" },
  { src: "/logos/arboncar2.png", width: 752, height: 456, alt: "Anti-roll bar installed on the car between the two front shocks" },
]

const rollGradients = [
  { src: "/logos/arbresult1.png", width: 404, height: 564, alt: "Scatter plot of front roll angle against lateral acceleration with no anti-roll bar, slope 0.4601" },
  { src: "/logos/arbresult2.png", width: 492, height: 564, alt: "Scatter plot of front roll angle against lateral acceleration with the stiff front anti-roll bar, slope 0.4263" },
]

const competition = [
  { src: "/logos/fb7.jpg", width: 4795, height: 3197, alt: "Formula Buckeyes race car at speed on track" },
  { src: "/logos/fb2.jpg", width: 6016, height: 4016, alt: "Formula Buckeyes flag flying over the team tent" },
  { src: "/logos/fb3.jpg", width: 6016, height: 4016, alt: "Team members gathered around the car in the paddock" },
  { src: "/logos/fb6.jpg", width: 5683, height: 3789, alt: "Formula Buckeyes race car number 88 on track" },
  { src: "/logos/fb10.jpg", width: 3024, height: 4032, alt: "Trophy held up beside the track at sunset" },
  { src: "/logos/fb9.jpg", width: 3024, height: 4032, alt: "Team working on the car under a red tent" },
]

function FormulaBuckeyes() {
  return (
    <WriteUp
      title="Formula Buckeyes FSAE"
      subtitle="Suspension Design | 2022-2024"
      intro="Have been on the suspension team of Formula Buckeyes FSAE for 2.5 years. Helped secure 3rd place overall at FSAE Michigan 2023, our highest finish since 2001, followed by a 1st place overall in 2024."
      links={pageLinks}
    >
      <Project id="my-work" title="My Work">
        <Bullets>
          <li>Machined uprights, mounts, and suspension hard points using mill and lathe operations.</li>
          <li>Designed and implemented adjustable anti-roll bar systems for both front and rear suspensions</li>
        </Bullets>
      </Project>

      <Project id="front-arb" title="Front Anti-Roll Bar">
        <Block label="What I did">
          <p>I designed adjustable anti-roll bar (ARB) systems for both front and rear suspensions to fine-tune the vehicle’s handling characteristics and lateral load transfer distribution.</p>
          <Bullets>
            <li>Front ARB features multiple adjustment points to modify lateral load transfer distribution. Allowed for a wide enough adjustment range to achieve over/under-steer at any time according to driver preference.</li>
            <li>Chassis design was analyzed to ensure torsional stiffness did not compromise ARB effectiveness</li>
            <li>Three front inboard mounting positions for additional tuning capability for load transfer</li>
          </Bullets>
        </Block>
        <ImageGrid images={antiRollBar} />
        <p>Using a T-bar setup in the front leads to a longer moment arm. Wanted to keep height below the top of the chassis.</p>
        <Block label="Result" boxed>
          <p>The theoretical roll stiffness without ARB (excluding tire) was 702 N⋅m/rad, with measured values at 738 N⋅m/rad. With the front ARB implemented, theoretical roll stiffness increased to 752 N⋅m/rad, while measured values reached 796.85 N⋅m/rad.</p>
        </Block>
        <ImageGrid images={rollGradients} />
      </Project>

      <Project id="competition" title="Images from the competition">
        <ImageGrid images={competition} />
      </Project>
    </WriteUp>
  )
}

export default FormulaBuckeyes

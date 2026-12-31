import { ImageGrid, Pdf, Project, WriteUp } from "../components/WriteUp"

const pageLinks = [
  { label: "Simulation demo", href: "#demo" },
  { label: "Final report", href: "#report" },
]

const demo = [
  { src: "/logos/pathfinder.mp4", width: 1920, height: 1080, alt: "Video of the pathfinder robot simulation", videoProps: { controls: true, loop: true, muted: true } },
]

function PathFinderRobot() {
  return (
    <WriteUp
      title="Pathfinder Robot"
      subtitle="MATLAB-Based Mobile Robot Navigation | Team Project"
      intro={[
        "My team’s approach to a proposed challenge to model the waiter mobile robot in MATLAB. We developed an algorithm that enables a robot to navigate through a complex environment, avoiding obstacles and finding optimal paths to deliver items efficiently.",
        "This project combined principles of robotics, path planning algorithms, and simulation techniques to create a realistic model of robot navigation in service environments.",
      ]}
      links={pageLinks}
    >
      <Project id="demo" title="Simulation Demo">
        <ImageGrid images={demo} />
      </Project>

      <Project id="report" title="Final Report">
        <p>Our final report details the methodology, algorithm development, implementation challenges, and performance analysis of the pathfinder robot simulation. It includes technical specifications, mathematical models, and comparative analysis of different pathfinding approaches.</p>
        <Pdf src="/logos/pathfinder.pdf" title="Pathfinder Robot Final Report" />
      </Project>
    </WriteUp>
  )
}

export default PathFinderRobot

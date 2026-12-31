import { Pdf, Project, WriteUp } from "../components/WriteUp"

const pageLinks = [
  { label: "Thermocouple", href: "#thermocouple" },
  { label: "Pressure transducer", href: "#pressure-transducer" },
  { label: "Optical sensor", href: "#optical-sensor" },
]

function Sensors() {
  return (
    <WriteUp
      title="Engineering Sensor Projects"
      subtitle="Measurements and Data Analysis (ME3870) | The Ohio State University"
      intro="Here are the three sensor projects my team and I worked on for Measurements and Data Analysis (ME3870)."
      links={pageLinks}
    >
      <Project id="thermocouple" title="Thermocouple and Seebeck Effect">
        <p>We designed and built a temperature measurement system utilizing thermocouples, calibrated against known reference points, and analyzed the voltage-temperature relationship to achieve accurate temperature readings.</p>
        <Pdf src="/logos/sensors2.pdf" title="Thermocouple and Seebeck Effect Report" />
      </Project>

      <Project id="pressure-transducer" title="Pressure Transducer and Wheatstone Bridge">
        <p>In this project, we investigated pressure measurement techniques using strain gauge-based pressure transducers and Wheatstone bridge circuits. We constructed a pressure measurement system, calibrated it across a range of known pressures, and analyzed its response characteristics.</p>
        <Pdf src="/logos/sensors1.pdf" title="Pressure Transducer and Wheatstone Bridge Report" />
      </Project>

      <Project id="optical-sensor" title="Final Project: Optical Sensor Calibration for Automatic Hand-wash">
        <p>Our final project focused on developing and calibrating an optical sensor system for automatic hand-wash dispensers.</p>
        <Pdf src="/logos/sensorproject.pdf" title="Optical Sensor Calibration for Automatic Hand-wash Report" />
      </Project>
    </WriteUp>
  )
}

export default Sensors

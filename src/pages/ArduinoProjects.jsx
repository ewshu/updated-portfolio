import { Block, Bullets, ImageGrid, Project, WriteUp } from "../components/WriteUp"

const pageLinks = [
  { label: "RFID door lock", href: "#door-lock" },
  { label: "Smart blinds", href: "#blinds" },
]

const doorLock = [
  { src: "/logos/dlock.png", width: 4656, height: 3492, alt: "Arduino Nano wired up on a perfboard with its LEDs lit" },
  { src: "/logos/dlock.mp4", width: 1080, height: 1920, alt: "Video of the RFID door lock in use", tall: true },
  { src: "/logos/arduino-lock.gif", width: 600, height: 663, alt: "Animation of the lock gears turning during manual locking" },
]

const blindsVideo = [
  { src: "/logos/blinds.mp4", width: 1920, height: 1080, alt: "Video of the voice-controlled blinds opening and closing" },
]

const blindsParts = [
  { src: "/logos/1blinds.png", width: 534, height: 467, alt: "CAD render of the electronics enclosure" },
  { src: "/logos/2blinds.png", width: 466, height: 535, alt: "CAD render of the motor mounting plate" },
  { src: "/logos/3blinds.png", width: 314, height: 550, alt: "CAD render of the tube that turns the blinds", contain: true },
  { src: "/logos/blinds4.jpg", width: 555, height: 338, alt: "Arduino Uno, breadboard and stepper motor wired together" },
]

function ArduinoProjects() {
  return (
    <WriteUp
      title="Arduino Projects"
      subtitle="Smart home automation and security solutions built with Arduino"
      links={pageLinks}
    >
      <Project id="door-lock" title="RFID Door Locking System">
        <Block label="What I did">
          <p>Developed an automatic RFID door locking system for my room during Summer 2024, integrating both hardware and software components into one solution. The design replaces only the interior half of a standard Schlage deadbolt assembly, making use of the original mounting screws for a clean installation.</p>
          <p>The system features RFID access, allowing new authentication cards to be easily added or removed from the Arduino’s EEPROM using a designated master card.</p>
        </Block>
        <Block label="Key components">
          <Bullets>
            <li>Arduino Nano microcontroller</li>
            <li>MFRC522 RFID reader module</li>
            <li>Continuous rotation servo motor</li>
            <li>Custom 3D-printed mounting bracket</li>
            <li>Power management circuit with sleep mode for extended battery life</li>
          </Bullets>
        </Block>
        <ImageGrid images={doorLock} />
      </Project>

      <Project id="blinds" title="Voice-Controlled Smart Blinds">
        <Block label="What I did">
          <p>For my ME 2900 (Introduction to Mechanical Design) project, I designed and built a voice-controlled blind opener that integrates with Amazon Alexa. This system allows for hands-free operation of window blinds through simple voice commands or scheduled routines. Shoutout to <a href="https://www.linkedin.com/in/shahil-merchant/" target="_blank" rel="noopener noreferrer" className="text-link underline decoration-dotted underline-offset-4 hover:text-sub">Shahil Merchant</a> (ECE) for his help with the code.</p>
          <p>The design utilizes a NEMA 17 stepper motor for precise control over the blind position, enabling partial openings and custom height settings. An IR sensor provides position feedback to maintain calibration and prevent overruns.</p>
        </Block>
        <Block label="Technical components">
          <Bullets>
            <li>NEMA 17 Stepper Motor for precise rotational control</li>
            <li>Arduino Uno as the main controller</li>
            <li>Adafruit Motor Shield for stepper motor driving</li>
            <li>ESP8266 WiFi module for cloud connectivity</li>
            <li>IR sensor for position detection and calibration</li>
            <li>Custom mounting brackets and pulley system</li>
          </Bullets>
        </Block>
        <ImageGrid images={blindsVideo} />
        <ImageGrid images={blindsParts} square />
      </Project>
    </WriteUp>
  )
}

export default ArduinoProjects

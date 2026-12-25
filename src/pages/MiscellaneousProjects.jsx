import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import Header from "../components/Header"

function BrushlessMiniMotor() {
  return (
    <div className="min-h-screen bg-paper text-text">
      <Header wide />

      <div className="container mx-auto px-4 max-[760px]:px-7 py-6 md:py-8">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-5">
          <header className="space-y-2 md:space-y-3">
            <h1 className="text-2xl md:text-4xl font-bold text-ink">Brushless Mini Motor</h1>
            <p className="text-sm md:text-base text-sub">First build from scratch</p>
          </header>

          {/* Brushless DC-powered Motor Section */}
          <section className="space-y-4 md:space-y-6">
            <h2 className="text-xl md:text-2xl font-bold text-ink">Brushless DC-powered Motor</h2>

            {/* Bill of Materials */}
            <div className="space-y-3 md:space-y-4 text-sm md:text-base text-text">
              <h3 className="text-lg md:text-xl font-semibold text-ink">Bill of Materials:</h3>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li>5mm diameter metal rod.</li>
                <li>M5 Die (for threading)</li>
                <li>4 x MR95ZZ bearings (9 x 5 x 3 mm)</li>
                <li>4 x M3 brass inserts</li>
                <li>4 x M3 screws</li>
                <li>0.5mm copper wire (enough length for 18 x 20 turns)</li>
                <li>Magnets (10 x 5 x 2 mm)</li>
              </ol>
            </div>

            {/* Design Section */}
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-lg md:text-xl font-semibold text-ink">Design:</h3>
              
              {/* Space for two images */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="rounded-lg overflow-hidden">
                  <img
                    src="/logos/shaft.jpg"
                    alt="Motor Shaft"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-lg overflow-hidden">
                  <img
                    src="/logos/motorassembled.jpg"
                    alt="Motor Assembled"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Building the Rotor Section */}
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-lg md:text-xl font-semibold text-ink">Building the Rotor:</h3>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base text-text">
                <p>
                  Alternate between North and South Poles on each of the magnet within the rotor. I used JB Weld epoxy to keep the magnets firm in place.
                </p>
                <p>
                  Ended up using too much epoxy for the first build and failed to remove excess and had to rebuild the rotor.
                </p>
              </div>
              
              {/* Two rotor images side by side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="rounded-lg overflow-hidden">
                  <img
                    src="/logos/minirotor1.JPG"
                    alt="Mini Rotor 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-lg overflow-hidden">
                  <img
                    src="/logos/minirotor.JPG"
                    alt="Mini Rotor"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Building the Stator Section */}
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-lg md:text-xl font-semibold text-ink">Building the Stator:</h3>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base text-text">
                <p>
                  All coils must be wound in the same direction at every third slot. I used a Y configuration for winding.
                </p>
                <p>
                  The three ends should be connected to each other and beginning to the ESC.
                </p>
              </div>
              
              {/* Stator images: main image centered, others below */}
              <div className="space-y-4 md:space-y-6">
                {/* Main stator image centered */}
                <div className="flex justify-center">
                  <div className="rounded-lg overflow-hidden max-w-md">
                    <img
                      src="/logos/ministator2.png"
                      alt="Mini Stator 2"
                      className="bg-well w-full h-auto object-cover"
                    />
                  </div>
                </div>
                
                {/* Two images below */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src="/logos/wiring.png"
                      alt="Wiring"
                      className="bg-well w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src="/logos/ministator.png"
                      alt="Mini Stator"
                      className="bg-well w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Final Result Section */}
          <section className="space-y-4 md:space-y-6">
            <h2 className="text-xl md:text-2xl font-bold text-ink">Final Result</h2>
            
            <div className="space-y-3 md:space-y-4 text-sm md:text-base text-text">
              <p>
                The motor did run but needed a slight push at the start which I believe to be as a result of the 3D print and/or the magnets having too much of a separation within the rotor.
              </p>
            </div>

            {/* Final Result Image */}
            <div className="rounded-lg overflow-hidden">
              <img
                src="/logos/finalmotor.png"
                alt="Final Motor"
                className="bg-well w-full h-auto object-cover"
              />
            </div>

            {/* Final Running Video */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-lg md:text-xl font-semibold text-ink">Final Running Video</h3>
              <div className="rounded-lg overflow-hidden">
                <video
                  src="/logos/motorrunning.mov"
                  controls
                  className="w-full h-auto"
                  poster="/logos/finalmotor.png"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </section>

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

export default BrushlessMiniMotor

import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import Header from "../components/Header"

function LilaSciences() {
  return (
    <div className="min-h-screen bg-[hsl(45,30%,94%)] text-[hsl(0,0%,20%)] pt-12 sm:pt-20">
      <Header />

      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-5">
          <header className="space-y-2 md:space-y-3">
            <h1 className="text-2xl md:text-4xl font-bold text-black">Lila Sciences</h1>
            <p className="text-sm md:text-base text-gray-600">Mechanical Engineer I | 2026 – present</p>
          </header>

          {/* Overview Section */}
          <section className="space-y-4 md:space-y-5">
            <div className="space-y-3 md:space-y-4 text-sm md:text-base text-gray-700">
              <p>
                <em>Due to NDA restrictions, I cannot disclose all technical projects or proprietary information from my work at Lila Sciences.</em>
              </p>
              <p>
                Lila is building autonomous labs for life and physical sciences, backed by General Catalyst and NVIDIA. I design the hardware that lets robots and instruments run experiments without a person in the loop.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Designed a sputtering target swap mechanism with an inert gas isolation system (patent pending), eliminating a 2-day post-experiment vacuum recovery.</li>
                <li>Designed and tested an adaptive gripper for a 6-DOF robot arm (Franka FR3 Duo) for lab workflows.</li>
                <li>Redesigned a work-holding fixture for a Nano Indenter to enable automated pick-and-place and expand the usable calibration test area.</li>
                <li>Increased calibration sample exposure from 0.8 to 1.5 mm, improved pick reliability by 150% and place reliability by 220%, and cut unit cost about 54%.</li>
              </ul>
            </div>

            {/* Two Fixture Images Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="rounded-lg overflow-hidden">
                <img
                  src="/logos/lila-fixture.png"
                  alt="Nano Indenter Fixture Isometric View"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden">
                <img
                  src="/logos/lila-fixture-top.jpg"
                  alt="Nano Indenter Fixture Top View"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>

          {/* Bottom Navigation */}
          <div className="pt-6 md:pt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm md:text-base text-gray-700 hover:text-black transition-colors underline underline-offset-4 font-medium"
            >
              <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
              Back to Portfolio
            </Link>
          </div>

          {/* Copyright Footer */}
          <div className="text-center text-sm text-gray-500 mt-8 md:mt-12">
            © 2026 Eshwar Pamula
          </div>
        </div>
      </div>
    </div>
  )
}

export default LilaSciences

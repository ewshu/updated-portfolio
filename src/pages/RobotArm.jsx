import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import Header from "../components/Header"

function RobotArm() {
  return (
    <div className="min-h-screen bg-[hsl(45,30%,94%)] text-[hsl(0,0%,20%)] pt-12 sm:pt-20">
      <Header />

      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-5">
          <header className="space-y-2 md:space-y-3">
            <h1 className="text-2xl md:text-4xl font-bold text-black">Robotic Arm</h1>
            <p className="text-sm md:text-base text-gray-600">6-DOF Robotic Arm | 2025</p>
          </header>

          {/* Work in Progress Section */}
          <section className="space-y-4 md:space-y-6">
            <div className="space-y-3 md:space-y-4 text-sm md:text-base text-gray-700">
              <p>
                Work in Progress
              </p>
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

export default RobotArm 
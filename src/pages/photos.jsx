import { Github, Linkedin, Twitter, Instagram } from "lucide-react"
import Header from "../components/Header"

function SocialLink({ href, icon: Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="transition-colors hover:text-ink"
    >
      <Icon className="h-4 w-4 md:h-5 md:w-5" />
    </a>
  )
}

function Photos() {
  return (
    <div className="bg-paper text-text min-h-screen">
      <Header />

      {/* Page Body */}
      <main className="container mx-auto max-w-3xl px-4 max-[760px]:px-7 pt-6 sm:pt-8 pb-4 md:pb-6">
        <p className="text-sm md:text-base mb-6 md:mb-8">
          I love to shoot film (35mm) on my Minolta SRT & Nikon N8008. Here are some of my faves.
        </p>

        {/* Responsive Photo Grid */}
        <div className="columns-2 md:columns-3 gap-2 md:gap-4">
          <img src="/photos/1.jpg" alt="1" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/3.jpg" alt="3" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/6.jpg" alt="6" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/8.jpg" alt="8" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/9.jpg" alt="9" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/12.jpg" alt="12" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/13.jpg" alt="13" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/18.jpg" alt="18" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/25.jpg" alt="25" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/27.jpg" alt="27" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/28.jpg" alt="28" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/29.jpg" alt="29" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/30.jpg" alt="30" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
          <img src="/photos/45.jpg" alt="45" className="w-full rounded-md break-inside-avoid mb-2 md:mb-4" loading="lazy" />
        </div>

        {/* Footer with Social Icons right-aligned */}
        <footer className="max-w-3xl mx-auto px-2 sm:px-4 pt-2 md:pt-3 flex flex-col sm:flex-row items-center sm:justify-between mt-4 gap-2 sm:gap-0">
          <div className="text-xs sm:text-sm text-sub text-center sm:text-left">
            © 2026 Eshwar Pamula
          </div>
          <div className="flex gap-3 sm:gap-4 ml-0 sm:ml-4">
          <SocialLink href="https://github.com/ewshu" icon={Github} />
          <SocialLink href="https://linkedin.com/in/eshwarpamula" icon={Linkedin} />
            <SocialLink href="https://twitter.com/ewshwar" icon={Twitter} />
          <SocialLink href="https://instagram.com/e8shw4r" icon={Instagram} />
          </div>
        </footer>
      </main>
    </div>
  )
}

export default Photos
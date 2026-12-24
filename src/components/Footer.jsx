import { Github, Linkedin, Twitter, Instagram } from "lucide-react"

function SocialLink({ href, icon: Icon }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-700 transition-colors hover:text-black">
      <Icon className="h-4 w-4 md:h-5 md:w-5" />
    </a>
  )
}

// Footer with social icons right-aligned
function Footer() {
  return (
    <footer className="max-w-3xl mx-auto px-2 sm:px-4 pt-2 md:pt-3 flex flex-col sm:flex-row items-center sm:justify-between mt-4 gap-2 sm:gap-0">
      <div className="text-xs sm:text-sm text-gray-500 text-center sm:text-left">
        © 2026 Eshwar Pamula
      </div>
      <div className="flex gap-3 sm:gap-4 ml-0 sm:ml-4">
        <SocialLink href="https://github.com/ewshu" icon={Github} />
        <SocialLink href="https://linkedin.com/in/eshwarpamula" icon={Linkedin} />
        <SocialLink href="https://twitter.com/ewshwar" icon={Twitter} />
        <SocialLink href="https://instagram.com/e8shw4r" icon={Instagram} />
      </div>
    </footer>
  )
}

export default Footer

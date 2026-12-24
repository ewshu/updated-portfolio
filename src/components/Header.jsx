export function NavLink({ label, href }) {
  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="px-1 sm:px-2 md:px-3 py-0.5 sm:py-1.5 md:py-2 rounded-md text-[10px] sm:text-sm text-gray-600 hover:text-black hover:bg-gray-200 transition-colors"
    >
      {label}
    </a>
  )
}

// Fixed top nav bar, shared by every page
function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-[hsl(45,30%,94%)] text-[hsl(0,0%,20%)] z-50 border-b border-gray-100">
      <nav className="w-full py-2 sm:py-5 px-2 sm:px-4 flex flex-row items-center justify-between max-w-3xl mx-auto">
        <a
          href="/"
          className="main-title text-base sm:text-2xl md:text-3xl flex-shrink-0 hover:opacity-80 transition"
          style={{ fontFamily: "'Instrument Serif', 'Times New Roman', serif", fontWeight: 400 }}
        >
          Eshwar Pamula
        </a>
        <div className="flex items-center gap-1 sm:gap-8">
          <NavLink label="About" href="/about" />
          <NavLink label="Resume" href="/resume" />
          <NavLink label="Portfolio" href="/#projects" />
          <NavLink label="Photos" href="/photos" />
        </div>
      </nav>
    </header>
  )
}

export default Header

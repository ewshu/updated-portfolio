import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import ThemeSwitch from "./ThemeSwitch"

export function NavLink({ label, href, active = false }) {
  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-current={active ? "page" : undefined}
      className={`px-[10px] py-1.5 rounded-md text-[15px] hover:bg-hover transition-colors ${active ? "bg-hover text-ink" : "text-sub"}`}
    >
      {label}
    </a>
  )
}

// The visitor's local time, ticking every second
function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="tabular-nums whitespace-nowrap">
      {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', timeZoneName: 'short' })}
    </span>
  )
}

// Shared by every page. `wide` matches the wider column of the project pages.
function Header({ wide = false }) {
  const { pathname } = useLocation()
  const onBlog = pathname === "/blog" || pathname.startsWith("/blog/")
  return (
    <header className={`container mx-auto px-4 max-[760px]:px-7 text-text ${wide ? "" : "max-w-3xl"}`}>
      <div className={wide ? "max-w-4xl mx-auto" : ""}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 pt-6 sm:pt-8 text-[15px] max-[760px]:text-[14px] text-sub">
          <a
            href="/"
            className="justify-self-start text-[30px] max-[760px]:text-[26px] leading-tight text-ink hover:opacity-80 transition-opacity"
            style={{ fontFamily: "'Instrument Serif', 'Times New Roman', serif", fontWeight: 400 }}
          >
            Eshwar Pamula
          </a>
          <div className="justify-self-end flex"><ThemeSwitch /></div>
          <span>Boston, MA</span>
          <Clock />
        </div>
        <nav className="mt-4 pb-2 border-b border-line">
          {/* Pull the links left by their padding so "About" lines up with the name */}
          <div className="flex items-center gap-1 -ml-[10px] max-[340px]:flex-wrap">
            <NavLink label="About" href="/about" />
            <NavLink label="Resume" href="/resume" />
            <NavLink label="Portfolio" href="/portfolio" />
            <NavLink label="Blog" href="/blog" active={onBlog} />
            <NavLink label="Photos" href="/photos" />
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header

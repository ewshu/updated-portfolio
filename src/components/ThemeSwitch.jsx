import { useState } from "react"
import { Moon, Sun } from "lucide-react"

// index.html sets data-theme on <html> before the app loads; this keeps it and
// localStorage in sync. The look and motion live in index.css.
function ThemeSwitch() {
  const [isNight, setIsNight] = useState(() => document.documentElement.dataset.theme === "night")

  const toggle = () => {
    const theme = isNight ? "cream" : "night"
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem("theme", theme)
    } catch {
      // Storage can be blocked; the switch still works for this page
    }
    setIsNight(!isNight)
  }

  return (
    <button type="button" role="switch" aria-checked={isNight} aria-label="Night mode" onClick={toggle} className="theme-switch">
      <span className="theme-switch-knob" aria-hidden="true"></span>
      <Sun size={14} aria-hidden="true" className="theme-switch-sun" />
      <Moon size={14} aria-hidden="true" className="theme-switch-moon" />
    </button>
  )
}

export default ThemeSwitch

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react"
import { Download } from "lucide-react"
import { filters, portfolio } from "../data/portfolio"
import ButtonLink from "./ButtonLink"

function RichText({ text }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold text-strong">{part}</strong> : part
  )
}

// Images fill a two-column grid that stretches to the text's height. They are
// absolutely positioned, so they never make the panel taller.
function PanelImages({ images }) {
  // Desktop: 1 or 2 images are full-width rows; 3 is two on top, one across the bottom; 4 is 2 x 2.
  // Phones: squares side by side, except an only image or the last of 3, which spans both columns.
  const isWide = (i) => images.length <= 2 || (images.length === 3 && i === 2)
  const isWideOnPhone = (i) => images.length === 1 || (images.length === 3 && i === 2)
  return (
    <div className="grid grid-cols-2 auto-rows-fr gap-2 min-h-[320px] max-[760px]:min-h-0 max-[760px]:auto-rows-auto">
      {images.map((image, i) => (
        <div key={image.src} className={`relative rounded-[8px] overflow-hidden border border-line bg-cell ${isWide(i) ? "col-span-2" : ""} ${isWideOnPhone(i) ? "max-[760px]:aspect-[16/10]" : "max-[760px]:col-span-1 max-[760px]:aspect-square"}`}>
          <img
            src={image.src}
            alt={image.alt}
            className={`absolute inset-0 w-full h-full ${image.contain ? "object-contain" : "object-cover"} ${image.pixelated ? "portfolio-img-pixelated" : ""}`}
          />
        </div>
      ))}
    </div>
  )
}

// Shared with the Portfolio page, which shows every panel open: it hides the
// Close button and uses an h2 title because the page title is the h1.
export function Panel({ item, onClose, hideClose = false, titleAs: Title = "h3" }) {
  return (
    <div
      id={`panel-${item.id}`}
      role="region"
      aria-labelledby={`panel-title-${item.id}`}
      className={`col-span-full grid ${item.panelImages ? "grid-cols-[280px_minmax(0,1fr)] max-[760px]:grid-cols-1" : "grid-cols-1"} gap-8 max-[760px]:gap-4 items-stretch p-6 max-[760px]:p-4 bg-panel border border-line rounded-[12px]`}
    >
      {item.panelImages && <PanelImages images={item.panelImages} />}
      <div className="min-w-0">
        <Title id={`panel-title-${item.id}`} className="text-[26px] max-[760px]:text-[24px] leading-tight font-normal text-strong" style={{ fontFamily: "'Instrument Serif', 'Times New Roman', serif" }}>{item.title}</Title>
        <p className="text-[14px] text-sub">{item.meta}</p>
        <p className="mt-3 text-[15.5px] max-[760px]:text-[15px] leading-[1.6]">{item.summary}</p>
        {item.note && <p className="mt-2 text-[13px] italic text-sub">{item.note}</p>}
        <dl className="mt-4">
          {item.highlights.map(({ label, text }) => (
            <div key={label} className="flex flex-wrap gap-x-4 gap-y-1 py-[10px] border-t border-dotted border-rule text-[14.5px]">
              <dt className="w-[160px] max-[760px]:w-full font-semibold">{label}</dt>
              <dd className="min-w-0 text-body2" style={{ flex: "1 1 180px" }}><RichText text={text} /></dd>
            </div>
          ))}
        </dl>
        {(item.cta || item.link || !hideClose) && (
          <div className="mt-3 flex flex-wrap items-center gap-4 text-[14.5px]">
            {item.cta && (
              <>
                <ButtonLink href={item.cta.href}>{item.cta.label}</ButtonLink>
                {item.cta.secondary && (
                  <a href={item.cta.secondary.href} className="inline-flex items-center min-h-[44px] font-medium underline underline-offset-4 hover:text-ink">
                    {item.cta.secondary.label}
                  </a>
                )}
              </>
            )}
            {item.link && !item.cta && (
              <a href={item.link} className="inline-flex items-center min-h-[44px] font-medium underline underline-offset-4 hover:text-ink">
                {item.linkLabel || "Full write-up"} ↗
              </a>
            )}
            {!hideClose && (
              <button type="button" onClick={onClose} className="min-h-[44px] px-4 border border-btnb rounded-[8px] hover:bg-hover transition-colors">
                Close
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export function FilterPills({ category, onChange }) {
  return (
    <div className="flex gap-2">
      {filters.map((filter) => {
        const selected = filter.category === category
        return (
          <button
            key={filter.label}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(filter.category)}
            className={`rounded-full border border-btnb px-[14px] py-[8px] text-[14px] leading-tight transition-colors ${selected ? "bg-pillbg text-pillfg" : "bg-transparent text-text"}`}
          >
            {filter.label}
          </button>
        )
      })}
    </div>
  )
}

function Portfolio() {
  const [category, setCategory] = useState(null)
  const [openId, setOpenId] = useState(null)
  const sectionRef = useRef(null)
  const tileRefs = useRef({})
  const anchor = useRef(null)

  // /#projects from another page: the section doesn't exist until React renders.
  // Skip refresh and back/forward, where the browser restores the scroll position.
  useEffect(() => {
    const isNewVisit = performance.getEntriesByType("navigation")[0]?.type === "navigate"
    if (isNewVisit && window.location.hash === "#projects") {
      sectionRef.current.scrollIntoView({ behavior: "instant" })
    }
  }, [])

  // Closing a panel above the clicked tile would shift the page, so keep the tile where it was
  useLayoutEffect(() => {
    if (!anchor.current) return
    const { tile, top } = anchor.current
    anchor.current = null
    window.scrollBy({ top: tile.getBoundingClientRect().top - top, behavior: "instant" })
  }, [openId])

  const toggle = (id) => {
    const tile = tileRefs.current[id]
    anchor.current = { tile, top: tile.getBoundingClientRect().top }
    setOpenId(openId === id ? null : id)
  }

  const close = (id) => {
    setOpenId(null)
    tileRefs.current[id].focus()
  }

  const visible = portfolio.filter((item) => !category || item.category === category)

  return (
    <section id="projects" ref={sectionRef} className="mb-6 sm:mb-8 scroll-mt-4">
      <div className="flex flex-wrap items-center gap-x-4 max-[760px]:gap-x-2 gap-y-2 mb-2">
        <h2 className="section-heading">Engineering Portfolio</h2>
        <FilterPills category={category} onChange={setCategory} />
        <a href="/logos/portfolio.pdf" download="Eshwar-Pamula-Portfolio.pdf" aria-label="Download my portfolio as a PDF" className="ml-auto inline-flex items-center whitespace-nowrap px-2 py-1 rounded-lg text-xs font-normal bg-panel text-text hover:bg-hover transition-colors border border-line">
          <Download className="w-3 h-3 mr-1" /> <span className="max-[760px]:hidden">Download&nbsp;</span>PDF
        </a>
      </div>
      <div className="border-t border-dotted border-rule mb-3 sm:mb-4"></div>
      <div className="grid grid-cols-3 max-[760px]:grid-cols-2 gap-6 max-[760px]:gap-x-[10px] max-[760px]:gap-y-[6px]" style={{ gridAutoFlow: "row dense" }}>
        {visible.map((item) => {
          const isOpen = item.id === openId
          return (
            <Fragment key={item.id}>
              <button
                type="button"
                ref={(el) => { tileRefs.current[item.id] = el }}
                aria-expanded={isOpen}
                aria-controls={`panel-${item.id}`}
                onClick={() => toggle(item.id)}
                className="portfolio-tile flex flex-col items-center min-w-0 text-center scroll-mt-4"
              >
                <span className="flex items-center w-full h-[180px] max-[760px]:h-[130px] rounded-[12px] bg-well">
                  <img src={item.image} alt="" className={`portfolio-img w-full max-h-full object-contain ${item.imageClass || ""}`} />
                </span>
                <span className={`mt-2 text-[16px] max-[760px]:text-[15px] font-medium text-ink ${isOpen ? "underline decoration-dotted underline-offset-4" : ""}`}>{item.title}</span>
                <span className="text-[14px] max-[760px]:text-[13px] text-sub">{item.subtitle}</span>
              </button>
              {isOpen && <Panel item={item} onClose={() => close(item.id)} />}
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}

export default Portfolio

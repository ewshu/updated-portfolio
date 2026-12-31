import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import Header from "./Header"

// The layout and shared pieces of every project write-up
const serif = { fontFamily: "'Instrument Serif', 'Times New Roman', serif" }
const inter = { fontFamily: "'Inter', Arial, sans-serif" }

// Same size and width as the text of a blog post (.post-body in index.css)
const bodyText = "max-w-[680px] text-[16px] leading-[1.7] text-text"

// The whole page: header, title, optional NDA note, intro and "On this page" links, then the sections.
// intro: a string, or an array with one string per paragraph. links: [{ label, href: "#section-id" }]
export function WriteUp({ title, subtitle, note, intro, links, children }) {
  return (
    <div className="min-h-screen bg-paper text-text">
      <Header />

      <main className="container mx-auto max-w-3xl px-4 max-[760px]:px-7 py-6 md:py-8">
        <h1 className="mb-1 text-[40px] max-[760px]:text-[32px] leading-tight tracking-normal font-normal text-ink" style={serif}>{title}</h1>
        <p className="text-sm md:text-base text-sub">{subtitle}</p>

        {(note || intro) && (
          <div className={`mt-5 space-y-4 ${bodyText}`}>
            {note && <p className="italic text-text">{note}</p>}
            {intro && [intro].flat().map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}
        {links && <PageLinks links={links} />}
        {children}

        <div className="pt-10 md:pt-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm md:text-base text-text hover:text-ink transition-colors underline underline-offset-4 font-medium"
          >
            <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
            Back to Portfolio
          </Link>
        </div>

        <div className="text-center text-sm text-sub mt-5">
          © 2026 Eshwar Pamula
        </div>
      </main>
    </div>
  )
}

function PageLinks({ links }) {
  return (
    <nav aria-label="On this page" className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[14px] text-sub">
      <span>On this page</span>
      {links.map(({ label, href }) => (
        <a key={href} href={href} className="underline decoration-dotted underline-offset-4 hover:text-ink">{label}</a>
      ))}
    </nav>
  )
}

// A titled section with a dotted line above it
export function Project({ id, title, tag, children }) {
  return (
    <section id={id} className="mt-10 pt-10 border-t border-dotted border-rule">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="mb-0 text-[28px] max-[760px]:text-[24px] leading-tight font-normal text-ink" style={serif}>{title}</h2>
        {tag && <span className="whitespace-nowrap rounded-full border border-line px-[10px] py-[2px] text-[12px] text-sub" style={inter}>{tag}</span>}
      </div>
      <div className={`mt-5 space-y-6 ${bodyText}`}>
        {children}
      </div>
    </section>
  )
}

// A small label with its content, such as Problem or What I did. `boxed` sets the Result apart for anyone skimming.
export function Block({ label, boxed = false, children }) {
  return (
    <div className={boxed ? "bg-panel border border-line rounded-[10px] px-4 py-[14px]" : ""}>
      <h3 className="small-heading mb-[6px]">{label}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

export function Bullets({ children }) {
  return <ul className="list-disc pl-5 space-y-2">{children}</ul>
}

export function Name({ children }) {
  return <strong className="font-semibold text-ink">{children}</strong>
}

const frame = "w-full rounded-[8px] border border-line"

// images: [{ src, alt, width, height, caption }], in two columns, or full width if there's only one.
// width and height are the file's own size: they hold its space while it loads, so the
// "On this page" links land in the right place.
// tall: spans two rows, for a tall image beside two shorter ones. square: crops every image to a square.
// Videos (.mp4, .mov) loop silently unless they have their own videoProps.
export function ImageGrid({ images, square = false }) {
  return (
    <div className={`grid gap-3 items-start ${images.length === 1 ? "grid-cols-1" : "grid-cols-2 max-[760px]:grid-cols-1"}`}>
      {images.map(({ src, alt, width, height, caption, tall, contain, videoProps }) => (
        <figure key={src} className={tall ? "min-[761px]:row-span-2" : ""}>
          {/\.(mp4|mov)$/.test(src) ? (
            <video src={src} aria-label={alt} width={width} height={height} playsInline className={`${frame} h-auto`} {...(videoProps || { autoPlay: true, loop: true, muted: true })} />
          ) : (
            <img src={src} alt={alt} width={width} height={height} loading="lazy" className={`${frame} bg-well ${square ? `aspect-square ${contain ? "object-contain" : "object-cover"}` : "h-auto"}`} />
          )}
          {caption && <figcaption className="mt-1 text-[13px] text-sub">{caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

export function Pdf({ src, title }) {
  return <iframe src={src} title={title} className={`${frame} h-[400px] md:h-[600px]`} />
}

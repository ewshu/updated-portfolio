// A link to another site that looks like a button. Filled by default; `outlined` for the secondary one.
function ButtonLink({ href, outlined = false, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center min-h-[44px] px-4 py-[10px] rounded-[8px] text-[15px] font-medium no-underline ${outlined ? "border border-btnb text-text hover:bg-hover transition-colors" : "bg-pillbg text-pillfg hover:opacity-90 transition-opacity"}`}
    >
      {children}
    </a>
  )
}

export default ButtonLink

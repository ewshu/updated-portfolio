import { useEffect, useRef, useState } from "react"

// Encrypted posts, written by scripts/encrypt-post.mjs. Each file is only fetched when it is unlocked.
const encryptedPosts = import.meta.glob("../data/private/*.json", { import: "default" })

const WRONG_PASSWORD = "That password didn’t work."
const UNAVAILABLE = "This post can’t be opened right now. Please try again later."

const fromBase64 = (text) => Uint8Array.from(atob(text), (char) => char.charCodeAt(0))

async function decryptBlocks({ iterations, salt, iv, data }, password) {
  const { subtle } = window.crypto
  const baseKey = await subtle.importKey("raw", new TextEncoder().encode(password.normalize("NFC")), "PBKDF2", false, ["deriveKey"])
  const key = await subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt: fromBase64(salt), iterations },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  )
  const text = await subtle.decrypt({ name: "AES-GCM", iv: fromBase64(iv) }, key, fromBase64(data))
  return JSON.parse(new TextDecoder().decode(text))
}

function PostBlock({ block }) {
  if (block.type === "h2") return <h2>{block.text}</h2>
  if (block.type === "ul") return <ul>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
  return <p>{block.text}</p>
}

// The body of a post with `private: true`. The password and the decrypted text only ever live in memory.
function PrivatePost({ slug }) {
  const [blocks, setBlocks] = useState(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("")
  const inputRef = useRef(null)
  const attempt = useRef(0) // goes up when the page locks, so an unlock still in progress is dropped

  // Keep the page out of search results.
  useEffect(() => {
    const robots = document.createElement("meta")
    robots.name = "robots"
    robots.content = "noindex, nofollow"
    document.head.appendChild(robots)
    return () => robots.remove()
  }, [])

  // Browsers can keep a page in memory for the Back button, so lock it on the way out.
  useEffect(() => {
    const lock = () => {
      attempt.current += 1
      if (inputRef.current) inputRef.current.value = ""
      setBlocks(null)
      setBusy(false)
      setMessage("")
    }
    window.addEventListener("pagehide", lock)
    return () => {
      window.removeEventListener("pagehide", lock)
      attempt.current += 1
    }
  }, [])

  // Ready to type on load, and again after a failed try.
  useEffect(() => {
    if (!blocks && !busy) inputRef.current?.focus()
  }, [blocks, busy])

  const unlock = async (event) => {
    event.preventDefault()
    if (busy) return
    const thisAttempt = ++attempt.current
    const password = inputRef.current.value
    setBusy(true)
    setMessage("")

    let result = null
    let problem = UNAVAILABLE
    try {
      const encrypted = await encryptedPosts[`../data/private/${slug}.json`]()
      if (window.crypto?.subtle) {
        problem = WRONG_PASSWORD
        result = await decryptBlocks(encrypted, password)
      }
    } catch {
      // `problem` already says which step failed.
    }

    if (thisAttempt !== attempt.current) return
    if (inputRef.current) inputRef.current.value = ""
    setBusy(false)
    if (result) setBlocks(result)
    else setMessage(problem)
  }

  if (blocks) {
    return (
      <div className="post-body mt-6">
        {blocks.map((block, i) => <PostBlock key={i} block={block} />)}
      </div>
    )
  }

  return (
    <form onSubmit={unlock} className="mt-6">
      <p className="text-[18px] leading-relaxed text-ink">This post is private. Enter the password to read it.</p>
      <label htmlFor="post-password" className="mt-5 mb-[6px] block text-[14px] text-ink">Password</label>
      <div className="flex flex-wrap gap-3">
        <input
          ref={inputRef}
          id="post-password"
          type="password"
          autoComplete="current-password"
          required
          className="w-full min-[761px]:w-[320px] min-h-[44px] px-3 py-[10px] rounded-[8px] border border-btnb bg-panel text-[16px] text-ink"
        />
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-[10px] rounded-[8px] text-[15px] font-medium bg-pillbg text-pillfg hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {busy ? "Unlocking…" : "Unlock"}
        </button>
      </div>
      <p aria-live="polite" className="mt-3 min-h-[24px] text-[16px] text-sub">{message}</p>
    </form>
  )
}

export default PrivatePost

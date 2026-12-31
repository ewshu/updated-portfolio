// Encrypts private/<slug>.md into src/data/private/<slug>.json for a post with `private: true`.
// Usage: npm run encrypt-post -- <slug>
// The settings here must match the ones in src/components/PrivatePost.jsx.
import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import process from "node:process"
import { createInterface } from "node:readline"
import { Writable } from "node:stream"
import { fileURLToPath } from "node:url"
import { webcrypto } from "node:crypto"

const ITERATIONS = 600000
const MIN_PASSWORD_LENGTH = 12
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

function fail(message) {
  console.error(message)
  process.exit(1)
}

// "## " is a subheading, "- " is a list item, and a blank line separates paragraphs.
function parseBlocks(source) {
  const blocks = []
  let open = null // the paragraph or list that the next line can still add to

  for (const rawLine of source.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line) {
      open = null
    } else if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.slice(3).trim() })
      open = null
    } else if (line.startsWith("- ")) {
      if (open?.type !== "ul") {
        open = { type: "ul", items: [] }
        blocks.push(open)
      }
      open.items.push(line.slice(2).trim())
    } else if (open?.type === "p") {
      open.text += ` ${line}`
    } else {
      open = { type: "p", text: line }
      blocks.push(open)
    }
  }
  return blocks
}

// Shows the question but not what is typed after it.
function askHidden(question) {
  return new Promise((resolve) => {
    const output = new Writable({ write: (_chunk, _encoding, done) => done() })
    const rl = createInterface({ input: process.stdin, output, terminal: true, historySize: 0 })
    let answered = false
    process.stdout.write(question)
    rl.on("close", () => {
      process.stdout.write("\n")
      if (!answered) fail("Cancelled. Nothing was written.")
    })
    rl.question("", (answer) => {
      answered = true
      rl.close()
      resolve(answer.normalize("NFC"))
    })
  })
}

async function encrypt(text, password) {
  const salt = webcrypto.getRandomValues(new Uint8Array(16))
  const iv = webcrypto.getRandomValues(new Uint8Array(12))
  const encoder = new TextEncoder()
  const baseKey = await webcrypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"])
  const key = await webcrypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  )
  const data = await webcrypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoder.encode(text))
  const base64 = (bytes) => Buffer.from(bytes).toString("base64")
  return { v: 1, iterations: ITERATIONS, salt: base64(salt), iv: base64(iv), data: base64(data) }
}

const slug = process.argv[2]
if (!slug || !/^[a-z0-9-]+$/.test(slug)) fail("Usage: npm run encrypt-post -- <slug>")
if (!process.stdin.isTTY) fail("Run this in a terminal, so the password can be typed in without showing.")

const source = await readFile(path.join(root, "private", `${slug}.md`), "utf8").catch(() =>
  fail(`Could not read private/${slug}.md.`),
)
const blocks = parseBlocks(source)
if (blocks.length === 0) fail(`private/${slug}.md is empty.`)

const password = await askHidden(`Password (at least ${MIN_PASSWORD_LENGTH} characters, hidden as you type): `)
if (password.length < MIN_PASSWORD_LENGTH) {
  fail(`The password must be at least ${MIN_PASSWORD_LENGTH} characters. Nothing was written.`)
}
if ((await askHidden("Same password again: ")) !== password) fail("The passwords don't match. Nothing was written.")

const encrypted = await encrypt(JSON.stringify(blocks), password)
const outDir = path.join(root, "src", "data", "private")
await mkdir(outDir, { recursive: true })
await writeFile(path.join(outDir, `${slug}.json`), `${JSON.stringify(encrypted, null, 2)}\n`)

console.log(`Wrote src/data/private/${slug}.json`)
console.log(`Commit only that .json file. Never commit private/${slug}.md or the password.`)

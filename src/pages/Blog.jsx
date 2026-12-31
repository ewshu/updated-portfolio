import { Lock } from "lucide-react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { formatPostDate, posts } from "../data/posts"

function Blog() {
  return (
    <div className="bg-paper text-text min-h-screen">
      <Header />

      <main className="container mx-auto max-w-3xl px-4 max-[760px]:px-7 pt-6 sm:pt-8 pb-4 md:pb-6">
        <h1 className="small-heading mb-4">Blog</h1>
        <ul className="divide-y divide-dashed divide-dash">
          {posts.map(({ slug, title, date, private: isPrivate }) => (
            <li key={slug} className="flex items-baseline justify-between gap-4 py-[14px]">
              <span className="min-w-0 text-[20px] max-[760px]:text-[18px] leading-snug">
                <a href={`/blog/${slug}`} className="text-ink hover:underline underline-offset-4">{title}</a>
                {isPrivate && (
                  <>
                    {"\u00A0"}
                    <Lock size={14} aria-hidden="true" className="ml-[2px] inline-block align-baseline text-sub" />
                    <span className="sr-only"> (private)</span>
                  </>
                )}
              </span>
              <time dateTime={date} className="flex-shrink-0 whitespace-nowrap tabular-nums text-[14px] text-sub" style={{ fontFamily: "'Inter', Arial, sans-serif" }}>{formatPostDate(date, "short")}</time>
            </li>
          ))}
        </ul>

        <Footer />
      </main>
    </div>
  )
}

export default Blog

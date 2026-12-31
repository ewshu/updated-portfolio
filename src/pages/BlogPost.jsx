import { useParams } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import PrivatePost from "../components/PrivatePost"
import { formatPostDate, posts } from "../data/posts"
import { postBodies } from "../posts"

function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  const Body = post && postBodies[slug]

  return (
    <div className="bg-paper text-text min-h-screen">
      <Header />

      <main className="container mx-auto max-w-3xl px-4 max-[760px]:px-7 pt-6 sm:pt-8 pb-4 md:pb-6">
        <a href="/blog" className="text-[14px] text-sub hover:text-ink">← Blog</a>
        <article className="mt-4 mb-8 sm:mb-10">
          <h1
            className="mb-1 text-[40px] max-[760px]:text-[32px] leading-tight tracking-normal text-ink"
            style={{ fontFamily: "'Instrument Serif', 'Times New Roman', serif", fontWeight: 400 }}
          >
            {post ? post.title : "Post not found"}
          </h1>
          {post && (
            <>
              <time dateTime={post.date} className="block text-[14px] text-sub">{formatPostDate(post.date, "long")}</time>
              {post.private ? <PrivatePost slug={slug} /> : <div className="post-body mt-6"><Body /></div>}
            </>
          )}
        </article>

        <Footer />
      </main>
    </div>
  )
}

export default BlogPost

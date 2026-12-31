// Newest first. Each post's body is a component in src/posts/, matched by slug in src/posts/index.js.
// A post with `private: true` has no component. Its body is encrypted by scripts/encrypt-post.mjs.
export const posts = [
  {
    slug: "end-of-year-2026",
    title: "End of Year Thoughts, 2026",
    date: "2026-12-31",
    private: true,
  },
  {
    slug: "mechanical-toolkit",
    title: "Building the Mechanical Toolkit",
    date: "2026-12-25",
    summary: "Why I built a set of mechanical design calculators that show their work.",
  },
]

// month: "short" gives "Dec 25, 2026", "long" gives "December 25, 2026".
// Dates without a time are parsed as UTC, so format in UTC too or they show a day early in the US.
export function formatPostDate(date, month) {
  return new Date(date).toLocaleDateString("en-US", { month, day: "numeric", year: "numeric", timeZone: "UTC" })
}

const movies = [
  { title: "When Life Gives You Tangerines", year: "2023", rating: "9.0", poster: "/logos/whenlifegivesyoutangerines.jpg" },
  { title: "The Mummy", year: "1999", rating: "8.5", poster: "/logos/themummy.jpg" },
  { title: "Attack on Titan", year: "2013-2024", rating: "9.5", poster: "/logos/attackontitan.jpg" },
  { title: "The Pursuit of Happyness", year: "2006", rating: "8.5", poster: "/logos/thepirsuitofhappyness.jpg" },
  { title: "Inception", year: "2010", rating: "9.0", poster: "/logos/inception.jpg" },
  { title: "Vinland Saga", year: "2019-2023", rating: "9.5", poster: "/logos/vinlandsaga.webp" },
  { title: "Shutter Island", year: "2010", rating: "8.5", poster: "/logos/shutterisland.jpg" },
  { title: "Manchester by the Sea", year: "2016", rating: "8.5", poster: "/logos/manchesterbythesea.jpg" },
  { title: "500 Days of Summer", year: "2009", rating: "8.0", poster: "/logos/500daysofsummer.jpg" },
  { title: "Breaking Bad", year: "2008-2013", rating: "9.5", poster: "/logos/breakingbad.jpg" },
  { title: "Oldboy", year: "2003", rating: "8.8", poster: "/logos/oldboy.jpg" },
  { title: "Good Will Hunting", year: "1997", rating: "8.3", poster: "/logos/goodwillhunting.png" },
  { title: "Past Lives", year: "2023", rating: "8.8", poster: "/logos/pastlives.jpg" },
]

function FilmCardLB({ title, poster }) {
  return (
    <a
      href={`https://www.google.com/search?q=${encodeURIComponent(title)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center min-w-[70px] lg:min-w-[90px] max-w-[90px] max-[760px]:min-w-[80px] max-[760px]:max-w-[80px] transition-opacity duration-200 hover:opacity-70"
    >
      <div className="rounded-lg overflow-hidden shadow-sm border border-line aspect-[2/3] w-full bg-cell">
        <img src={poster} alt={title} className="w-full h-full object-cover" />
      </div>
    </a>
  )
}

// Four copies of the list make the loop seamless. With reduced motion the
// animation stops, only the first copy shows, and the row scrolls by hand.
// Animation and edge fade styles live in index.css.
// `smallHeading` switches to the uppercase label used on the About page
function FilmsCarousel({ smallHeading = false }) {
  return (
    <section id="films" className="mt-4">
      <h2 className={smallHeading ? "small-heading mb-2" : "section-heading"}>Favorite Media</h2>
      <div className="border-t border-dotted border-rule mb-2"></div>
      <div className="films-viewport relative">
        <div className="flex animate-scroll gap-3 sm:gap-4">
          {[0, 1, 2, 3].map((copy) => movies.map((movie) => (
            <div key={`${movie.title}-${copy}`} className={copy > 0 ? "films-copy" : "contents"}>
              <FilmCardLB {...movie} />
            </div>
          )))}
        </div>
      </div>
    </section>
  )
}

export default FilmsCarousel

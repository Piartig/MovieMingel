import { useState, useEffect } from 'react'
import './SelectorCard.css'

function SelectorCard() {
  const [isFlipped, setIsFlipped] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [movies, setMovies] = useState([])
  const [liked, setliked] = useState([])
  const APIkey = "1d75bc597b095c2b0ce0d472dfa07ca9"


  function toggleFlip() {
    setIsFlipped((prev) => !prev)
  }

  function setGenres() {
    const genres = [
      { name: "action", id: 28 },
      { name: "drama", id: 18 },
      { name: "comedy", id: 35 },
      { name: "sciencefiction", id: 878 },
      { name: "thriller", id: 53 },
    ]
    const selectedGenre = genres[0]
    return (selectedGenre)
  }

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const selectedGenre = setGenres()
        const response = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=${APIkey}&with_genres=${selectedGenre.id}&sort_by=vote_average.desc&vote_count.gte=100&language=de`
        );


        const data = await response.json()

        const MovieList = data.results.slice(0, 20).map(movie => ({
          id: movie.id,
          title: movie.title,
          overview: movie.overview,
          img: movie.poster_path,
        }))

        setMovies(MovieList)
        console.log(MovieList)
      } catch (error) {
        console.error("Ladefehler: ", error)
      }
    }

    fetchMovies()
  }, [])

  function nextMovie() {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length)
  }
  const currentMovie = movies[currentIndex]

  function setlikedMovies() {
    setliked((newLike) => [...newLike, currentMovie])
  }

  function getlikedMovies() {
    console.log(liked)
  }

  return (
    <div>
      <div className={`flip-card border${isFlipped ? ' is-flipped' : ''}`} id="card">
        <div className="flip-card-inner border">
          <div className="flip-card-front border">
            <div className="card-layout">
              <button className="btn-rotate" id="rotate-front" onClick={toggleFlip}>
                ↻
              </button>
              <div className="movie-information-front">
                {currentMovie && (
                  <div>
                    {currentMovie.img && (
                      <img className="filmimg-front"
                        src={`https://image.tmdb.org/t/p/w500${currentMovie.img}`}
                        alt={currentMovie.title}
                      />
                    )}
                    <h3>{currentMovie.title}</h3>

                  </div>
                )}
              </div>
              <button onClick={nextMovie} className="btn-no">✗</button>
              <button onClick={() => {
                nextMovie();
                setlikedMovies();
              }} className="btn-yes" >✓</button>

            </div>
          </div>

          <div className="flip-card-back border">
            <div className="card-layout">
              <button className="btn-rotate" id="rotate-back" onClick={toggleFlip}>
                ↺
              </button>
              <div className="posterbild-front">
                {currentMovie && (
                  <div>
                    {currentMovie.img && (
                      <img className="filmimg-back"
                        src={`https://image.tmdb.org/t/p/w500${currentMovie.img}`}
                        alt={currentMovie.title}
                      />
                    )}
                    <h3>{currentMovie.title}</h3>
                    <h4 className="movie-overview">{currentMovie.overview}</h4>
                  </div>
                )}
              </div>
              <button onClick={nextMovie} className="btn-no">✗</button>
              <button onClick={() => {
                nextMovie();
                setlikedMovies();
              }} className="btn-yes" >✓</button>
            </div>
          </div>
        </div>
      </div>

      <div className="remaining">
        <span> {currentIndex + 1} / {movies.length}</span>
        <button onClick={getlikedMovies}>???</button>
      </div>
    </div>
  )
}

export default SelectorCard
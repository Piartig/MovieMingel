import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import ErrorText from './ErrorText';
import './SelectorCard.css'

function SelectorCard() {
  const APIkey = "1d75bc597b095c2b0ce0d472dfa07ca9" // TODO:  privat setzen? + neuer Key 
  const [isFlipped, setIsFlipped] = useState(false) // Drehende Karte
  const [currentIndex, setCurrentIndex] = useState(0) // Index "abfrage"
  const [movies, setMovies] = useState([]) // Film-Liste
  const currentMovie = movies[currentIndex] // Gibt einzelnd die Filme aus der Liste aus
  const [liked, setliked] = useState([]) // Liste der gelikten Filme, weitergabe an download
  const location = useLocation();
  const navigate = useNavigate(); // Zur Weiterleitung, wenn /create aufgerufen wird
  const { activeGenres } = location.state || {}; // Übergabe von "selectcategory"
  const [isDone, setIsDone] = useState(false); // Abfrage zur Beendung

  function toggleFlip() {
    setIsFlipped((prev) => !prev)
  }

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const genreMap = {
          action: 28,
          drama: 18,
          comedy: 35,
          sciencefiction: 878,
          thriller: 53
        }; // Top 5 Kategorien

        const allMovies = []; // Initialisieren der gesamnten FilmListe

        for (let i = 0; i < activeGenres.length; i++) { // Geht so oft durch, wie die activeGenres-Liste lang ist
          const genreId = genreMap[activeGenres[i]];

          const response = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${APIkey}&with_genres=${genreId}&sort_by=vote_average.desc&vote_count.gte=100&language=de`
          ); // API-Abfrage

          const data = await response.json(); // Die API-Abfrage wird als Json ausgegeben, daher setzte ich die Ergenisse in die Liste "MovieList"

          const MovieList = data.results.slice(0, 20).map(movie => ({
            id: movie.id,
            title: movie.title,
            overview: movie.overview,
            img: movie.poster_path,
            rating: movie.vote_average,
            genre: activeGenres[i]
          }));

          allMovies.push(...MovieList); // Legt alle Filme in eine ganze FilmListe mit Filmen aus allen gewählten Kategorien
        }

        setMovies(allMovies);
        console.log('Alle Filme:', allMovies);


      } catch (error) {
        const showError = true;
        console.error("Ladefehler: ", error);

        // Wenn der Ladefehler auftritt 
        function handleError() {
          return (
            <>
              <ErrorText
                text="Verbindungsfehler, überprüfe die Verfügbarkeit der API"></ErrorText>

            </>
          )
        };

        // Wenn Bedingung erfüllt, nur handleError rendern
        if (showError) {
          return handleError();
        }
      }
    };

    if (activeGenres && activeGenres.length > 0) {
      fetchMovies();
    }
  }, [activeGenres]);


  function nextMovie() {
    if (currentIndex + 1 >= movies.length) { // Wenn Einträge leer, weiter zu download
      download()
    } else { setCurrentIndex((latestIndex) => (latestIndex + 1) % movies.length) } // erhöht einen Index um 1 
  }

  function download() {
    setIsDone(true);
  }


  function setlikedMovies() {
    if (currentMovie) {
      setliked((newLike) => [...newLike, currentMovie]) // Für die Übergabe an den Download
    }
  }

  useEffect(() => {
    if (activeGenres === undefined || activeGenres.length === 0) {
      navigate('/selectcategory');
    }
  }, [activeGenres, navigate]) // Weiterleitung zur Kategorie-Auswahl sollte der user direkt auf /create gehen wollen
  if (movies.length === 0) {
    return <div>🎬 Klappe und... </div> // Während der Browser Lädt#
    // !!!Muss noch zu 'nem gif
  }

  const downloadJSON = () => {
    const likedJsonString = JSON.stringify(liked, null, 2); // Macht aus der likedList zu einem JSON-String ("null, 2" zur Einrückung)
    const blob = new Blob([likedJsonString]); // Datei Okjekt als Byte-Array
    const number = Math.random().toString().slice(2, 6) // zufällige Zahl nicht zu lang werden lassen durch slice

    // Download Link
    const url = URL.createObjectURL(blob); // Temporäre url auf das Objekt
    const link = document.createElement('a'); // a-Tag link
    link.href = url; // Verweisung auf die Blob-url
    link.download = `liked_list_${number}.json`; // Navigiert nicht, sondern lädt rundter +  random-Number um die Dateien nicht Umbennenen zu müssen und trotzdem zuweisbare Dateien zu haben
    document.body.appendChild(link) // appendChild setzt es zum Ende von Body, für DOM

    // Download starten
    link.click(); // Mausklick simulation

    // Temporäres Aufräumen 
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

  }


  if (isDone) { // Wenn isDone auf true gesetzt wurde (durch Abfrage ob MovieList zuende ist) wird der Download vorbereitet 
    console.log(liked)
    return (
      <div className="download-screen">
        <h2>Auswahl beendet!</h2>
        <button onClick={downloadJSON}>
          Liste als JSON herunterladen
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className={`flip-card border${isFlipped ? ' is-flipped' : ''}`} id="card">
        <div className="flip-card-inner">
          <div className="flip-card-front">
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
                    <p>Bewertung: {currentMovie.rating.toFixed(1)}</p>
                  </div>
                )}
              </div>
              <button onClick={nextMovie} className="btn-no">✗</button>
              <button onClick={() => {
                nextMovie();
                setlikedMovies();
              }} className="btn-yes">✓</button>
            </div>
          </div>

          <div className="flip-card-back">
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
                    <h3>{currentMovie.title}{" "}
                      <a className="youtube-href"
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(currentMovie.title)}+Film+Trailer+Deutsch`} // Beschreibung auf Google suchen, falls aus TMDB keine Gefunden wurde
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ▶ Youtube
                      </a>
                    </h3>

                    <p className="movie-overview">
                      {currentMovie.overview ? (
                        currentMovie.overview
                      ) : (
                        <a
                          href={`https://google.com/search?q=${encodeURIComponent(currentMovie.title)} Film Beschreibung`} // Beschreibung auf Google suchen, falls aus TMDB keine Gefunden wurde
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Beschreibung Suchen
                        </a>
                      )}
                    </p>
                  </div>
                )}
              </div>
              <button onClick={nextMovie} className="btn-no">✗</button>
              <button onClick={() => {
                nextMovie();
                setlikedMovies();
              }} className="btn-yes">✓</button>
            </div>
          </div>
        </div>
      </div>

      <div className="remaining">
        <span>{currentIndex + 1} / {movies.length}</span>

      </div>
    </div>


  )
}

export default SelectorCard
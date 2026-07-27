import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../assets/components/Header';
import Footer from '../assets/components/Footer';

function Compare() { // Um die Genres passend Deutsch anzuzeigen
    const genreDE = {
        'action': 'Aktion',
        'drama': 'Drama',
        'comedy': 'Komödie',
        'Sciencefiction': 'Sci-fi',
        'thriller': 'Horror',
    };
    
    const [status, setStatus] = useState('');
    const [filesSelected, setFilesSelected] = useState([]);
    const [waiting, setWaiting] = useState([]);
    const [matchingMovies, setMatchingMovies] = useState([]);
    const navigate = useNavigate();

    const inputFileRef = useRef(null);
    const btnUploadRef = useRef(null);
    const fileMax = 5;

    const uploadHandler = () => {
        if (filesSelected.length === 0) return;

        setStatus('Verarbeite...');

        let count = 0;
        const allData = [];

        filesSelected.forEach(file => {
            setWaiting(true)
            const reader = new FileReader();

            reader.onload = function (event) {
                try {
                    const json = JSON.parse(event.target.result);
                    console.log(file.name + ':', json);

                    json.processedAt = new Date().toISOString();
                    allData.push({
                        name: file.name,
                        data: json
                    });
                    setWaiting(false)

                } catch (error) {
                    setStatus('Fehler in ' + file.name + ': Ungültiges JSON');
                    console.log(error);
                }

                count++;
                if (count === filesSelected.length) {
                    setStatus('Fertig: ' + allData.length + ' Dateien verarbeitet');
                    
                    const result = compareAll(allData);
                    setMatchingMovies(result || []);
                    console.log(result);
                }
            };
            reader.readAsText(file);
        });
    };

    const fileChangeHandler = (event) => {
        const files = Array.from(event.target.files);
        setMatchingMovies([]);

        if (files.length > fileMax || !files.every(file => file.name.endsWith('.json'))) {
            setStatus('Max. ' + fileMax + ' JSON-Dateien');
            setFilesSelected([]);
            if (inputFileRef.current) {
                inputFileRef.current.value = '';
            }
            return;
        }

        setFilesSelected(files);
        setStatus(files.length + ' Dateien gewählt');
    };

    function compareAll(allData) {
        if (!Array.isArray(allData) || allData.length === 0) return null;

        const moviesLists = allData.map(item =>
            Array.isArray(item?.data) ? item.data : (item?.data?.likedMovies || [])
        );

        const currentSmallest = moviesLists.reduce((smallest, next) => {
            return next.length < smallest.length ? next : smallest;
        }, moviesLists[0]);

        const remainingData = moviesLists.filter(list => list !== currentSmallest);

        const matchingMovies = currentSmallest.filter(film => {
            return remainingData.every(profil => {
                const likedMovies = profil || [];
                return likedMovies.some(pFilm => pFilm.id === film.id);
            });
        });

        return matchingMovies;
    }

    const handleNoMatches = () => {
        navigate('/resultserror');
    };

    return (
        <>
            <Header />
            <div className="content">
                <div><h1>Comparing Profiles</h1></div>

                <div>
                    <input
                        type="file"
                        ref={inputFileRef}
                        onChange={fileChangeHandler}
                        multiple
                        accept=".json"
                    />
                    <button
                        ref={btnUploadRef}
                        onClick={uploadHandler}
                        disabled={filesSelected.length === 0}
                    >
                        Hochladen
                    </button>
                    <div>{status}</div>
                    <div>{waiting ? <p>⏳</p> : <p> </p>}</div>
                </div>

                <div className="results">
                    {matchingMovies.length > 0 ? (
                        <div>
                            <h2>Gemeinsame Filme ({matchingMovies.length})</h2>
                            {matchingMovies.map((film, index) => (
                                <div key={index}>
                                    {film.img && (
                                        <img
                                            src={`https://image.tmdb.org/t/p/w500${film.img}`}
                                            alt={film.title || film.name}
                                        />
                                    )}
                                    <h3>{film.title || film.name}</h3>
                                    <p>{genreDE[film.genre]}</p>
                                    {film.rating && <p>Bewertung: {film.rating.toFixed(1)}</p>}
                                </div>
                            ))}
                        </div>
                    ) : matchingMovies.length === 0 && !waiting && filesSelected.length > 0 ? (
                        <button onClick={handleNoMatches}>Keine gemeinsamen Filme gefunden - Weiter</button>
                    ) : null}
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Compare;
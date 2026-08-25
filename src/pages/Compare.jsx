import './Compare.css'
import { useRef, useState } from 'react';
import Header from '../assets/components/Header';
import Footer from '../assets/components/Footer';
import ErrorText from '../assets/components/ErrorText';

function Compare() {
    const genreDE = { // Die Titel auf Deutsch für die Anzeige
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

    const inputFileRef = useRef(null); // Wird mithilfe von JSX and ref übergeben
    const btnUploadRef = useRef(null);
    const fileMax = 5; // Maximal nur 5 

    // Upload-Funktion
    const uploadHandler = () => {
        if (filesSelected.length === 0) return; // Verarbeitung Prüfen

        setStatus('Verarbeite...');

        let count = 0; // Zähler der verarbeiteten Dateien
        const allData = []; // Datensammler

        filesSelected.forEach(file => { // Verarbeitet einzelnd
            setWaiting(true)
            const reader = new FileReader(); // Dateninhalt

            reader.onload = function (event) { // Aufgerufen nach lesen der Dateninhalte vom FileReader
                try {
                    const json = JSON.parse(event.target.result); // Parser
                    console.log(file.name + ':', json);

                    json.processedAt = new Date().toISOString(); // Json mit Timestamp
                    allData.push({
                        name: file.name,
                        data: json
                    }); // Gespeicherte gesammelte Dateien
                    setWaiting(false)

                } catch (error) { // Error falls Datei kein JSON
                    setStatus('Fehler in ' + file.name + ': Ungültiges JSON');
                    console.log(error);
                }

                count++;
                if (count === filesSelected.length) {
                    setStatus('Fertig: ' + allData.length + ' Dateien verarbeitet'); // Sobald alle verarbeitet sind

                    const result = compareAll(allData);
                    setMatchingMovies(result || []);
                    console.log(result);
                }
            };
            reader.readAsText(file);
        });
    };

    // Dateiauswahl
    const fileChangeHandler = (event) => {
        const files = Array.from(event.target.files); // Dateien zu einer Liste (fakearray)
        setMatchingMovies([]);

        if (files.length > fileMax || !files.every(file => file.name.endsWith('.json'))) { // Prüfung ob es eine Json-Datei ist und max 5 
            setStatus('Max. ' + fileMax + ' JSON-Dateien'); // Fehlermeldung
            setFilesSelected([]); // Leeren
            if (inputFileRef.current) {
                inputFileRef.current.value = ''; // Input zurücksetzen
            }
            return;
        }

        setFilesSelected(files); // Dateien speichern
        setStatus(files.length + ' Dateien gewählt'); // Status 
    };

    function compareAll(allData) {
        if (!Array.isArray(allData) || allData.length === 0) return null; // Überprüfung ob die Daten leer sind

        // Extrahiere alle likedMovies Listen im richtigen Format
        const moviesLists = allData.map(item =>
            Array.isArray(item?.data) ? item.data : (item?.data?.likedMovies || [])
        );

        const currentSmallest = moviesLists.reduce((smallest, next) => { // Die Basis ist die kleinste Liste
            return next.length < smallest.length ? next : smallest;
        }, moviesLists[0]);

        const remainingData = moviesLists.filter(list => list !== currentSmallest); // Daten außer die kleinste Liste

        const matchingMovies = currentSmallest.filter(film => {
            return remainingData.every(profil => {  // .every() prüft, ob die Bedingung für ALLE restlichen Datensätze (Profile) gilt
                const likedMovies = profil || [];  // profil ist jetzt schon die Liste
                return likedMovies.some(pFilm => pFilm.id === film.id);  // .some() prüft, ob mindestens ein Film im Profil die gleiche ID hat
            });
        });

        return matchingMovies;
    }

    // Wenn keine gemeinsamen Filme gefunden wurden, Information und Tipp
    function handleNoMatches() {
        return (
            <>
                <Header />
                <ErrorText
                    text="Keine Matches gefunden, starte den nächsten Versuch evtl. mit mehr Kategorien"></ErrorText>
                <Footer />
            </>
        )
    };

    // Prüfen ob die Bedingung für "keine Matches" erfüllt ist
    const showNoMatches = matchingMovies.length === 0 && !waiting && filesSelected.length > 0;

    // Wenn Bedingung erfüllt, nur handleNoMatches rendern
    if (showNoMatches) {
        return handleNoMatches();
    }
    
    return (
        <>
            <Header />
            <div className="content">
                <div className="content-compare">
                    {/* Nur anzeigen wenn keine Ergebnisse da sind */}
                    {matchingMovies.length === 0 && (
                        <label>
                            <div>{status}</div>
                            <div>{waiting ? <p>📤</p> : <p> </p>}</div>
                            <input
                                className="in-upload"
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
                        </label>
                    )}

                    <div className="results">
                        {matchingMovies.length > 0 ? (
                            <div className="stack-compare" >
                                <h2>Gemeinsame Filme ({matchingMovies.length})</h2>
                                {matchingMovies.map((film, index) => (
                                    <div className="group-compare" key={index}>
                                        {film.img && (
                                            <img
                                                src={`https://image.tmdb.org/t/p/w500${film.img}`}
                                                alt={film.title || film.name}
                                            />
                                        )}
                                        <h3>{film.title || film.name}</h3>
                                        <p>{genreDE[film.rating]}</p>
                                        {film.rating && <p>Bewertung: {film.rating.toFixed(1)}</p>}
                                    </div>
                                ))}
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Compare;
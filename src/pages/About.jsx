import './About.css'
import Header from '../assets/components/Header';
import Footer from '../assets/components/Footer';

function About() {
    const instructions = [
        <>
            <strong>1. Einstieg & Genre-Wahl</strong>
            <br />
            Starten Sie mit „Profil erstellen“ und haken Sie mindestens zwei
            bevorzugte Film-Kategorien (z. B. Action, Comedy) an.
        </>,
        <>
            <strong>2. Filme bewerten</strong>
            <br />
            Gehen Sie die Filmkarten durch: Dreh-Symbol (oben rechts): Karte
            wenden für Beschreibung und Trailer. Kreuz oder Haken: Film zur
            Favoritenliste hinzufügen oder verwerfen
        </>,
        <>
            <strong>3. Profil speichern & teilen</strong>
            <br />
            Klicken Sie am Ende auf „Profil herunterladen“. Schicken Sie Ihre
            gespeicherte Datei an Ihre Mitspieler, oder sammeln Sie die Dateien ein.
        </>,
        <>
            <strong>4. Vergleichen & Ergebnis</strong>
            <br />
            öffnen Sie „Profile vergleichen“, lädt bis zu 5 Profil-Dateien hoch
            und startet den Abgleich!
            <br />
            <br />
            <strong><em>Treffer:</em></strong> Alle gemeinsam gelikten Filme werden mit
            Bild, Titel und Bewertung angezeigt.
            <br />
            <strong><em>Keine Treffer:</em></strong> Sie erhalten einen Hinweis, eine neue
            Runde mit mehr Kategorien zu starten.
        </>
    ];

    return (
        <>
            <Header />
            <div className="content-about">
                <div className="stack-about">
                    {instructions.map((instruction, index) => (
                        <div className="group-about">
                            <p className="instruction" key={index}>{instruction}</p>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
}

export default About;
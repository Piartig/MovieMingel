import './Header.css'
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Hamburger from 'hamburger-react'


const TITLE_MAP = { /* Die Titel in einer Map speichern für leichten zugang */
    '/': 'Willkommen',
    '/about': ' Anleitung ',
    '/selectcategory': ' Profil anlegen ',
    '/compare': ' Profile vergleichen ',
    '/create': ' Prioritätenliste erstellen ',
    '/results': ' Ergebnisse ',
    '/resultserror': ' Fehler ',
};


function HamburgerComp() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Icon, zum öffnen, außerhalb des Menüs */}
            <div className="burger-placement">
                <Hamburger
                    size={20}
                    toggled={open}
                    toggle={setOpen}
                    color={"#f5eded"}
                />
            </div>


            {open && <nav className="nav-openMenu">
                <a href="/" className="nav-link-DEV">Start</a>
                <a href="about" className="nav-link">Über MovieMingle</a>
                <a href="/selectcategory" className="nav-link">Profil anlegen</a>
                <a href="/compare" className="nav-link" handle="title: ">Profile vergleichen</a>
                
            </nav>}
        </>
    )
}


function Header() {
    const location = useLocation();
    const title = TITLE_MAP[location.pathname] || 'MovieMingle'; // Titel holen

    return (
        <header>
            <h1 className="h1-appName">
                <a href="/">MovieMingle</a>
                <h2 className="h2-currentSide">{title}</h2> {/*Titel einfügen*/}
            </h1>
            <HamburgerComp />
        </header>
    );
}

export default Header;
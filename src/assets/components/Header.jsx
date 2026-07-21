import './Header.css'
import { useState } from 'react';
import Hamburger from 'hamburger-react'

function HamburgerComp() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Icon bleibt immer sichtbar - AUSSERHALB des Menüs */}
            <div className="burger-placement">
                <Hamburger
                    size={20}
                    toggled={open}
                    toggle={setOpen}
                    color={"#f5eded"}
                />
            </div>

            {/* Menü wird separat gerendert */}
            {open && <nav className="nav-openMenu">
                <a href="about" className="nav-link">Über MovieMingle</a>
                <a href="/selectcategory" className="nav-link">Profil anlegen</a>
                <a href="/compare" className="nav-link">Profile vergleichen</a>
                <a href="/" className="nav-link-DEV">Home</a>
                <a href="/create" className="nav-link-DEV">Karte</a>
                <a href="/results" className="nav-link-DEV">Ergebnisse</a>
                <a href="/resultserror" className="nav-link-DEV">ERROR keine Ergebnisse sadface</a>
            </nav>}
        </>
    )
}

function Header() {
    return (
        <header>
            <h1 className="h1-currentSide">MovieMingel</h1>
            <HamburgerComp />
        </header>
    )
}

export default Header
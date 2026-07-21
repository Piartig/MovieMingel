import './Header.css'
import { useState } from 'react';
import Hamburger from 'hamburger-react'
'use client';

function HamburgerComp(){
    const [open, setOpen] = useState(false);
    return (
        <div className = "burger-placement">
            <Hamburger
                size={20}
                toggled={open}
                toggle={setOpen}
            />
            {open && <div className="openMenu">
                <a href="create">Profil anlegen</a>
                <a href="/">Home</a>
            </div>}
        </div>
    )
}

function Header(){
    return(
    <header>
      <h1 className="h1-currentSide">MovieMingel</h1>
      <HamburgerComp></HamburgerComp>
    </header>
    )
}
export default Header

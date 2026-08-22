import './SelectCategory.css'
import Header from '../assets/components/Header';
import Footer from '../assets/components/Footer';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SelectCategory() {
    const navigator = useNavigate();
    
    const [checkbox, setCheckboxed] = useState({
        action: false,
        drama: false,
        comedy: false,
        sciencefiction: false,
        thriller: false
    });

    const genreLabels = {
        action: 'Action',
        drama: 'Drama',
        comedy: 'Comedy',
        sciencefiction: 'Science Fiction',
        thriller: 'Thriller'
    };

    const changeHandler = (event) => {
        const { name, checked } = event.target;
        setCheckboxed((prev) => ({
            ...prev,
            [name]: checked
        }));
    };

    const nextPageHandler = () => {
        const selectedGenres = Object.keys(checkbox).filter(key => checkbox[key]);
        
        /* if (selectedGenres.length < 2) {
            alert('Bitte wähle mindestens zwei Kategorien aus!'); // TODO: AKTIVIEREN !! DEAKTIVIER WÄHREND DES ENTWICKELNS ANMACHEN
            return;
        } */
        
        navigator('/create', { 
            state: { 
                selectedCategories: checkbox,
                activeGenres: selectedGenres
            } 
        });
    };

    return (
        <>
            <Header />
            <div className="content">
                <div className="stack-category">
                    <div className="explain">
                        <p>Wähle mindestens 2 Kategorien um zu starten! </p>
                    </div>
                    <div className="group-category">
                        {Object.keys(checkbox).map((key) => (
                            <label key={key} className="checkboxBox">
                                <input
                                    className = "cbx-category"
                                    type="checkbox"
                                    name={key}
                                    checked={checkbox[key]}
                                    onChange={changeHandler}
                                />
                                {genreLabels[key] || key}
                            </label>
                        ))}
                    </div>
                    <button className="btn-next" onClick={nextPageHandler}>
                        Mit gewählten Kategorien starten
                    </button>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default SelectCategory;
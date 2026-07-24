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
                {Object.keys(checkbox).map((key) => (
                    <label key={key}>
                        <input
                            type="checkbox"
                            name={key}
                            checked={checkbox[key]}
                            onChange={changeHandler}
                        />
                        {genreLabels[key] || key}
                    </label>
                ))}
                <button onClick={nextPageHandler}>
                    Mit gewählten Kategorien starten
                </button>
            </div>
            <Footer />
        </>
    );
}

export default SelectCategory;
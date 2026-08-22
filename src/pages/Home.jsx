import './Home.css'
import Header from '../assets/components/Header';
import Footer from '../assets/components/Footer';
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();
    const handleCreateButton = () => {
        navigate('/selectcategory');
    };
    const handleCompareButton = () => {
        navigate('/compare');
    };

    return (
        <>
            <Header />
            <div className="content">
                <div className="stack-home">
                    <div className="group-home">
                        <div className="create-route border">
                            <p>Profil Erstellen</p>
                            <button className="btn-create" onClick={handleCreateButton}>📝</button>
                        </div>
                        <div className="compare-route border">
                            <p>Profile Vergleichen</p>
                            <button className="btn-compare" onClick={handleCompareButton}>🔎</button>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
} export default Home


import Header from '../assets/components/Header';
import Footer from '../assets/components/Footer';
import SelectorCard from '../assets/components/SelectorCard';

function CreateProfile() {
  return (
    <>
      <Header />
      <div className="content">
        <h1> ... Weiterleitung von SelectCategory (eigentlich nicht in der Navbar) </h1>
        <SelectorCard />
      </div>
      <Footer />
    </>
  )
} export default CreateProfile
import './App.css'
import SelectorCard from './assets/components/SelectorCard';
import Header from './assets/components/Header';
import Footer from './assets/components/Footer';

function App() {

  return (

    <>
      <Header/>
      <div className="content">
      <SelectorCard />
      </div>
      <Footer/>
    </>
  )
}

export default App

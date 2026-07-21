import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import About from './pages/About';
import Home from './pages/Home';
import Compare from './pages/Compare';
import SelectCategory from './pages/SelectCategory';
import Results from './pages/Results';
import ResultsERROR from './pages/ResultsERROR';


import CreateProfile from './pages/CreateProfile';


function App() {

  return (
    <Router>
      <Routes>
        <Route>
          <Route path="/about" element={<About />} />
          <Route path="/" element={<Home />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/selectcategory" element={<SelectCategory />} />
            <Route path="/create" element={<CreateProfile />} />
            <Route path="/results" element={<Results />} />
            <Route path="/resultserror" element={<ResultsERROR />} />
        </Route>
      </Routes>
    </Router>

  )
}

export default App

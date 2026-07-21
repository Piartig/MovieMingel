import './App.css'
import { BrowserRouter as Router, Route, Routes} from "react-router-dom"
import Home from './pages/Home';
import CreateProfile from './pages/CreateProfile';


function App() {

  return (
    <Router>
      <Routes>
        <Route>
          <Route path = "/" element = {<Home/>}/>
          <Route path = "/create" element = {<CreateProfile/>}/>
        </Route>
      </Routes>
    </Router>

  )
}

export default App

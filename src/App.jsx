import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from "./pages/About"
import AppLayout from "./ui/AppLayout"
import Contacts from "./pages/Contacts"


function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route element={<AppLayout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="project" element={<Projects/>}/>
          <Route path="about" element={<About/>}/>
          <Route path="contacts" element={<Contacts/>}/>

        </Route>
      </Routes>
      
      
      </BrowserRouter>
      
    </div>
  )
}

export default App

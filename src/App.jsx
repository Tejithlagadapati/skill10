import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router} from 'react-router-dom'
import NavBar from './pages/NavBar'

function App() {
  

  return (
    <>
      <h2 style={{textAlign:"center"}}>React With Spring Boot CRUD Operations</h2>
        <Router>
            <NavBar/>
        </Router>
    </>
  )
}

export default App

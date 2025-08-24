import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Home from './components/Home';
import "@fontsource/poppins";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import DressWomen from './components/dresswomen/DressWomen';


export default function App() {
  return (
    <div>

   <Router>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/dresswomen" element={<DressWomen/>} />
         
         
    
        
        
    
        

        </Routes>
      </Router>

    </div>
  )
}

import React from 'react'
import {BrowserRouter, Router, Route} from 'react-router-dom'
import './App.css'
import Index from './Route'
import Home from '../Pages/home'
import Registration from '../Pages/registration'
import Login from '../Pages/login'
import Card from '../Pages/card'

function App() {


  return (
       <BrowserRouter>
    <Router>
        <Route path='/' element={<Home/>}/>
        <Route path='/registration' element={<Registration/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/card' element={<Card/>}/>
        <Route path='/error' element={<Error/>}/>
    </Router>

    </BrowserRouter>
  
  )


}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import  "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import Navbar from './Navbar'
import Home from './Home'
import { BrowserRouter , Route , Routes } from 'react-router-dom'
import AddUser from './AddUser'
import EditUser from './EditUser'

function App() {


  return (

    <>
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />}/>
        <Route exact path="/adduser" element={<AddUser />}/>
        <Route exacct path="/edituser/:id" element={<EditUser />}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

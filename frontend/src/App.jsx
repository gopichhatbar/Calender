import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Calendar from './Components/Calender'
import Register from './Components/Register'
import Login from './Components/Login'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";


function App() {
  // const [count, setCount] = useState(0)
 function IsLoggedIn({ children }) {
    const isLoggedIn = JSON.parse(localStorage.getItem("LoggedIn") || "false");
    return isLoggedIn ? children : <Navigate to="/login" replace />;
  }
  
  return (
    <>
    <Routes>
      <Route path='/'>
          <Route index element={<IsLoggedIn><Calendar/></IsLoggedIn>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/login' element={<Login/>}/>
      </Route>
    </Routes>
    </>
  )
}

export default App

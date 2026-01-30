
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'

import './App.css'
import LandingPages from './pages/LandingPages'
import History from './pages/History'
import PageNotFound from './pages/PageNotFound'
import ResumeInstruction from './pages/ResumeInstruction'
import Header from './components/Header'
import Footer from './components/Footer'
import UserForm from './pages/UserForm'


function App() {
  const valid=[
    '/',
    '/history',
    '/instruction',
    '/form'
  ]
  const shouldShow=valid.includes(location.pathname)
  const notshow=!shouldShow

  console.log("current path:",location.pathname);
  console.log("Show Header/Footer:",shouldShow);
  

  return (
    <>
    {!notshow && <Header/>}
    <Routes>
      <Route path='/' element={<LandingPages/>}></Route>
      <Route path='/history' element={<History/>}></Route>
      <Route path='/*' element={<PageNotFound/>}></Route>
      <Route path='/instruction' element={<ResumeInstruction/>}></Route>
      <Route path='/header' element={<Header/>}></Route>
      <Route path='/footer' element={<Footer/>}></Route>
      <Route path='/form' element={<UserForm/>}></Route>
      
    </Routes>
    {!notshow && <Footer/>}
 
    </>
  )
}

export default App

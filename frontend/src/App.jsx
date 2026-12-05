import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar/Navbar.jsx'
import HomePage from './pages/home/Home.jsx'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import SignInPage from './pages/sign_in/SignIn.jsx'

function App() {
  const [page, setPage] = useState("home")

  return (
    <>
      <Navbar setPage={setPage} />
      {page === "home" && <HomePage />}
      {page === "signup" && <SignUpPage />}
      {page === "signin" && <SignInPage setPage={setPage} />}
    </>
  )
}

export default App

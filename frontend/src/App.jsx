import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar/Navbar.jsx'
import HomePage from './pages/home/Home.jsx'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import SignInPage from './pages/sign_in/SignIn.jsx'
import ProfilePage from './pages/profile/Profile.jsx'
import ForgotPasswordPage from './pages/forgot_password/ForgotPassword.jsx'

function App() {
  const [page, setPage] = useState("home")
  const [user, setUser] = useState("")

  return (
    <>
      <Navbar setPage={setPage} user={user} setUser={setUser} />
      {page === "home" && <HomePage user={user} />}
      {page === "signup" && <SignUpPage setPage={setPage} />}
      {page === "signin" && <SignInPage setPage={setPage} setUser={setUser} />}
      {page === "profile" && <ProfilePage user={user} />}
      {page === "forgot" && <ForgotPasswordPage />}
    </>
  )
}

export default App

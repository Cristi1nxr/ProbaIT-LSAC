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
  const [userEmail, setUserEmail] = useState("")
  const [userPoza, setUserPoza] = useState("")

  return (
    <>
      <Navbar setPage={setPage} user={user} setUser={setUser} />
      {page === "home" && <HomePage user={user} />}
      {page === "signup" && <SignUpPage setPage={setPage} />}
      {page === "signin" && <SignInPage setPage={setPage} setUser={setUser} setUserEmail={setUserEmail} setUserPoza={setUserPoza} />}
      {page === "profile" && <ProfilePage user={user} userEmail={userEmail} setUser={setUser} userPoza={userPoza} setUserPoza={setUserPoza} />}
      {page === "forgot" && <ForgotPasswordPage />}
    </>
  )
}

export default App

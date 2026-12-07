import "./SignIn.css"
import { useState } from "react"
import Input from "../sign_up/Input/Input.jsx"
import turtle from "../../assets/turtle.png"
import persoane from "../../assets/persoane.png"
import selfiestick from "../../assets/selfiestick.png"
import mailIcon from "../../assets/email.svg"
import lockIcon from "../../assets/lock.svg"

const server = "http://localhost:9999"

export default function SignInPage(props) {
  const { setPage, setUser, setUserEmail, setUserPoza } = props

  const [email, setEmail] = useState("")
  const [parola, setParola] = useState("")

  async function handleLogIn() {
    const raspuns = await fetch(server + "/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, parola }),
    })
    console.log(raspuns.status)

    if (raspuns.status === 200) {
      const date = await raspuns.json()
      setUser(date.name)
      setUserEmail(date.email)
      setUserPoza(date.poza)
      setPage("home")
    } else {
      alert("Email sau parola gresita")
    }
  }

  return (
    <div className="signin-page">
      <img src={turtle} className="signin-turtle" />
      <img src={persoane} className="signin-persoane" />
      <img src={selfiestick} className="signin-selfiestick" />

      <div className="signin-card">
        <p className="signin-title">Bine ai revenit <br /> influencer IT!</p>
        <div className="signin-inputs">
          <Input text="E-mail" image={mailIcon} type="text" setThing={setEmail} />
          <Input text="Password" image={lockIcon} type="password" setThing={setParola} />
        </div>
        <button className="signin-button" onClick={handleLogIn}>Log in</button>

        <a href="#" className="signin-forgot" onClick={() => setPage("forgot")}>Forgot password</a>
        <p className="signin-noaccount">
          No account? Press here to <a href="#" onClick={() => setPage("signup")}>sign up</a>.
        </p>
      </div>
    </div>
  )
}

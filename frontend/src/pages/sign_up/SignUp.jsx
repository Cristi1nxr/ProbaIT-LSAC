import "./SignUp.css"
import { useState } from "react"
import Input from "./Input/Input.jsx"
import turtle from "../../assets/turtle.png"
import persoane from "../../assets/persoane.png"
import selfiestick from "../../assets/selfiestick.png"
import userIcon from "../../assets/user.svg"
import phoneIcon from "../../assets/phone.svg"
import mailIcon from "../../assets/email.svg"
import lockIcon from "../../assets/lock.svg"

const server = "http://localhost:9999"

export default function SignUpPage(props) {
  const { setPage } = props

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [parola, setParola] = useState("")
  const [confirm, setConfirm] = useState("")

  async function handleSignUp() {
    if (parola !== confirm) {
      alert("Parolele nu coincid")
      return
    }
    const raspuns = await fetch(server + "/user-post", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, phone, email, parola }),
    })
    console.log(raspuns.status)

    if (raspuns.status === 200) {
      alert("Cont creat! Acum te poti loga.")
      setPage("signin")
    } else {
      alert("Exista deja un cont cu emailul asta")
    }
  }

  return (
    <div className="signup-page">
      <img src={turtle} className="signup-turtle" />
      <img src={persoane} className="signup-persoane" />
      <img src={selfiestick} className="signup-selfiestick" />

      <div className="signup-card">
        <p className="signup-title">Pregatit sa devii influencer IT?</p>
        <div className="signup-inputs">
          <Input text="Full name" image={userIcon} type="text" setThing={setName} />
          <Input text="Telephone" image={phoneIcon} type="text" setThing={setPhone} />
          <Input text="E-mail" image={mailIcon} type="text" setThing={setEmail} />
          <Input text="Password" image={lockIcon} type="password" setThing={setParola} />
          <Input text="Confirm Password" image={lockIcon} type="password" setThing={setConfirm} />
        </div>
        <button className="signup-button" onClick={handleSignUp}>Sign up</button>
      </div>
    </div>
  )
}
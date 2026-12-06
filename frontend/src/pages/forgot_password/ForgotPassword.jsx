import "./ForgotPassword.css"
import { useState } from "react"
import Input from "../sign_up/Input/Input.jsx"
import turtle from "../../assets/turtle.png"
import persoane from "../../assets/persoane.png"
import selfiestick from "../../assets/selfiestick.png"
import mailIcon from "../../assets/email.svg"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")

  function handleSend() {
    console.log(email)
    alert("Ti-am trimis un email pe " + email)
  }

  return (
    <div className="forgot-page">
      <img src={turtle} className="forgot-turtle" />
      <img src={persoane} className="forgot-persoane" />
      <img src={selfiestick} className="forgot-selfiestick" />

      <div className="forgot-card">
        <p className="forgot-title">Forgot password</p>
        <div className="forgot-input">
          <Input text="E-mail" image={mailIcon} type="text" setThing={setEmail} />
        </div>
        <button className="forgot-button" onClick={handleSend}>Send</button>
      </div>
    </div>
  )
}

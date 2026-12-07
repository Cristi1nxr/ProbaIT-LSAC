import "./EditProfile.css"
import { useState } from "react"

const server = "http://localhost:9999"

export default function EditProfile(props) {
  const { userEmail, setUser, setUserPoza, setShowEditProfile } = props

  const [name, setName] = useState("")
  const [poza, setPoza] = useState("")

  async function handleSave() {
    if (name === "") {
      alert("Pune un nume")
      return
    }

    const raspuns = await fetch(server + "/user-edit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: userEmail, name: name, poza: poza }),
    })

    if (raspuns.status === 200) {
      const date = await raspuns.json()
      setUser(date.name)
      setUserPoza(date.poza)
      setShowEditProfile(false)
    }
  }

  return (
    <div className="editprofile-card">
      <button className="editprofile-close" onClick={() => setShowEditProfile(false)}>✕</button>

      <p className="editprofile-title">Edit Profile</p>

      <input type="text" placeholder="Name:" onChange={(e) => setName(e.target.value)} />

      <p className="editprofile-text">Alege o poza de profil:</p>
      <div className="editprofile-poze">
        <img src="/avatar1.png" className={poza === "/avatar1.png" ? "aleasa" : ""} onClick={() => setPoza("/avatar1.png")} />
        <img src="/avatar2.png" className={poza === "/avatar2.png" ? "aleasa" : ""} onClick={() => setPoza("/avatar2.png")} />
        <img src="/avatar3.png" className={poza === "/avatar3.png" ? "aleasa" : ""} onClick={() => setPoza("/avatar3.png")} />
      </div>

      <button className="editprofile-button" onClick={handleSave}>Save</button>
    </div>
  )
}

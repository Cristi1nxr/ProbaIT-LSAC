import "./CreatePost.css"
import { useState } from "react"

const server = "http://localhost:9999"

export default function CreatePost(props) {
  const { setShowCreatePost, userEmail, incarcaVlogs } = props

  const [link, setLink] = useState("")
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [tags, setTags] = useState("")

  async function handlePost() {
    if (link === "" || name === "") {
      alert("Pune link-ul si numele video-ului")
      return
    }

    const raspuns = await fetch(server + "/vlog-post", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        titlu: name,
        descriere: description,
        tags: tags,
        link: link,
        autor: userEmail,
      }),
    })
    console.log(raspuns.status)

    incarcaVlogs()
    setShowCreatePost(false)
  }

  return (
    <div className="createpost-card">
      <button className="createpost-close" onClick={() => setShowCreatePost(false)}>✕</button>

      <div className="createpost-upload">
        {link === "" && <p>Pune link-ul de Google Drive</p>}
        {link !== "" && <iframe src={link.replace("/view", "/preview")}></iframe>}
      </div>

      <div className="createpost-form">
        <input type="text" placeholder="Google Drive link:" onChange={(e) => setLink(e.target.value)} />
        <input type="text" placeholder="Video name:" onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder="Description:" onChange={(e) => setDescription(e.target.value)} />
        <input type="text" placeholder="Tags:" onChange={(e) => setTags(e.target.value)} />
        <button className="createpost-button" onClick={handlePost}>Post vlog</button>
      </div>
    </div>
  )
}

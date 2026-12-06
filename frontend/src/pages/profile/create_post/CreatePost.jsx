import "./CreatePost.css"
import { useState } from "react"

export default function CreatePost(props) {
  const { setShowCreatePost } = props

  const [video, setVideo] = useState(null)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [tags, setTags] = useState("")

  function handlePost() {
    console.log(video, name, description, tags)
    setShowCreatePost(false)
  }

  return (
    <div className="createpost-card">
      <button className="createpost-close" onClick={() => setShowCreatePost(false)}>✕</button>

      <div className="createpost-upload">
        <label className="createpost-upload-button">
          Upload video
          <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0])} />
        </label>
        {video && <p>{video.name}</p>}
      </div>

      <div className="createpost-form">
        <input type="text" placeholder="Video name:" onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder="Description:" onChange={(e) => setDescription(e.target.value)} />
        <input type="text" placeholder="Tags:" onChange={(e) => setTags(e.target.value)} />
        <button className="createpost-button" onClick={handlePost}>Post vlog</button>
      </div>
    </div>
  )
}

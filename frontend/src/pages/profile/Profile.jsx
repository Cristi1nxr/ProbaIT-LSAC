import "./Profile.css"
import { useState } from "react"
import CreatePost from "./create_post/CreatePost.jsx"
import VideoPopup from "./video_popup/VideoPopup.jsx"
import turtle from "../../assets/turtle.png"
import persoane from "../../assets/persoane.png"
import selfiestick from "../../assets/selfiestick.png"
import camera from "../../assets/cameraicon.png"
import play from "../../assets/iconplay.png"
import filter from "../../assets/iconfilter.png"

const vlogsDeProba = [
  { id: 1, titlu: "Prima zi la LSAC", vizualizari: "120", descriere: "Cum a fost prima sedinta", tags: "LSAC" },
  { id: 2, titlu: "Workshop de React", vizualizari: "85", descriere: "Am facut primul site", tags: "IT" },
  { id: 3, titlu: "Hackathon 2026", vizualizari: "210", descriere: "24 de ore de cod", tags: "IT" },
  { id: 4, titlu: "Teambuilding", vizualizari: "64", descriere: "Iesire cu echipa", tags: "LSAC" },
  { id: 5, titlu: "Setup-ul meu", vizualizari: "47", descriere: "Ce folosesc ca sa programez", tags: "IT" },
  { id: 6, titlu: "Proba de IT", vizualizari: "30", descriere: "Cum am facut proba", tags: "IT" },
]

export default function ProfilePage(props) {
  const { user } = props

  const [showCreatePost, setShowCreatePost] = useState(false)
  const [vlogs, setVlogs] = useState(vlogsDeProba)
  const [vlogAles, setVlogAles] = useState(null)

  function handleDelete() {
    setVlogs(vlogs.filter((vlog) => vlog.id !== vlogAles.id))
    setVlogAles(null)
  }

  return (
    <div className="profile-page">
      <img src={turtle} className="profile-turtle" />
      <img src={persoane} className="profile-persoane" />
      <img src={selfiestick} className="profile-selfiestick" />

      {showCreatePost && <CreatePost setShowCreatePost={setShowCreatePost} />}

      {!showCreatePost && (
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              <img src={camera} />
            </div>
            <div>
              <p className="profile-name">{user}</p>
              <div className="profile-info">
                <p className="profile-subscribers">Subscribers : 0</p>
                <button className="profile-button">Edit Profile</button>
              </div>
            </div>
          </div>

          <div className="profile-bar">
            <button className="profile-button" onClick={() => setShowCreatePost(true)}>
              Create Post
            </button>
            <p className="profile-title">My Vlogs</p>
            <button className="profile-button">
              <img src={filter} className="profile-filter-icon" /> Filters
            </button>
          </div>

          <div className="profile-vlogs">
            {vlogs.map((vlog) => (
              <div className="vlog-card" key={vlog.id}>
                <div className="vlog-thumbnail">
                  <img src={play} />
                </div>
                <div className="vlog-title">
                  <p>{vlog.titlu}</p>
                  <p className="vlog-dots" onClick={() => setVlogAles(vlog)}>⋮</p>
                </div>
                <p className="vlog-views">▶ {vlog.vizualizari}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {vlogAles !== null && (
        <VideoPopup vlog={vlogAles} setVlogAles={setVlogAles} handleDelete={handleDelete} />
      )}
    </div>
  )
}

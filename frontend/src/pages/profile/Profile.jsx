import "./Profile.css"
import { useState, useEffect } from "react"
import CreatePost from "./create_post/CreatePost.jsx"
import VideoPopup from "./video_popup/VideoPopup.jsx"
import EditProfile from "./edit_profile/EditProfile.jsx"
import turtle from "../../assets/turtle.png"
import persoane from "../../assets/persoane.png"
import selfiestick from "../../assets/selfiestick.png"
import camera from "../../assets/cameraicon.png"
import play from "../../assets/iconplay.png"
import filter from "../../assets/iconfilter.png"

const server = "http://localhost:9999"

export default function ProfilePage(props) {
  const { user, userEmail, setUser, userPoza, setUserPoza } = props

  const [showCreatePost, setShowCreatePost] = useState(false)
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [vlogs, setVlogs] = useState([])
  const [vlogAles, setVlogAles] = useState(null)

  async function incarcaVlogs() {
    const raspuns = await fetch(server + "/vlogs-user", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ autor: userEmail }),
    })
    const date = await raspuns.json()
    setVlogs(date)
  }

  useEffect(() => {
    incarcaVlogs()
  }, [])

  async function handleDelete(id) {
    await fetch(server + "/vlog-delete", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: id }),
    })
    setVlogAles(null)
    incarcaVlogs()
  }

  return (
    <div className="profile-page">
      <img src={turtle} className="profile-turtle" />
      <img src={persoane} className="profile-persoane" />
      <img src={selfiestick} className="profile-selfiestick" />

      {showCreatePost && (
        <CreatePost setShowCreatePost={setShowCreatePost} userEmail={userEmail} incarcaVlogs={incarcaVlogs} />
      )}

      {showEditProfile && (
        <EditProfile userEmail={userEmail} setUser={setUser} setUserPoza={setUserPoza} setShowEditProfile={setShowEditProfile} />
      )}

      {!showCreatePost && !showEditProfile && (
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {!userPoza && <img src={camera} />}
              {userPoza && <img src={userPoza} className="profile-poza" />}
            </div>
            <div>
              <p className="profile-name">{user}</p>
              <div className="profile-info">
                <p className="profile-subscribers">Subscribers : 0</p>
                <button className="profile-button" onClick={() => setShowEditProfile(true)}>Edit Profile</button>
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
            {vlogs.length === 0 && <p>Nu ai inca niciun vlog. Apasa pe Create Post.</p>}
            {vlogs.map((vlog) => (
              <div className="vlog-card" key={vlog._id}>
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

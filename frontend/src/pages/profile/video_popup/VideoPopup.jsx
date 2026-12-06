import "./VideoPopup.css"
import play from "../../../assets/iconplay.png"

export default function VideoPopup(props) {
  const { vlog, setVlogAles, handleDelete } = props

  return (
    <div className="videopopup-card">
      <button className="videopopup-close" onClick={() => setVlogAles(null)}>✕</button>

      <div className="videopopup-top">
        <div className="videopopup-video">
          <img src={play} />
        </div>

        <div className="videopopup-info">
          <p>Video name: <span>{vlog.titlu}</span></p>
          <p>Description: <span>{vlog.descriere}</span></p>
          <p>Tags: <span>{vlog.tags}</span></p>
        </div>
      </div>

      <button className="videopopup-delete" onClick={handleDelete}>Delete video</button>
    </div>
  )
}

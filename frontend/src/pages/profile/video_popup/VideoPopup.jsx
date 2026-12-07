import "./VideoPopup.css"

export default function VideoPopup(props) {
  const { vlog, setVlogAles, handleDelete } = props

  return (
    <div className="videopopup-card">
      <button className="videopopup-close" onClick={() => setVlogAles(null)}>✕</button>

      <div className="videopopup-top">
        <div className="videopopup-video">
          <iframe src={vlog.link.replace("/view", "/preview")}></iframe>
        </div>

        <div className="videopopup-info">
          <p>Video name: <span>{vlog.titlu}</span></p>
          <p>Description: <span>{vlog.descriere}</span></p>
          <p>Tags: <span>{vlog.tags}</span></p>
        </div>
      </div>

      <button className="videopopup-delete" onClick={() => handleDelete(vlog._id)}>Delete video</button>
    </div>
  )
}

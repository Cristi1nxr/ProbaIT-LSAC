import "./Input.css"

export default function Input(props) {
  const { text, image, type, setThing } = props

  const handleChange = (e) => {
    setThing(e.target.value)
  }

  return (
    <div className="input-wrapper">
      <img src={image} />
      <input type={type} placeholder={text} onChange={handleChange} />
    </div>
  )
}

import "./Navbar.css"
import logo from "../../assets/logo-alb.svg"

export default function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => setPage("home")}>
        Vlog <img src={logo} className="navbar-logo-it" />
      </div>
      <div className="navbar-links">
        <button>Search</button>
        <button onClick={() => setPage("signin")}>Login</button>
        <button className="navbar-register" onClick={() => setPage("signup")}>Register</button>
      </div>
    </nav>
  )
}

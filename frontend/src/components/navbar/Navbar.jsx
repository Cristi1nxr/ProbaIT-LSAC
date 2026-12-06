import "./Navbar.css"
import logo from "../../assets/logo-alb.svg"

export default function Navbar(props) {
  const { setPage, user, setUser } = props

  function handleLogout() {
    setUser("")
    setPage("home")
  }

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => setPage("home")}>
        Vlog <img src={logo} className="navbar-logo-it" />
      </div>

      {user === "" && (
        <div className="navbar-links">
          <button>Search</button>
          <button onClick={() => setPage("signin")}>Login</button>
          <button onClick={() => setPage("signup")}>Register</button>
        </div>
      )}

      {user !== "" && (
        <div className="navbar-links">
          <button>Search</button>
          <button onClick={() => setPage("profile")}>Profil</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  )
}

import "./Home.css"
import turtle from "../../assets/turtle.png"
import persoane from "../../assets/persoane.png"
import selfiestick from "../../assets/selfiestick.png"
import logo from "../../assets/logo.svg"
import chenar from "../../assets/chenar.png"
import vlogs from "../../assets/VLOGS.png"
import socials from "../../assets/socials.png"

export default function HomePage() {
  return (
    <div className="home">
      {/* sectiunea de sus: testoasa, logo, selfie stick */}
      <section className="home-hero">
        <img src={chenar} className="hero-chenar" />
        <img src={turtle} className="hero-turtle" />
        <img src={persoane} className="hero-persoane" />
        <img src={selfiestick} className="hero-selfiestick" />

        <div className="hero-logo">
          <img src={logo} className="hero-logo-it" />
          <img src={vlogs} className="hero-logo-vlogs" />
        </div>
      </section>

      {/* banda albastra */}
      <section className="home-banner">
        <p>Bine ai venit la platforma de vloguri a departamentului de IT!</p>
      </section>

      {/* sectiunea de jos */}
      <section className="home-bottom">
        <img src={selfiestick} className="bottom-selfiestick" />
        <img src={turtle} className="bottom-turtle" />
        <img src={persoane} className="bottom-persoane" />

        <div className="home-socials">
          <img src={socials} />
        </div>
      </section>
    </div>
  )
}

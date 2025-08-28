import { useState } from "react";
import "./App.css";

export default function App() {
  const [active, setActive] = useState("about");

  return (
    <>
      {/* Header / Navbar */}
      <header className="header">
        <h1 className="title">Stevi rere maulidia</h1>
        <p className="subtitle">Kenalan sini</p>

        <nav className="nav">
          <button className={active === "about" ? "active" : ""} onClick={() => setActive("about")}>Tentang</button>
          <button className={active === "hobi" ? "active" : ""} onClick={() => setActive("hobi")}>Hobi</button>
          <button className={active === "skills" ? "active" : ""} onClick={() => setActive("skills")}>Skill</button>
          <button className={active === "contact" ? "active" : ""} onClick={() => setActive("contact")}>Kontak</button>
        </nav>
      </header>

      <main>
        {/* ABOUT */}
        {active === "about" && (
          <section className="section">
            <img src="imutft.jpg" alt="Profil Rere" className="profile-img" />
            <h2>About Me</h2>
            <p className="center-text">
              Halooo semuanyaa!! perkenalkan nama rere aku disini uda kls 11 gais tapi tugas nya banyak juga ya,aku umur 17,aku lahir 26 maret 2008,udah bikin ktp juga tau
            </p>
          </section>
        )}

        {/* HOBI */}
        {active === "hobi" && (
          <section className="section">
            <h2>Hobi & Kesukaan</h2>
            <div className="card-grid">
              <div className="card">
                <h3>Hobi</h3>
                <p>Memasak dan berspedah .</p>
              </div>
              <div className="card">
                <h3>Kesukaan</h3>
                <p>
                  aku suka bermain sama temen"ku juga
                  Warna favorit: biru, abu-abu, ungu, dan putih.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* SKILLS */}
        {active === "skills" && (
          <section className="section skills-section">
            <h2>My Skills</h2>
            <div className="skills-grid">
              {[
                ["HTML","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"],
                ["CSS","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"],
                ["Flutter","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg"],
                ["Dart","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg"],
                ["GitHub","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"],
              ].map(([name, src]) => (
                <div className="skill-card" key={name}>
                  <img src={src} alt={name} />
                  <p>{name}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CONTACT */}
        {active === "contact" && (
          <section className="section">
            <h2>Akun Sosmedku</h2>
            <ul className="social-links">
              <li><a href="https://www.instagram.com/rrestvy?igsh=MTRycHRuZWR4b2E0MQ==">Instagram</a></li>
              <li><a href="https://www.tiktok.com/@reremau.lidiaja?_t=ZS-8zDwZsGE3Yf&_r=1">Tiktok</a></li>
            </ul>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>Salam kenall yaaa</p>
      </footer>
    </>
  );
}
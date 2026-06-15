import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; // логотипти assets'тен алат
import "./Navbar.css";

export default function Navbar({ lang = "EN", setLang }) {
  return (
    <header className="navbar">
      <div className="left-side">
        <img src={logo} alt="Logo" className="nav-logo" />
        <h1 className="nav-title">English Adventure</h1>
      </div>

      <div className="right-side">
        <nav className="nav-menu">
          <Link to="/" className="nav-link">Главная</Link>
          {/* <Link to="/levels" className="nav-link">Уровни</Link>
          <Link to="/lessons" className="nav-link">Уроки</Link> */}
        </nav>

        {/* <div className="lang-switcher"> */}
          {/* <button */}
            {/* className={`lang-btn ${lang === "EN" ? "active" : ""}`} */}
            {/* onClick={() => setLang("EN")} */}
          {/* > */}
            {/* EN */}
          {/* </button> */}
          {/* <button */}
            {/* className={`lang-btn ${lang === "KG" ? "active" : ""}`} */}
            {/* onClick={() => setLang("KG")} */}
          {/* > */}
            {/* KG */}
          {/* </button> */}
        {/* </div> */}
      </div>
    </header>
  );
}
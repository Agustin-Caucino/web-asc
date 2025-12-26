import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logoASC.png";
import { FaFacebookF, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink className="brand" to="/inicio" onClick={close}>
          <img src={logo} alt="Grupo ASC" className="brand-logo" />
        </NavLink>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen((s) => !s)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <nav
          className={`nav-links ${open ? "open" : ""}`}
          aria-label="Main navigation"
        >
          <NavLink to="/inicio" onClick={close}>
            Inicio
          </NavLink>
          <NavLink to="/nosotros" onClick={close}>
            Nosotros
          </NavLink>
          <NavLink to="/productos" onClick={close}>
            Productos
          </NavLink>
          <NavLink to="/info" onClick={close}>
            Información útil
          </NavLink>
          {/* External producers panel button - opens in new tab */}
          <a
            className="btn-primary producers-btn"
            href="https://panel.productores.grupoasc.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            Panel Productores
          </a>
        </nav>
        <div className="founder-socials" aria-label={`Redes de Grupo ASC`}>
          <a
            href="https://www.linkedin.com/company/grupoasc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Grupo ASC en LinkedIn`}
          >
            <FaLinkedinIn />
            {/* <SlSocialLinkedin /> */}
            {/* LinkedIn SVG */}
            {/* <svg
              className="social-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-14h4v2"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg> */}
          </a>
          <a
            href="https://www.instagram.com/grupo_asc/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Grupo ASC en Instagram`}
          >
            {/* <FaInstagramSquare /> */}
            <AiFillInstagram />
            {/* Instagram SVG */}
            {/* <svg
              className="social-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.5 6.5h.01"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg> */}
          </a>
          <a
            href="https://www.facebook.com/SomosASC/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Grupo ASC en Facebook`}
          >
            <FaFacebookF />
            {/* Facebook SVG */}
            {/* <svg
              className="social-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 2h-3a4 4 0 00-4 4v3H8v4h3v8h4v-8h3l1-4h-4V6a1 1 0 011-1h3V2z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg> */}
          </a>
          <a
            href="https://tiktok.com/@grupo.asc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Grupo ASC en Tik Tok`}
          >
            <FaTiktok />
          </a>
        </div>
      </div>
    </header>
  );
}

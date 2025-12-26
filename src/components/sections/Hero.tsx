import React, { useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
import {
  Shield,
  Leaf,
  Heart,
  Calendar,
  Plus,
  Car,
  RefreshCw,
  AlertCircle,
  Briefcase,
  Wrench,
  Home,
  PlaneTakeoff,
  Mail,
  Phone,
  MapPin,
  UserRoundCheck,
  UserRoundPen,
  Star,
} from "lucide-react";
import sanCristobal from "../../assets/partners/Blanco-San-Cristobal-Seguros.png";
import sancor from "../../assets/partners/sancor_blanco.png";
import provincia from "../../assets/partners/Blanco-Provincia-Seguros.png";
// import triunfo from "../../assets/partners/logo-blanco-triunfo.png";
import bbva from "../../assets/partners/bbva.png";
import mercantil from "../../assets/partners/mercantil_blanco.png";
import andinaART from "../../assets/partners/andina_art.png";
import omint from "../../assets/partners/omint.png";
import prevencionART from "../../assets/partners/prevencion_art.png";
import investorsTrust from "../../assets/partners/investors_trust.png";
import bmi from "../../assets/partners/bmi.png";
import provinciaART from "../../assets/partners/provincia.png";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { AiFillInstagram, AiOutlineWhatsApp } from "react-icons/ai";
import { FaTiktok } from "react-icons/fa6";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement | null>(null);

  const partners = [
    {
      src: sanCristobal,
      name: "San Cristóbal",
      link: "https://www.sancristobal.com.ar/pas/grupos-asc",
    },
    {
      src: sancor,
      name: "Sancor Seguros",
      link: "https://www.sancorseguros.com.ar/",
    },
    {
      src: provincia,
      name: "Provincia Seguros",
      link: "https://www.provinciaseguros.com.ar/",
    },
    // { src: triunfo, name: "Triunfo Seguros" },
    {
      src: bbva,
      name: "BBVA Seguros",
      link: "https://www.bbvaseguros.com.ar/webprivada/micrositioLandingParametria.action?numeroLegajo=72982",
    },
    {
      src: mercantil,
      name: "Mercantil Andina",
      link: "https://www.mercantilandina.com.ar/",
    },
    {
      src: andinaART,
      name: "Andina ART",
      link: "https://www.andinaart.com.ar/",
    },
    {
      src: omint,
      name: "Omint",
      link: "https://www.omintseguros.com.ar/home_vida",
    },
    {
      src: prevencionART,
      name: "Prevencion ART",
      link: "https://www.prevencionart.com.ar/",
    },
    {
      src: investorsTrust,
      name: "Investors Trust",
      link: "https://www.investors-trust.com/spa/",
    },
    { src: bmi, name: "BMI", link: "https://www.bmicos.com/" },
    {
      src: provinciaART,
      name: "Provincia ART",
      link: "https://www.provinciart.com.ar/pymes",
    },
  ];

  // duration per item (seconds)
  const durationPerItem = 3;
  const duration = partners.length * durationPerItem;

  const branchIcons: Record<string, React.ReactNode> = {
    ART: <Shield size={20} />,
    AGRO: <Leaf size={20} />,
    VIDA: <Heart size={20} />,
    RETIRO: <Calendar size={20} />,
    PREPAGA: <Plus size={20} />,
    VEHICULOS: <Car size={20} />,
    "MOVILIDAD SUSTENTABLE": <RefreshCw size={20} />,
    "ACCIDENTES PERSONALES": <AlertCircle size={20} />,
    "INTEGRAL DE COMERCIO": <Briefcase size={20} />,
    "TODO RIESGO OPERATIVO": <Wrench size={20} />,
    "COMBINADO DE HOGAR": <Home size={20} />,
    "ASISTENCIA AL VIAJERO": <PlaneTakeoff size={20} />,
  };

  // attach the fixed-background fallback for desktop-like devices
  useFixedBackgrounds(heroRef);

  return (
    <section id="inicio" className="hero">
      <div ref={heroRef} className="hero-inner reveal reveal-scale">
        {/* <div
          className="hero-panel"
          role="region"
          aria-label="Intro - Grupo ASC"
        >
          <h1>La posibilidad de vivir seguros.</h1>
          <p className="lead">Cuidamos tu presente, potenciamos tu futuro.</p>
          <div className="hero-cta">
            <Link className="btn-primary" to="/productos">
              Ramas
            </Link>
            <Link className="btn-outline" to="/contacto">
              Contáctanos
            </Link>
          </div>
        </div> */}
      </div>
      <div className="hero-inner2 reveal reveal-delay-1">
        <div className="hero-meta">
          <div className="partners">
            <h3>Partners</h3>
            <div
              className="partners-marquee"
              role="region"
              aria-label="Marquee partners"
            >
              <div
                className="marquee-track"
                role="list"
                style={{
                  animation: `marquee-right ${duration}s linear infinite`,
                }}
              >
                {/* duplicate partners so the animation loops seamlessly */}
                {[...partners, ...partners].map((p, idx) => (
                  <a href={p.link}>
                    <figure className="marquee-item" role="listitem" key={idx}>
                      <img src={p.src} alt={p.name} />
                      {/* <figcaption>{p.name}</figcaption> */}
                    </figure>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-panel reveal reveal-left reveal-delay-1" role="region" aria-label="Intro - Grupo ASC">
        <h1>La posibilidad de vivir seguros.</h1>
        <p className="lead">Cuidamos tu presente, potenciamos tu futuro.</p>
        <div className="hero-cta">
        </div>
      </div>
      {/* --- Insurance branches (Ramas) --- */}
      <div className="hero-branches" aria-label="Ramas de seguros">
        <div className="branches-inner reveal reveal-left reveal-delay-1">
          <h3>Ramas</h3>
          <div className="branches-grid">
            {[
              "ART",
              "AGRO",
              "VIDA",
              "RETIRO",
              "PREPAGA",
              "VEHICULOS",
              "MOVILIDAD SUSTENTABLE",
              "ACCIDENTES PERSONALES",
              "INTEGRAL DE COMERCIO",
              "TODO RIESGO OPERATIVO",
              "COMBINADO DE HOGAR",
              "ASISTENCIA AL VIAJERO",
            ].map((label) => (
              <figure className="branch-card" key={label}>
                <div className="branch-logo" aria-hidden>
                  {branchIcons[label] ?? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* <div className="hero-founders" aria-label="Fundadores de Grupo ASC">
        <div className="founders-inner reveal reveal-right reveal-delay-1">
          <h3>Nuestros Fundadores</h3>
          <div className="founders-grid">
            {[
              {
                img: fran,
                name: "Francisco Caucino",
                role: "Co‑fundador",
                linkedin: "https://www.linkedin.com/in/francisco-caucino/",
                instagram: "https://www.instagram.com/francaucino/",
                facebook: "https://www.facebook.com/francaucino",
              },
              {
                img: ema,
                name: "Emanuel Asenjo",
                role: "Co‑fundador",
                linkedin: "https://www.linkedin.com/in/emmanuel-asenjo-grupoasc/",
                instagram: "https://www.instagram.com/",
                facebook: "https://www.facebook.com/",
              },
            ].map((f, i) => (
              <figure className="founder-card" key={i}>
                <div className="founder-photo">
                  <img src={f.img} alt={`Foto de ${f.name}`} />
                </div>
                <figcaption>
                  <div className="founder-name">{f.name}</div>
                  <div className="founder-role">{f.role}</div>
                </figcaption>

                <div
                  className="founder-socials"
                  aria-label={`Redes de ${f.name}`}
                >
                  <a
                    href={f.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${f.name} en LinkedIn`}
                  >
                    <FaLinkedinIn />
                  </a>
                  <a
                    href={f.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${f.name} en Instagram`}
                  >
                    <AiFillInstagram />
                  </a>
                  <a
                    href={f.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${f.name} en Facebook`}
                  >
                    <FaFacebookF />
                  </a>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div> */}
      {/* --- Company stats (clients, policies, companies, advisors, claims) --- */}

      <h3>Cotizá</h3>
      <div className="hero-budget" aria-label="Cotización Grupo ASC">
        <a
          href="mailto:info@grupoasc.com.ar"
          className="btn-budget"
          title="Enviar mail"
        >
          <Mail size={20} />
          Mail
        </a>
        <a href="tel:+5493417205016" className="btn-budget" title="Llamar">
          <Phone size={20} />
          Llamada
        </a>
        <a
          href="https://wa.me/5493417205016"
          className="btn-budget"
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp"
        >
          <AiOutlineWhatsApp size={20} />
          WhatsApp
        </a>
      </div>

      {/* Contact block: text left, map right */}
      <h3>Oficina Principal</h3>
      <div className="hero-contact" aria-label="Contacto Grupo ASC">
        <div className="contact-info reveal reveal-left reveal-delay-1">
          {/* Replace these values with real data as needed */}
          <div className="contact-info-inner">
            <p className="contact-line">
              <strong>Grupo ASC</strong>
            </p>
            <p className="contact-line">
              <Mail className="contact-icon" aria-hidden />
              <a href="mailto:info@grupoasc.com.ar">info@grupoasc.com.ar</a>
            </p>
            <p className="contact-line">
              <Phone className="contact-icon" aria-hidden />
              <a href="tel:+541112345678">+54 9 341 720 5016</a>
            </p>
            <p className="contact-line">
              <MapPin className="contact-icon" aria-hidden />
              <span>España 810, Rosario</span>
            </p>
            <a
              href="https://repas.ssn.gob.ar/PublicInfo/index/dc0a6ad8-c8f4-4447-bef8-c46f321bc649/6sR7/oh/RHU8zp6"
              target="_blank"
              className="matricula"
            >
              <p className="contact-line">
                <strong>Nº Matrícula SSN:</strong> 1730
              </p>
            </a>
          </div>
          <div className="asc-socials" aria-label={`Redes de Grupo ASC`}>
            <a
              href="https://www.linkedin.com/company/grupoasc"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Grupo ASC en LinkedIn`}
            >
              <FaLinkedinIn />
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
        <div className="contact-map reveal reveal-right reveal-delay-1">
          {/* Embed Google Maps using the address above. This uses the public embed via query param. */}
          <iframe
            title="Mapa - Grupo ASC"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              "España 810, Rosario Somos ASC"
            )}&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      <h3>Trayectoria</h3>
      <div
        className="hero-stats reveal reveal-delay-2"
        aria-label="Estadísticas de la empresa"
      >
        <div className="stat-card" role="listitem">
          <div className="stat-icon" aria-hidden>
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 6L9 17l-5-5"
                stroke="#fefefe"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="stat-number">+10</div>
          <div className="stat-label">Años de experiencia</div>
        </div>
        <div className="stat-card" role="listitem">
          <div className="stat-icon" aria-hidden>
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 20a8 8 0 0116 0"
                stroke="#fefefe"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="stat-number">+2.5k</div>
          <div className="stat-label">Clientes</div>
        </div>

        <div className="stat-card" role="listitem">
          <div className="stat-icon" aria-hidden>
            {/* <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2l6 3v6c0 5-3.5 9-6 11-2.5-2-6-6-6-11V5l6-3z"
                stroke="#fefefe"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg> */}
            <UserRoundCheck size={36} stroke="#fefefe" strokeWidth={1.5} />
          </div>
          <div className="stat-number">+20k</div>
          <div className="stat-label">Seguidores</div>
        </div>

        <div className="stat-card" role="listitem">
          <div className="stat-icon" aria-hidden>
            {/* <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 12l5 5 7-7 7 7"
                stroke="#fefefe"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg> */}
            <UserRoundPen size={36} stroke="#fefefe" strokeWidth={1.5} />
          </div>
          <div className="stat-number">+200</div>
          <div className="stat-label">Productores Asesores</div>
        </div>

        <div className="stat-card" role="listitem">
          <div className="stat-icon" aria-hidden>
            {/* <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 12a3 3 0 100-6 3 3 0 000 6zM6 20s1-4 6-4 6 4 6 4"
                stroke="#fefefe"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg> */}
            <Star size={36} stroke="#fefefe" strokeWidth={1.5} />
          </div>
          <div className="stat-number">5.0</div>
          <div className="stat-label">Reseñas en Google</div>
        </div>
      </div>
    </section>
  );
}

// Add a small helper to keep the hero and nosotros backgrounds visually fixed
// on browsers that ignore `background-attachment: fixed`. This uses a scroll
// handler to adjust background-position for the affected elements. It only
// activates on non-touch/desktop-like pointers to avoid mobile perf issues.
function useFixedBackgrounds(
  heroRef?: React.RefObject<HTMLElement | null>,
  otros = ".nosotros-image"
) {
  // noop when document isn't available
  useEffect(() => {
    if (typeof window === "undefined") return;

    // prefer fine pointer devices (desktop) — mobile browsers often ignore fixed
    const prefersFine =
      window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (!prefersFine) return;

    const els: HTMLElement[] = [];
    if (heroRef && heroRef.current) els.push(heroRef.current as HTMLElement);
    const n = document.querySelector(otros) as HTMLElement | null;
    if (n) els.push(n);

    if (els.length === 0) return;

    const update = () => {
      const pageY =
        window.pageYOffset || document.documentElement.scrollTop || 0;
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const absTop = rect.top + pageY;
        // compute offset so the background visually cancels the element movement
        const y = pageY - absTop;
        el.style.backgroundPosition = `center ${y}px`;
      });
    };

    // initial
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update as EventListener);
      window.removeEventListener("resize", update as EventListener);
    };
  }, [heroRef, otros]);
}

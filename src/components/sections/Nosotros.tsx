import fran from "../../assets/founders/fran.jpg";
import ema from "../../assets/founders/ema.jpg";
import luis from "../../assets/members/luis.jpg";
import feli from "../../assets/members/feli.jpeg";
import julian from "../../assets/members/julian.jpg";
import mara from "../../assets/members/mara.jpg";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";

export default function Nosotros() {
  const team = [
    // {
    //   img: fran,
    //   name: "Francisco Caucino",
    //   role: "Co‑fundador / Productor",
    //   linkedin: "https://www.linkedin.com/",
    //   instagram: "https://www.instagram.com/",
    //   facebook: "https://www.facebook.com/",
    // },
    // {
    //   img: ema,
    //   name: "Emanuel Asenjo",
    //   role: "Co‑fundador / Productor",
    //   linkedin: "https://www.linkedin.com/",
    //   instagram: "https://www.instagram.com/",
    //   facebook: "https://www.facebook.com/",
    // },
    {
      img: luis,
      name: "Luis Caucino",
      role: "",
      linkedin: "https://www.linkedin.com/in/luis-caucino/",
      instagram: "#",
      facebook: "https://www.facebook.com/luis.caucino",
    },
    {
      img: julian,
      name: "Julian Asenjo",
      role: "Administración y Ventas",
      linkedin: "https://www.linkedin.com/in/julian-asenjo-404833218/",
      instagram: "#",
      facebook: "https://www.facebook.com/julian.asenjo",
    },
    {
      img: mara,
      name: "Mara Asenjo",
      role: "Administración y Ventas",
      linkedin: "https://www.linkedin.com/in/mara-asenjo-88622a218/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100076794848179",
    },
    {
      img: '',
      name: "Mateo",
      role: "Administración y Ventas",
      linkedin: "https://www.linkedin.com/in/mateo-caucino/",
      instagram: "#",
      facebook: "https://www.facebook.com/matecaucino",
    },
    {
      img: feli,
      name: "Felipe Caucino",
      role: "Ventas",
      linkedin: "https://www.linkedin.com/in/felipejosec/",
      instagram: "#",
      facebook: "https://www.facebook.com/FelipeCaucino1994",
    },
    {
      img: '',
      name: "Bruno",
      role: "Ventas",
      linkedin: "https://www.linkedin.com/in/bruno-creolani-5540a9196/",
      instagram: "#",
      facebook: "https://www.facebook.com/bcreolani",
    },
    {
      img: '',
      name: "Luisina",
      role: "Ventas",
      linkedin: "https://www.linkedin.com/in/luisina-creolani-bb0a57177/",
      instagram: "#",
      facebook: "https://www.facebook.com/lula.creolani",
    },
        {
      img: '',
      name: "Pablo Faria",
      role: "Ventas",
      linkedin: "https://www.linkedin.com/in/pablo-faria-/",
      instagram: "#",
      facebook: "#",
    },
            {
      img: '',
      name: "Agustin Caucino",
      role: "Tecnologia y Sistemas",
      linkedin: "https://www.linkedin.com/in/agustin-caucino-b60711398/",
      instagram: "#",
      facebook: "#",
    },
  ];

  return (
    <section id="nosotros" className="section">
      <div className="nosotros-image"></div>
      <div className="section-inner reveal">
        <div className="about-lead-wrapper">
          <p className="about-lead">
            En Grupo ASC creemos que proteger no es solo asegurar, sino
            acompañar historias, proyectos y sueños. Nos impulsa la atención
            cercana, la respuesta inmediata y un compromiso real con quienes
            confían en nosotros. Nuestra forma de trabajar combina
            profesionalismo y transparencia, con una mirada innovadora que
            simplifica procesos, escucha necesidades y transforma seguros en
            experiencias claras y humanas.
            {/* Desde hace más de 10 años trabajamos
            para que personas y empresas vivan con tranquilidad, sabiendo que
            cuentan con un equipo que responde, cuida y se anticipa. */}
          </p>
          <br />
          <strong className="about-lead-strong">
            No solo ofrecemos coberturas. Construimos confianza.
          </strong>
          <strong className="about-lead-strong">
            No solo trabajamos con pólizas. Trabajamos con personas.
          </strong>
          {/* <p className="about-lead">
            Nuestra forma de trabajar combina profesionalismo y transparencia,
            con una mirada innovadora que simplifica procesos, escucha
            necesidades y transforma seguros en experiencias claras y humanas.{" "}
            <br />
            <br />
          </p> */}
        </div>
        <div
          className="slogan-box reveal reveal-delay-1"
          role="note"
          aria-label="Lemas de la empresa"
        >
          <div className="slogan-title">
            Bienvenidos a <strong>Grupo ASC</strong>
          </div>
          <div className="slogan-actions">
            <span className="slogan-action">Acompañamos</span>
            <span className="slogan-action">Cuidamos</span>
            <span className="slogan-action">Respondemos</span>
          </div>
        </div>

        <div className="hero-founders" aria-label="Fundadores de Grupo ASC">
          <div className="founders-inner reveal reveal-right reveal-delay-1">
            <h3>
              <strong>Fundadores </strong>
            </h3>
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
                  linkedin:
                    "https://www.linkedin.com/in/emmanuel-asenjo-grupoasc/",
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
        </div>

        <h3 style={{ marginTop: "1.2rem" }}>
          <strong> Equipo</strong>
        </h3>
        <div className="team-grid" role="list">
          {team.map((m, idx) => (
            <article
              className="team-card reveal reveal-delay-2"
              role="listitem"
              key={idx}
            >
              <div className="team-photo">
                <img src={m.img} alt={`Foto de ${m.name}`} />
              </div>
              <div className="team-body">
                <div className="team-name">{m.name}</div>
                <div className="team-role">{m.role}</div>

                <div className="team-socials">
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} LinkedIn`}
                  >
                    {/* <Linkedin size={18} /> */}
                    <FaLinkedinIn />
                  </a>
                  <a
                    href={m.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} Instagram`}
                  >
                    {/* <Instagram size={18} /> */}
                    <AiFillInstagram />
                  </a>
                  <a
                    href={m.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} Facebook`}
                  >
                    {/* <Facebook size={18} /> */}
                    <FaFacebookF />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import logo from "../assets/LogoBlanco.png";
import viajaLogo from "../assets/ViajarConSeguro.png";
import sentirseLogo from "../assets/SentirseSeguros.png";
import ssn from "../assets/SSN.png";
import { Mail, MapPin, Phone } from "lucide-react";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand reveal reveal-delay-1">
          <img src={logo} alt="Grupo ASC" className="footer-logo" />
          <div>
            {/* <div className="muted">Seguros y servicios vinculados</div> */}

            <div className="footer-related" aria-hidden={false}>
              {/* <div className="muted" style={{ fontSize: '0.9rem', marginRight: '0.6rem' }}>
                Tambien Encontranos en:
              </div> */}
              <a
                href="https://viajarconseguro.com.ar"
                target="_blank"
                rel="noopener noreferrer"
                title="Viajar Con Seguro"
              >
                <img
                  src={viajaLogo}
                  alt="Viajar Con Seguro"
                  className="footer-related-logo vcs-logo"
                />
              </a>
              <a
                href="https://linktr.ee/sentirseguros"
                target="_blank"
                rel="noopener noreferrer"
                title="Sentirse Seguros"
              >
                <img
                  src={sentirseLogo}
                  alt="Sentirse Seguros"
                  className="footer-related-logo"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <h4 className="footer-section-title">
              <strong>Secciones</strong>
            </h4>
            <Link to="/inicio" className="section-link">
              Inicio
            </Link>
            <Link to="/nosotros" className="section-link">
              Nosotros
            </Link>
            <Link to="/productos" className="section-link">
              Productos
            </Link>
            <Link to="/productos" className="section-link">
              Informacion Util
            </Link>
            <Link to="/panel-productores" className="section-link">
              Panel Productores
            </Link>
          </div>
        </div>
        <div className="footer-contact">
          {/* <small>© {new Date().getFullYear()} Grupo ASC. Todos los derechos reservados.</small> */}
          <div>
            <h4 className="footer-section-title">
              <strong>Contacto</strong>
            </h4>
            <p className="footer-contact-line">
            <MapPin className="contact-icon" aria-hidden /> 
            <span>Rosario, Santa Fe</span>
            </p>
            <p className="footer-contact-line">
            <Mail className="contact-icon" aria-hidden />
            <span>info@grupoasc.com.ar</span>
            </p>
            <p className="footer-contact-line"> 
              <Phone className="contact-icon" aria-hidden />
              <span>+54 9 341 720 5016</span>
            </p>
          </div>
        </div>
        <div className="footer-middle">
          <a
            href="https://repas.ssn.gob.ar/PublicInfo/index/dc0a6ad8-c8f4-4447-bef8-c46f321bc649/6sR7/oh/RHU8zp6"
            target="_blank"
          >
            <img src={ssn} alt="SSN" className="footer-ssn" />
          </a>
        </div>
        {/* <div className="footer-links">
          <div>
            <h4><strong>Secciones</strong></h4>
            <Link to="/inicio" className='section-link'>Inicio</Link>
            <Link to="/nosotros" className='section-link'>Nosotros</Link>
            <Link to="/productos" className='section-link'>Productos</Link>
            <Link to="/productos" className='section-link'>Informacion Util</Link>
            <Link to="/panel-productores" className='section-link'>Panel Productores</Link>
          </div>
          <div>
            <h4><strong>Contacto</strong></h4>
            <div className="muted"><a href="mailto:info@grupoasc.com.ar">info@grupoasc.com.ar</a></div>
            <div className="muted">+54 11 1234 5678</div>
          </div>
        </div> */}
      </div>
    </footer>
  );
}

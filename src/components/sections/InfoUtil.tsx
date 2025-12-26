import { ExternalLink, Phone, FileText, Copy } from "lucide-react";
import { useState } from "react";
import mercantil from "../../assets/partners-contact/mercantil.png";
import allianz from "../../assets/partners-contact/allianz.png";
import sancor from "../../assets/partners-contact/logo-sancor-seguros.jpg";
import sanCristobal from "../../assets/partners-contact/san cristobal.png";
import galeno from "../../assets/partners-contact/galeno.png";
import victoria from "../../assets/partners-contact/victoria.png";
import { FaHandPointDown } from "react-icons/fa6";
const insurers = [
  { name: "Allianz", url: "https://www.allianz.com.ar/contacto.html" },
  { name: "Sancor", url: "https://www.sancorseguros.com.ar/contacto#numeros-utiles" },
  { name: "Galeno", url: "https://www.galenoseguros.com.ar/seguros/contactenos.html" },
  { name: "San Cristobal", url: "https://www.sancristobal.com.ar/institucional/contacto" },
  { name: "Mercantil Andina", url: "https://www.mercantilandina.com.ar/atencion-al-cliente/telefonos-de-asistencia/" },
  { name: "Victoria", url: "https://www.victoria.com.ar/consultas/" },
];

// map insurer name -> imported logo (imports are above)
const logoMap: Record<string, string> = {
  Allianz: allianz,
  Sancor: sancor,
  Galeno: galeno,
  "San Cristobal": sanCristobal,
  "Mercantil Andina": mercantil,
  Victoria: victoria,
};

const FORM_URL = "https://forms.gle/wCXyMVFBgAFKYrqy7";

export default function InfoUtil() {
  const [copied, setCopied] = useState<string | null>(null);

  async function copyToClipboard(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 2000);
    } catch (e) {
      console.error("Clipboard error", e);
    }
  }

  return (
    <section id="info" className="section">
      <div className="section-inner reveal">
        <h1><strong>Teléfonos útiles y asistencia</strong></h1>
        <p className="about-lead">
          Contactos oficiales para auxilio, asistencia,
          siniestros y denuncias de las compañías más relevantes. Abrí
          el enlace o copialo para compartir con tu productor.
        </p>

        <div className="useful-grid">
          {insurers.map((ins) => (
            <article className="useful-card reveal reveal-delay-1" key={ins.name}>
              <div className="useful-left">
                <div className="useful-icon">
                  {logoMap[ins.name] ? (
                    <img src={logoMap[ins.name]} alt={`${ins.name} logo`} className="useful-logo" />
                  ) : (
                    <Phone size={18} />
                  )}
                </div>
              </div>
              <div className="useful-body">
                <h4>{ins.name}</h4>
                <div className="useful-actions">
                  <a
                    className="btn-outline"
                    href={ins.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${ins.name}`}
                  >
                    <ExternalLink size={14} style={{ marginRight: 6 }} />Abrir
                  </a>
                  <button
                    className="btn-outline"
                    onClick={() => copyToClipboard(ins.url)}
                    aria-label={`Copiar enlace ${ins.name}`}
                    type="button"
                  >
                    <Copy size={14} style={{ marginRight: 6 }} />
                    {copied === ins.url ? "Copiado" : "Copiar enlace"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="siniestros-cta" style={{ marginTop: 20 }}>
          <h3>Tuviste un Siniestro? Contanos <FaHandPointDown /></h3>
          <p className="about-lead">
            Para notificar un siniestro completá el formulario oficial. El
            productor se pondrá en contacto a la brevedad.
          </p>
          <a
            className="btn-primary"
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Formulario de Siniestros"
          >
            <FileText size={16} style={{ marginRight: 8 }} />Formulario de Siniestros
          </a>
        </div>
      </div>
    </section>
  );
}

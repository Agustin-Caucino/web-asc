import { useState } from "react";

export default function Contacto() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<null | "sent" | "error" | "invalid">(null);

  function isValidEmail(value: string) {
    return /\S+@\S+\.\S+/.test(value);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // basic validation
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("invalid");
      return;
    }
    if (!isValidEmail(email)) {
      setStatus("invalid");
      return;
    }

    const to = "info@grupoasc.com.ar";
    const subject = `Contacto desde web: ${name}`;
    const body = `Nombre: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMensaje:%0D%0A${encodeURIComponent(
      message
    )}%0D%0A`;

    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`;

    try {
      // open user's mail client with prefilled message
      window.location.href = mailto;
      setStatus("sent");
    } catch (err) {
      console.error("Error opening mail client", err);
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="section contact-section">
      <div className="section-inner-contact reveal">
        <h2>Contáctanos</h2>
        <p>Escribinos y te responderemos a la brevedad.</p>

        <form className="contact-form enhanced" onSubmit={handleSubmit} noValidate>
          <label className="form-label">
            <span className="label-text">Nombre</span>
            <input
              name="name"
              type="text"
              placeholder="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label className="form-label">
            <span className="label-text">Email</span>
            <input
              name="email"
              type="email"
              placeholder="tucorreo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="form-label">
            <span className="label-text">Mensaje</span>
            <textarea
              name="message"
              rows={5}
              placeholder="¿En qué podemos ayudarte?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </label>

          <div className="form-actions">
            <button className="btn-primary" type="submit">
              Enviar
            </button>
          </div>

          <div role="status" aria-live="polite">
            {status === "invalid" && (
              <div className="form-feedback error">Por favor completá todos los campos correctamente.</div>
            )}
            {status === "sent" && (
              <div className="form-feedback success">Se abrió tu cliente de correo para enviar el mensaje.</div>
            )}
            {status === "error" && (
              <div className="form-feedback error">Ocurrió un error al abrir el cliente de correo.</div>
            )}
          </div>

          <div className="muted" style={{ marginTop: 8 }}>
            Tus datos se usarán únicamente para contactarte. Si preferís, podés escribir directo a
            <a href="mailto:info@grupoasc.com.ar" style={{ marginLeft: 6 }}>info@grupoasc.com.ar</a>
          </div>
        </form>
      </div>
    </section>
  );
}

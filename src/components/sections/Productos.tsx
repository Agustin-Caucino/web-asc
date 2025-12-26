import {
  ShieldCheck,
  Truck,
  Home,
  Heart,
  Users,
  Globe,
  Crop,
  Briefcase,
  Activity,
  Smartphone,
  Umbrella,
  Calendar,
} from "lucide-react";

const WHATSAPP_PHONE = "5493417205016"; // <- Replace with the real phone number (country code + number)

const categories = [
  {
    title: "Seguros de Vida y Salud".toLocaleUpperCase(),
    image: "/src/assets/seguros-vida.jpg",
    items: [
      { key: "VIDA", label: "Vida", Icon: Heart },
      { key: "RETIRO", label: "Retiro", Icon: Calendar },
      { key: "PREPAGA", label: "Prepaga", Icon: Umbrella },
      {
        key: "ACCIDENTES PERSONALES",
        label: "Accidentes Personales",
        Icon: ShieldCheck,
      },
    ],
  },
  {
    title: "Seguros de Movilidad".toLocaleUpperCase(),
    image: "/src/assets/seguro-de-auto.png",
    items: [
      { key: "VEHICULOS", label: "Vehículos", Icon: Truck },
      {
        key: "MOVILIDAD SUSTENTABLE",
        label: "Movilidad Sustentable",
        Icon: Smartphone,
      },
    ],
  },
  {
    title: "Hogar y Comercio".toLocaleUpperCase(),
    image: "/src/assets/seguro-de-hogar.jpg",
    items: [
      { key: "COMBINADO DE HOGAR", label: "Combinado de Hogar", Icon: Home },
      {
        key: "INTEGRAL DE COMERCIO",
        label: "Integral de Comercio",
        Icon: Briefcase,
      },
      {
        key: "TODO RIESGO OPERATIVO",
        label: "Todo Riesgo Operativo",
        Icon: Activity,
      },
    ],
  },
  {
    title: "Seguros Especiales".toLocaleUpperCase(),
    image: "/src/assets/categories/especiales.svg",
    items: [
      { key: "ART", label: "ART", Icon: Users },
      { key: "AGRO", label: "Agro", Icon: Crop },
      {
        key: "ASISTENCIA AL VIAJERO",
        label: "Asistencia al Viajero",
        Icon: Globe,
      },
    ],
  },
];

function makeWhatsappLink(productKey: string) {
  const text = `Hola! Quisiera consultar sobre el seguro: ${productKey}`;
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    text
  )}`;
  return url;
}

export default function Productos() {
  return (
    <section id="productos" className="section">
      <div className="section-inner-products reveal">
        <div className="about-products-wrapper">
          <h1>
            <strong>¡Busca tu seguro!</strong>
          </h1>
          <p className="about-lead-products">
            Seleccioná el seguro que necesites para contactar con un productor vía
            WhatsApp y recibir asesoramiento personalizado.
          </p>
        </div>
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="products-category reveal reveal-delay-1"
          >
            <div className="category-card">
              {/* Layout: image on the left with title overlay, products list on the right */}
              <div className="category-card-inner">
                <div className={"category-image-wrap " + (cat.title.replace(/\s+/g, '-').toLowerCase())}>
                  <div className="category-image-title">
                    <strong>{cat.title}</strong>
                  </div>
                </div>

                <div className="category-content">
                  <div className="products-list">
                    {cat.items.map((p) => (
                      <a
                        key={p.key}
                        className="product-card product-item reveal reveal-delay-2"
                        href={makeWhatsappLink(p.key)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Contactar por ${p.label}`}
                      >
                        <div className="product-icon">
                          <p.Icon size={36} />
                        </div>
                        <div className="product-label">{p.label}</div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

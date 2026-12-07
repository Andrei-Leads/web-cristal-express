// Demo de Cristal-€xpress (Sevilla) para enseñar en videollamada (5/12/2026).
// Solo datos públicos de su ficha de Google (nombre, teléfono, dirección, horario, 1 reseña).
// PROVISIONAL: nombreLegal, nif y email (pedirlos al cliente). Fotos: IA del template, no del negocio.
// Servicios deducidos del nombre del negocio: confirmarlos con Manuel.
import { defineSiteConfig } from "@andrei-leads/core";

const todos = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"] as const;

export default defineSiteConfig({
  negocio: {
    nombre: "Cristal-€xpress",
    nombreLegal: "Cristal-€xpress", // PROVISIONAL
    nif: "B00000000", // PROVISIONAL
    sector: "Cristalería, aluminios y persianas",
    descripcionCorta:
      "Cristalería, ventanas de aluminio y persianas en Sevilla. Cuéntanos qué necesitas por WhatsApp y te damos precio.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34698250059",
    whatsapp: "+34698250059",
    email: "info@cristal-express.example", // PROVISIONAL
    direccion: { calle: "C. Candelería, 26", cp: "41006", ciudad: "Sevilla", provincia: "Sevilla" },
    horario: [{ dias: [...todos], abre: "00:00", cierra: "23:59" }],
    coordenadas: { lat: 37.38213, lng: -5.953773 },
    mensajeWhatsapp: "Hola, os escribo desde vuestra web. Quiero presupuesto para:",
    fichaGoogle: "https://maps.google.com/?cid=12614174653726897664",
  },
  zonas: ["Sevilla"],
  imagenesHero: [
    { src: "/ejemplo/hero.jpg", alt: "Salón con ventanal corredero de aluminio abierto a una terraza", origen: "ia" },
  ],
  servicios: [
    {
      titulo: "Cristales a medida",
      descripcion: "Cortamos y colocamos cristales para ventanas, puertas y escaparates. También cambiamos cristales rotos.",
      imagenes: [{ src: "/ejemplo/servicio-vidrio.jpg", alt: "Cristal colocado en una ventana de aluminio", origen: "ia" }],
      mensajeWhatsapp: "Hola, necesito un cristal. Os envío una foto y las medidas:",
    },
    {
      titulo: "Ventanas de aluminio",
      descripcion: "Ventanas correderas y abatibles de aluminio a medida de tu hueco.",
      imagenes: [{ src: "/ejemplo/servicio-corredera.jpg", alt: "Ventana corredera de aluminio en un salón luminoso", origen: "ia" }],
      mensajeWhatsapp: "Hola, quiero presupuesto para ventanas de aluminio. Os envío una foto del hueco con un metro:",
    },
    {
      titulo: "Persianas",
      descripcion: "Persianas nuevas, cambio de lamas, cintas y motores para subirlas con un botón.",
      imagenes: [{ src: "/ejemplo/servicio-persiana.jpg", alt: "Persiana de aluminio a medio bajar en una fachada", origen: "ia" }],
      mensajeWhatsapp: "Hola, tengo un problema con una persiana. Os envío una foto:",
    },
    {
      titulo: "Cerramientos de terraza",
      descripcion: "Cierra tu terraza con correderas de aluminio y cristal.",
      imagenes: [{ src: "/ejemplo/servicio-cerramiento.jpg", alt: "Terraza cerrada con cristal y perfiles de aluminio", origen: "ia" }],
      mensajeWhatsapp: "Hola, quiero cerrar mi terraza. Os envío fotos y medidas aproximadas:",
    },
  ],
  trabajos: [],
  resenas: [
    { autor: "Alexis T.", texto: "Bueno, bonito y barato, y además buena gente!", puntuacion: 5, fecha: "2025-12", fuente: "google" },
  ],
  seo: {
    titulo: "Cristalería y aluminios en Sevilla | Cristal-€xpress",
    descripcion: "Cristales a medida, ventanas de aluminio, persianas y cerramientos de terraza en Sevilla. Pide precio por WhatsApp.",
    url: "https://web-cristal-express.vercel.app",
  },
});

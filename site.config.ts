// Demo de Cristal-€xpress (Sevilla) para enseñar en videollamada.
// Solo datos públicos de su ficha de Google (nombre, teléfono, dirección, horario 24 h, 1 reseña).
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
      "Cristales rotos, persianas que no suben y ventanas de aluminio en Sevilla. Mándanos una foto por WhatsApp.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34698250059",
    whatsapp: "+34698250059",
    email: "info@cristal-express.example", // PROVISIONAL
    direccion: { calle: "C. Candelería, 26", cp: "41006", ciudad: "Sevilla", provincia: "Sevilla" },
    horario: [{ dias: [...todos], abre: "00:00", cierra: "23:59" }],
    coordenadas: { lat: 37.38213, lng: -5.953773 },
    mensajeWhatsapp: "Hola, os escribo desde vuestra web. Os envío una foto de lo que necesito:",
    urgencias24h: true,
    fichaGoogle: "https://maps.google.com/?cid=12614174653726897664",
  },
  zonas: ["Sevilla"],
  servicios: [
    {
      titulo: "Cambio de cristales rotos",
      descripcion: "Cristales de ventanas, puertas y escaparates, cortados a medida.",
      imagenes: [{ src: "/ejemplo/servicio-cristal.jpg", alt: "Cristal de ventana agrietado con cinta adhesiva en forma de X", origen: "ia" }],
      mensajeWhatsapp: "Hola, tengo un cristal roto. Os envío una foto y las medidas aproximadas:",
    },
    {
      titulo: "Reparación de persianas",
      descripcion: "La persiana no sube, se ha caído o la cinta se ha roto.",
      imagenes: [{ src: "/ejemplo/servicio-persiana.jpg", alt: "Persiana de aluminio a medio bajar en una ventana", origen: "ia" }],
      mensajeWhatsapp: "Hola, se me ha roto la persiana y no sube. Os envío una foto:",
    },
    {
      titulo: "Ventanas de aluminio",
      descripcion: "Ventanas, puertas y cerramientos de aluminio a medida.",
      mensajeWhatsapp: "Hola, quiero presupuesto para ventanas de aluminio. Os envío una foto del hueco:",
    },
    {
      titulo: "Persianas nuevas y motores",
      descripcion: "Persianas nuevas y motores para subirlas con un botón.",
      mensajeWhatsapp: "Hola, quiero cambiar o motorizar una persiana. Os envío una foto:",
    },
  ],
  trabajos: [],
  resenas: [
    { autor: "Alexis T.", texto: "Bueno, bonito y barato, y además buena gente!", puntuacion: 5, fecha: "2025-12", fuente: "google" },
  ],
  empresa: {
    imagenes: [{ src: "/ejemplo/empresa-taller.jpg", alt: "Banco de trabajo con perfiles de aluminio y herramientas", origen: "ia" }],
  },
  seo: {
    titulo: "Cristalería y aluminios en Sevilla | Cristal-€xpress",
    descripcion: "Cristales rotos, reparación de persianas y ventanas de aluminio en Sevilla. Abierto 24 horas. Mándanos una foto por WhatsApp.",
    url: "https://web-cristal-express.vercel.app",
  },
});

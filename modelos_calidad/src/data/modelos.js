import modeloBradrige from "../assets/calidad-bladrige.png";
import modeloDeming from "../assets/calidad-deming.png";
import modeloEFQM from "../assets/calidad-efqm.png";
import modeloBoehm from "../assets/modelo-boehm.png";
import modeloDromey from "../assets/modelo-dromey.png";

export const modelos = {
  modeloUno: {
    nombre: "Modelo de calidad Boehm",
    subtitulo: "Calidad del software orientada al producto.",
    imagen: modeloBoehm,
    acento: "#145eb5",
    resumen: "Evalua la calidad del software a partir de caracteristicas como utilidad, eficiencia, mantenibilidad y portabilidad.",
    enfoque: "Se concentra en medir la calidad del producto final desde un punto de vista tecnico.",
    puntos: [
      "Organiza la calidad en niveles y subcaracteristicas.",
      "Permite medir atributos tecnicos del software.",
      "Ayuda a comparar productos o versiones."
    ],
    ventajas: [
      "Es claro para evaluaciones tecnicas.",
      "Ayuda a definir criterios de calidad."
    ],
    uso: "Se recomienda cuando se quiere evaluar la calidad del producto de software."
  },
  modeloDos: {
    nombre: "Modelo de calidad Deming",
    subtitulo: "Mejora continua basada en procesos.",
    imagen: modeloDeming,
    acento: "#294a9f",
    resumen: "Se basa en mejorar de forma continua los procesos para prevenir errores y elevar la calidad.",
    enfoque: "La calidad depende de procesos estables, liderazgo y mejora constante.",
    puntos: [
      "Usa el ciclo PHVA.",
      "Da importancia al liderazgo y al analisis de datos.",
      "Busca prevenir fallas antes que corregirlas."
    ],
    ventajas: [
      "Reduce errores repetitivos.",
      "Fortalece la cultura de mejora continua."
    ],
    uso: "Se usa para mejorar procesos de trabajo de manera constante."
  },
  modeloTres: {
    nombre: "Modelo de calidad Baldrige",
    subtitulo: "Excelencia organizacional y resultados.",
    imagen: modeloBradrige,
    acento: "#7a98ad",
    resumen: "Evalua la excelencia organizacional con enfoque en liderazgo, cliente, estrategia y resultados.",
    enfoque: "Relaciona la calidad con el desempeno global de la organizacion.",
    puntos: [
      "Mide el desempeno global de la organizacion.",
      "Relaciona calidad con estrategia.",
      "Ayuda a detectar fortalezas y areas de mejora."
    ],
    ventajas: [
      "Ofrece una vision integral.",
      "Ayuda a alinear calidad con estrategia."
    ],
    uso: "Se recomienda para analizar la madurez y el rendimiento institucional."
  },
  modeloCuatro: {
    nombre: "Modelo de calidad EFQM",
    subtitulo: "Excelencia orientada a resultados sostenibles.",
    imagen: modeloEFQM,
    acento: "#8a6f97",
    resumen: "Relaciona liderazgo, estrategia y procesos con resultados sostenibles en la organizacion.",
    enfoque: "Conecta lo que la organizacion hace con los resultados que obtiene.",
    puntos: [
      "Distingue entre facilitadores y resultados.",
      "Impulsa innovacion y mejora continua.",
      "Sirve para autoevaluaciones organizacionales."
    ],
    ventajas: [
      "Sirve para autoevaluaciones claras.",
      "Es flexible para distintos sectores."
    ],
    uso: "Es util para mejorar la gestion y la excelencia organizacional."
  },
  modeloCinco: {
    nombre: "Modelo de calidad Dromey",
    subtitulo: "Calidad del software desde sus componentes.",
    imagen: modeloDromey,
    acento: "#b96e86",
    resumen: "Analiza la calidad del software desde las propiedades internas de sus componentes y su relacion con el producto final.",
    enfoque: "Se centra en como los componentes internos impactan la calidad visible del software.",
    puntos: [
      "Relaciona componentes con atributos de calidad.",
      "Ayuda a encontrar defectos desde el diseno.",
      "Es util en evaluaciones tecnicas de software."
    ],
    ventajas: [
      "Permite detectar causas de problemas de calidad.",
      "Es util para revisiones tecnicas detalladas."
    ],
    uso: "Se aplica cuando se quiere revisar la calidad interna del software."
  }
};

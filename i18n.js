// Translations. English is written in index.html (good for search engines) and is read
// from the page at start-up, so only the Spanish texts live here.
// Elements are translated through data attributes:
//   data-i18n="key"       -> textContent
//   data-i18n-html="key"  -> innerHTML (texts that contain a link)
//   data-i18n-aria="key"  -> aria-label
const ES = {
  pageTitle: "Ivan Corbacho Fuerte · Staff Software Engineer",
  skip: "Saltar al contenido",
  menuAria: "Abrir menú",
  langAria: "Idioma",
  themeAria: "Cambiar entre modo claro y oscuro",

  navAbout: "Sobre mí",
  navExperience: "Experiencia",
  navProjects: "Proyectos",
  navSkills: "Tecnologías",
  navTeaching: "Docencia",
  navEducation: "Formación",
  navContact: "Contacto",
  cvButton: "CV",

  heroBadge: "Staff Software Engineer · FDJ United",
  typedSr: "Ingeniero backend, referente técnico y profesor",
  heroP1: "Soy ingeniero backend con más de 8 años construyendo sistemas en Java y Spring Boot. Desde 2023 ayudo a construir la plataforma propia de cotización deportiva en tiempo real de FDJ United: empezó con dos componentes y hoy es una plataforma de microservicios orientada a eventos que cotiza fútbol prepartido y en directo, ya en producción en varios mercados europeos.",
  heroP2: "Hoy lidero la dirección técnica de dos equipos: propongo y cuestiono la arquitectura, incorporo a cada nuevo ingeniero y trabajo codo con codo con el equipo de Quant en cada nuevo mercado y deporte.",
  heroP3: "Fuera del trabajo creo mis propios productos y enseño Scala y Apache Spark en KeepCoding.",
  heroCta1: "Ver mis proyectos",
  heroCta2: "Descargar CV",
  heroCaption: "Staff Software Engineer · España",

  expEyebrow: "Trayectoria",
  expTitle: "Experiencia profesional",
  expIntro: "De integrar proveedores externos de apuestas deportivas a ayudar a construir la plataforma propia que los sustituyó.",
  company: "FDJ United (antes Kindred Group)",
  expKps1Date: "May 2025 – Actualidad",
  expKps1Role: "Staff Software Engineer",
  expKps1b1: "Ascendido a Staff cuando los dos staff engineers anteriores se marcharon y el equipo quedó en un ingeniero junior y yo; mantuve la plataforma funcionando y creciendo mientras se reconstruía el equipo.",
  expKps1b2: "Lidero la dirección técnica de dos equipos: propongo y cuestiono diseños de arquitectura y participo en estudios de viabilidad técnica y objetivos de negocio.",
  expKps1b3: "Referente del dominio: incorporo a cada nuevo ingeniero y explico el dominio de cotización a negocio y al arquitecto.",
  expKps1b4: "Responsable de la parte de ingeniería de cada nuevo mercado y deporte junto al equipo de Quant, desde el mapeo hasta el soporte en producción; gestión de incidencias y soporte de tercer nivel.",
  expKps1b5: "Entrega asistida por IA: validé una migración a Java 25 / Spring Boot 4 hecha con IA y estoy integrando un agente de IA que revisa pull requests en GitLab CI.",
  expKps2Date: "Ene 2023 – May 2025",
  expSenior: "Senior Software Engineer",
  expKps2b1: "Me uní a la plataforma de cotización cuando solo tenía dos componentes y pasé a ser uno de los principales contribuidores del flujo principal: ingesta del feed, estado del partido en directo, ajuste de modelos prepartido y en directo, cotización de Bet Builder y liquidación.",
  expKps2b2: "Integré datos de partidos en directo de cuatro proveedores (RunningBall, Opta, BetRadar, BetGenius) para la cotización en directo.",
  expKps2b3: "Conecté los servicios Java con los modelos cuantitativos en Python (Poisson, bivariantes y simulación para combinadas) mediante gRPC y Protobuf, y diseñé la capa de caché de Bet Builder (Memcached, Resilience4j).",
  expKps2b4: "Mejoré el rendimiento y la observabilidad con consumidores Kafka en paralelo, persistencia por lotes y trazas con OpenTelemetry.",
  expSpdDate: "May 2021 – Ene 2023",
  expSpdTeam: "· Integración Sportsbook",
  expSpdb1: "Desarrollé y mantuve los servicios de integración entre los productos de cliente y Kambi, el proveedor externo de apuestas deportivas, incluyendo la negociación de contratos de API y la compatibilidad hacia atrás.",
  expSpdb2: "Desarrollé microservicios Spring Boot sobre Oracle para apuestas, retiradas y reembolsos; punto de contacto del equipo para soporte de producción de tercer nivel.",
  expSpdb3: "Lideré la actualización de Java 8 a 17 y realicé pruebas de rendimiento para la puesta en producción y la planificación de capacidad.",
  expKcDate: "Nov 2025 – Actualidad",
  remote: "En remoto",
  expKcRole: "Profesor a tiempo parcial",
  expKcText: "Imparto el módulo de Big Data Processing (Scala y Apache Spark) en el Bootcamp de Big Data, IA y ML. <a href=\"#teaching\">Más en Docencia</a>.",
  expIndizenDate: "Nov 2020 – May 2021",
  expIndizenRole: "Java Software Engineer",
  expIndizenText: "Microservicios backend en Java y Spring Boot para la plataforma de operaciones hipotecarias de un banco, incluidas las reglas de elegibilidad de las solicitudes.",
  expIndraDate: "Jun 2018 – Nov 2020",
  expIndraRole: "Junior Java Engineer",
  expIndraText: "Backend y servicios SOAP/REST para un sistema global de venta de billetes de tren online, incluida una pasarela de pago para Visa, Mastercard, MADA y SADAD.",

  projEyebrow: "Trabajo seleccionado",
  projTitle: "Proyectos personales",
  projIntro: "Cosas que diseño, construyo y publico en mi tiempo libre.",
  statusLive: "Publicado",
  statusWip: "En desarrollo",
  details: "Detalles",
  playIt: "Jugar",
  mcSummary: "Un juego de números con matrículas españolas: combina las cifras con + − × ÷ hasta terminar exactamente en 0. Aproximadamente 1 de cada 10 matrículas no tiene solución, y ganas si lo detectas.",
  mcD1: "Motor del juego: una búsqueda recursiva con memoización comprueba cada matrícula, así que cada partida tiene solución o es imposible a propósito, y siempre se puede mostrar una solución (el modo de 7 números tarda unos milisegundos).",
  mcD2: "Reglas ajustadas con datos: solo 3.561 de las 6.561 combinaciones de cifras tienen solución si el 0 solo puede aparecer al final, así que las matrículas imposibles se eligen a propósito.",
  mcD3: "Sin frameworks, sin compilación y sin backend; en español e inglés con un pequeño sistema de traducción propio.",
  mcD4: "Adaptado hasta 320 px, temas claro y oscuro, etiquetas ARIA, foco de teclado y soporte para reducir animaciones.",
  mcD5: "Funciona con una Content-Security-Policy estricta y sin peticiones a terceros; APIs Web Share y Clipboard para compartir resultados.",
  lcCap1: "Búsqueda",
  lcCap2: "Canciones por tipo",
  lcCap3: "Letra + vídeo",
  lcSummary: "Una app Android nativa para seguir el Carnaval de Cádiz: eliges una agrupación, reproduces su actuación y lees la letra debajo, para cantar mientras la ves.",
  lcD1: "Busca actuaciones por agrupación o autor, y recorre las canciones agrupadas por modalidad: Presentación, Pasodoble, Cuplé, Popurrí.",
  lcD2: "Pantalla de letra con el reproductor de YouTube integrado encima y el texto con scroll independiente.",
  lcD3: "Catálogo sin conexión: un JSON incluido en la app se carga en una base de datos Room al primer arranque, con un modelo uno a muchos de actuaciones y canciones.",
  lcD4: "Herramientas de datos: un conversor pasa hojas de cálculo al formato del catálogo y evita canciones duplicadas.",

  skillsEyebrow: "Stack técnico",
  skillsTitle: "Tecnologías",
  skLang: "Lenguajes y frameworks",
  skArch: "Arquitectura y mensajería",
  skEda: "Arquitectura orientada a eventos",
  skApi: "APIs e integración",
  skOps: "Cloud y DevOps",
  skDb: "Bases de datos y caché",
  skObs: "Observabilidad",
  skSide: "Web y móvil (proyectos personales)",

  teachEyebrow: "Compartir conocimiento",
  teachTitle: "Docencia",
  teachRole: "Profesor de Big Data Processing",
  teachOrg: "KeepCoding · Bootcamp de Big Data, IA y ML",
  teachIntro: "Un módulo de dos semanas, una vez por semestre, para alumnos que van desde quien nunca ha programado hasta desarrolladores en activo. Los llevo desde crear su primer proyecto en IntelliJ hasta pipelines de datos con Spark.",
  teachW1: "Semana 1 · Scala",
  teachW1Text: "Configuración del IDE, sbt y JDK, fundamentos del lenguaje, objetos, case classes y funciones sobre colecciones.",
  teachW2: "Semana 2 · Apache Spark",
  teachW2Text: "Carga de ficheros, transformaciones ETL, RDDs frente a DataFrames y funciones de Spark SQL para extraer datos y generar informes.",
  teachMaterial: "Diseñé y mantengo el material del curso: un repositorio práctico con seis sesiones, ejercicios y un examen final, todo comprobado con tests de ScalaTest.",

  eduEyebrow: "Formación académica",
  eduTitle: "Formación",
  eduMaster: "Máster en Informática Aplicada a las Tecnologías Móviles",
  eduMasterOrg: "Universidad de Málaga (INFTEL), España",
  eduBachelor: "Grado en Ingeniería Informática",
  eduBachelorOrg: "ETS de Ingeniería Informática, Universidad de Málaga, España",
  eduErasmus: "Año Erasmus en la Universidad Tecnológica de Brno, República Checa (2016 – 2017).",
  langTitle: "Idiomas",
  langEs: "Español",
  langEn: "Inglés",
  native: "Nativo",

  contactEyebrow: "Hablemos",
  contactTitle: "Contacto",
  contactIntro: "La mejor forma de contactarme es un mensaje por LinkedIn. Mis datos de contacto también están en mi CV.",
  basedIn: "Vivo en España · Trabajo en Gibraltar",

  footerTag: "Ingeniero backend construyendo sistemas en tiempo real.",
  footerBuilt: "Hecho a mano con HTML, CSS y JavaScript."
};

const TYPED = {
  en: ["Staff Software Engineer", "Backend & distributed systems", "Java · SpringBoot · Kafka · Kubernetes", "Scala & Spark instructor"],
  es: ["Staff Software Engineer", "Backend y sistemas distribuidos", "Java · Kafka · SpringBoot · Kubernetes", "Profesor de Scala y Spark"]
};

const META_DESCRIPTION = {
  es: "Ivan Corbacho Fuerte, Staff Software Engineer: sistemas backend en tiempo real orientados a eventos con Java, Spring Boot, Kafka y Kubernetes. Trayectoria, proyectos y docencia."
};

// English originals, read from the page once.
const EN = {};
let enDescription = "";

function captureEnglish() {
  document.querySelectorAll("[data-i18n]").forEach((el) => { EN[el.dataset.i18n] ??= el.textContent; });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { EN[el.dataset.i18nHtml] ??= el.innerHTML; });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { EN[el.dataset.i18nAria] ??= el.getAttribute("aria-label"); });
  EN.pageTitle = document.title;
  enDescription = document.querySelector('meta[name="description"]').content;
}

function applyLanguage(lang) {
  const dict = lang === "es" ? ES : EN;
  const t = (key) => dict[key] ?? EN[key];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.title = t("pageTitle");
  document.querySelector('meta[name="description"]').content = lang === "es" ? META_DESCRIPTION.es : enDescription;
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });
  try { localStorage.setItem("lang", lang); } catch (e) { /* storage blocked */ }
  document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang } }));
}

function initialLanguage() {
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { /* storage blocked */ }
  if (saved === "en" || saved === "es") return saved;
  return (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
}

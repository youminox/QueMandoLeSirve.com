export const SITE_DOMAIN = "QueMandoLeSirve.com";
export const SITE_NAME = "Qué Mando Le Sirve";
export const SITE_URL = "https://quemandolesirve.com";
export const SITE_TAGLINE =
  "Buscador de Mandos Compatibles, Códigos Universales y Comparativas de Controles Remotos";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-23";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "mandos-tv",
    name: "Mandos para Televisores y Smart TV",
    shortName: "TV y Smart TV",
    icon: "📺",
    badge: "Samsung · LG Magic · Sony · Xiaomi · TCL · Hisense",
    description:
      "Análisis por código OEM, tablas de códigos universales y emparejamiento Bluetooth para mandos originales y compatibles de televisores Samsung, LG, Sony, Xiaomi, TCL, Hisense, Philips y Panasonic.",
    seoTitle: "Mandos para Televisores y Smart TV: Repuestos OEM y Códigos",
    seoDescription:
      "Identifica qué mando sirve para tu televisor Samsung, LG, Sony, Xiaomi, TCL, Hisense, Philips o Panasonic: modelos SolarCell, Magic Remote, códigos y solución de fallos.",
  },
  {
    id: "mandos-universales",
    name: "Mandos Universales y Botones Grandes",
    shortName: "Universales y Mayores",
    icon: "🎛️",
    badge: "One For All · SofaBaton · Flipper · SeKi · GE",
    description:
      "Comparativas de mandos universales multi-dispositivo (IR + Bluetooth), sustitutos reales de Logitech Harmony, modelos simplificados para personas mayores y guías de programación paso a paso.",
    seoTitle: "Mandos Universales para TV y Personas Mayores: Comparativas y Guías",
    seoDescription:
      "Compara One For All Contour, Evolve, Smart Control, SofaBaton U2/X1S, Flipper Big Button, SeKi y GE 33709, más guías de programación, aprendizaje IR y reparación.",
  },
  {
    id: "mandos-aire-acondicionado",
    name: "Mandos de Aire Acondicionado y Clima",
    shortName: "Aire Acondicionado",
    icon: "❄️",
    badge: "Chunghop · Daikin · Midea · Fujitsu · Sensibo · Tado",
    description:
      "Mandos universales 1000 en 1 y 4000 códigos, repuestos dedicados para Daikin, Mitsubishi, Fujitsu, Midea, Gree y LG, controladores Wi-Fi inteligentes y diccionario de símbolos y códigos.",
    seoTitle: "Mandos para Aire Acondicionado Split e Inverter: Códigos y Repuestos",
    seoDescription:
      "Encuentra el mando exacto para tu split o minisplit: Chunghop K-1028E, KT-9018E, Midea RG10A, Daikin ARC480, Sensibo Sky, Tado V3+ y tablas de códigos por marca.",
  },
  {
    id: "mandos-inteligentes-wifi",
    name: "Hubs Inteligentes Wi-Fi IR y RF",
    shortName: "Hubs Wi-Fi IR/RF",
    icon: "📡",
    badge: "BroadLink RM4 · SwitchBot Hub 2 · Aqara · Matter",
    description:
      "Emisores infrarrojos y radiofrecuencia 433 MHz para controlar televisor, aire acondicionado, ventiladores de techo y persianas desde el móvil, Alexa, Google Home y Apple HomeKit.",
    seoTitle: "Mandos Inteligentes Wi-Fi y Hubs IR/RF para Alexa, Google y HomeKit",
    seoDescription:
      "Analizamos BroadLink RM4 Mini y Pro, SwitchBot Hub 2 con Matter, Aqara Hub M2 y MOES Tuya, además de tutoriales de rutinas por voz y clonado RF 433 MHz.",
  },
  {
    id: "mandos-streaming-multimedia",
    name: "Mandos de Streaming, TV Box y Decos",
    shortName: "Streaming y TV Box",
    icon: "🎬",
    badge: "Fire TV · Chromecast · Apple TV · Roku · Air Mouse",
    description:
      "Repuestos y mandos avanzados con retroiluminación y localizador para Fire TV Stick, Chromecast Google TV, Apple TV, Roku, Android TV Box, Air Mouse y decodificadores de operadoras.",
    seoTitle: "Mandos para Fire TV, Chromecast, Roku, Apple TV y Decodificadores",
    seoDescription:
      "Compara Alexa Voice Remote Pro, Roku Voice Remote Pro, Siri Remote USB-C, Chromecast G9N9N y WeChip G20S Pro, junto con guías de reseteo y programación de operadoras.",
  },
  {
    clusterFallback: false,
    id: "mandos-proyectores-sonido",
    name: "Mandos para Proyectores y Barras de Sonido",
    shortName: "Proyectores y Sonido",
    icon: "🔊",
    badge: "Epson · BenQ · Bose · Yamaha · Denon · HDMI-CEC",
    description:
      "Mandos de sustitución para proyectores Epson, BenQ, Optoma y XGIMI, barras de sonido Bose, Yamaha, Samsung y Sony, receptores AV Denon, repetidores IR y configuración HDMI-CEC.",
    seoTitle: "Mandos para Proyectores, Barras de Sonido, Audio AV y HDMI-CEC",
    seoDescription:
      "Recupera el control de tu cine en casa: repuestos Epson, BenQ, Bose, Yamaha FSR78, Denon RC-1244, Logitech Z906, extensores IR para muebles cerrados y guías ARC/eARC.",
  } as ClusterMeta,
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}

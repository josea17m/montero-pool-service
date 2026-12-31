import type { AreaItem, ServiceItem } from "../site";

/** Spanish text for SERVICES. Place names always stay in English. */
export const SERVICES_ES: Record<string, Pick<ServiceItem, "name" | "shortName" | "description">> = {
  "pool-maintenance": {
    name: "Mantenimiento semanal de piscinas",
    shortName: "Mantenimiento semanal",
    description:
      "Cada semana probamos el agua, sacamos hojas, cepillamos, aspiramos y revisamos el equipo para que tu piscina esté lista todo el año.",
  },
  "filter-cleaning": {
    name: "Limpieza de filtros de piscina",
    shortName: "Limpieza de filtros",
    description:
      "Desarmamos filtros de cartucho y DE, los lavamos con manguera, los desengrasamos, lubricamos los O-rings y comprobamos el flujo.",
  },
  "pool-restore": {
    name: "Recuperación de piscinas verdes y restauración",
    shortName: "Recuperación de piscinas verdes",
    description:
      "Eliminamos algas, hacemos lavado ácido, limpiamos azulejo, reparamos plaster y volvemos a balancear toda el agua.",
  },
  "pool-repair": {
    name: "Revisión del sistema y reparación de fugas",
    shortName: "Revisión del sistema",
    description:
      "Revisamos la bomba, el filtro, el calentador, el sistema de sal y las válvulas para encontrar qué falla, y reparamos fugas en tubería de PVC.",
  },
};

type AreaText = Pick<AreaItem, "county" | "title" | "metaDescription" | "heroSubtitle" | "localIntro" | "climateNote" | "faqs">;

/** Spanish text for AREAS. Cities, counties and neighborhoods stay in English. */
export const AREAS_ES: Record<string, AreaText> = {
  "richmond-tx": {
    county: "Fort Bend County",
    title: "Servicio y Limpieza de Piscinas en Richmond, TX | M&T Pool Service",
    metaDescription:
      "Limpieza semanal de piscinas y albercas, filtros y revisión del sistema en Richmond, TX (Aliana, Pecan Grove, Harvest Green, 77406). (321) 404-9902.",
    heroSubtitle:
      "Mantenimiento semanal en el que puedes confiar, limpieza de filtros y revisión del sistema para casas de Richmond y Fort Bend County.",
    localIntro:
      "M&T Pool Service hace rutas semanales por todo Richmond, TX: desde los patios con robles de Pecan Grove hasta las piscinas modernas de Aliana, Harvest Green, Long Meadow Farms, Veranda y Lakes of Bella Terra. Cada semana dejamos tu agua cristalina, balanceada y segura, sin contratos largos.",
    climateNote:
      "Entre el calor fuerte del verano en Fort Bend, los aguaceros del Golfo, el polen de roble y las heladas repentinas de Texas, las piscinas de Richmond necesitan química constante y revisiones a tiempo del equipo para evitar algas verdes y tuberías rotas.",
    faqs: [
      {
        q: "¿Qué vecindarios de Richmond, TX atienden?",
        a: "Atendemos piscinas residenciales en todo Richmond, incluidos Pecan Grove, Aliana, Harvest Green, Long Meadow Farms, Veranda, Waterside Estates y Lakes of Bella Terra, en los códigos postales 77406, 77407 y 77469.",
      },
      {
        q: "¿Pueden aclarar mi piscina verde en Richmond?",
        a: "Sí. La recuperación incluye un tratamiento de choque fuerte contra las algas, cepillado, limpiezas de filtro y balance de seguimiento hasta que el agua vuelve a estar clara y lista para nadar.",
      },
      {
        q: "¿Ofrecen servicio bilingüe en Richmond, TX?",
        a: "Sí. Atendemos en español y en inglés, con respuesta rápida por teléfono, mensaje de texto o WhatsApp.",
      },
    ],
  },
  "katy-tx": {
    county: "Harris County, Fort Bend County y Waller County",
    title: "Servicio y Limpieza de Piscinas en Katy, TX | M&T Pool Service",
    metaDescription:
      "Servicio semanal de piscinas y albercas, limpieza de filtros y revisión del sistema en Katy, TX (Cinco Ranch, Firethorne, Grand Lakes, 77494). (321) 404-9902.",
    heroSubtitle:
      "Mantenimiento semanal, limpieza profunda de filtros y revisión completa del sistema en Katy y Cinco Ranch.",
    localIntro:
      "En todo Katy, TX, los dueños de casa cuentan con M&T Pool Service para un mantenimiento semanal puntual y diagnósticos honestos. Ya sea que tu piscina esté en Cinco Ranch, Firethorne, Grand Lakes, Seven Meadows o Nottingham Country, nuestros técnicos se encargan en cada visita del balance del agua, las hojas, el cepillado, el aspirado y el cuidado del filtro.",
    climateNote:
      "En Katy, el sol fuerte y el polvo que trae el viento gastan rápido el cloro y tapan los filtros de cartucho y DE antes de lo esperado. El balance semanal y dos limpiezas profundas de filtro al año mantienen fuerte la circulación y alargan la vida de la bomba.",
    faqs: [
      {
        q: "¿Atienden Cinco Ranch y Firethorne en Katy, TX?",
        a: "Sí. Tenemos rutas semanales de mantenimiento en Cinco Ranch, Firethorne, Grand Lakes, Seven Meadows, Cane Island, Nottingham Country y los códigos postales cercanos de Katy (77494, 77450, 77493).",
      },
      {
        q: "¿Qué marcas de equipo revisan en Katy?",
        a: "Revisamos bombas, filtros, calentadores, sistemas de sal, válvulas y controles de automatización de las principales marcas, como Pentair, Hayward y Jandy, y te decimos qué falla.",
      },
      {
        q: "¿Cada cuánto debo limpiar el filtro de mi piscina en Katy?",
        a: "Para la mayoría de las piscinas de Katy recomendamos una limpieza profunda del filtro de cartucho o DE cada 3 a 6 meses, sobre todo después de la temporada de polen en primavera y del uso fuerte del verano.",
      },
    ],
  },
  "sugar-land-tx": {
    county: "Fort Bend County",
    title: "Servicio y Mantenimiento de Piscinas en Sugar Land, TX | M&T Pool Service",
    metaDescription:
      "Mantenimiento semanal de piscinas y albercas, filtros y revisión del sistema en Sugar Land, TX (First Colony, Riverstone, New Territory, Greatwood). (321) 404-9902.",
    heroSubtitle:
      "Cuidado semanal constante, agua cristalina bien balanceada y revisión cuidadosa del sistema para casas de Sugar Land.",
    localIntro:
      "M&T Pool Service ofrece limpieza semanal completa, mantenimiento de filtros y revisión del sistema en todo Sugar Land, TX, incluidos First Colony, Riverstone, New Territory, Greatwood, Telfair, Sweetwater y Sugar Creek. Cuidamos el plaster, el azulejo y el equipo para que tu patio siempre esté listo para recibir visitas.",
    climateNote:
      "Los árboles grandes de vecindarios como First Colony, Sugar Creek y Greatwood dejan caer hojas y materia orgánica en los skimmers todo el año. Sacar hojas, cepillar, vaciar canastas cada semana y tener el estabilizador en su nivel previene manchas y algas.",
    faqs: [
      {
        q: "¿Qué incluye el servicio semanal de piscina en Sugar Land, TX?",
        a: "Cada visita semanal incluye prueba y balance completo del agua, limpieza de la superficie, vaciado de las canastas del skimmer y de la bomba, cepillado de paredes y escalones, aspirado según haga falta y una inspección visual completa del equipo.",
      },
      {
        q: "¿Hacen lavado ácido y limpieza de azulejo en Sugar Land?",
        a: "Sí. Si tu piscina tiene sarro de calcio, manchas minerales difíciles o muchas algas acumuladas, nuestro equipo de restauración ofrece vaciado, lavado ácido, limpieza de azulejo y balance del agua nueva.",
      },
      {
        q: "¿Qué tan rápido vienen si se descompone la bomba o el calentador?",
        a: "Ofrecemos diagnóstico la misma semana en todo Sugar Land (77478, 77479, 77498), para que sepas qué falla antes de que salgan algas.",
      },
    ],
  },
  "fulshear-tx": {
    county: "Fort Bend County",
    title: "Servicio y Limpieza de Piscinas en Fulshear, TX | M&T Pool Service",
    metaDescription:
      "Mantenimiento semanal de piscinas y albercas, filtros y revisión del sistema en Fulshear, TX (Cross Creek Ranch, Jordan Ranch, Tamarron, 77441). (321) 404-9902.",
    heroSubtitle:
      "Limpieza semanal, cuidado de la química del agua y revisión del sistema para las comunidades de Fulshear.",
    localIntro:
      "Mientras Fulshear sigue creciendo, M&T Pool Service mantiene impecables las piscinas de Cross Creek Ranch, Jordan Ranch, Tamarron, Fulbrook y Polo Ranch. Desde piscinas recién construidas que necesitan una química de arranque cuidadosa hasta piscinas con años en las que falla la bomba, el calentador o la automatización, damos un servicio local en el que puedes confiar.",
    climateNote:
      "En Fulshear, el sol directo y el polvo de las construcciones cercanas pueden subir el pH, enturbiar el agua y cargar los filtros de cartucho muy rápido. El balance semanal constante y las limpiezas de filtro a tiempo protegen el plaster y el equipo inteligente.",
    faqs: [
      {
        q: "¿Atienden Cross Creek Ranch y Tamarron en Fulshear?",
        a: "Sí. Atendemos piscinas en todo Fulshear (77441), incluidos Cross Creek Ranch, Jordan Ranch, Tamarron, Fulbrook y Fulbrook on Fulshear Creek.",
      },
      {
        q: "¿Atienden piscinas de sal y sistemas de automatización?",
        a: "Sí. Damos mantenimiento a piscinas de cloro y de sal, y revisamos automatización, válvulas, calentadores y bombas de velocidad variable de Pentair, Hayward y Jandy para encontrar qué falla.",
      },
      {
        q: "¿Cómo pido una cotización gratis en Fulshear, TX?",
        a: "Llama o manda un mensaje al (321) 404-9902, escríbenos por WhatsApp o llena el formulario en línea. Contestamos el mismo día.",
      },
    ],
  },
  "houston-tx": {
    county: "Harris County y Fort Bend County",
    title: "Servicio y Limpieza de Piscinas en Houston, TX 77025 | M&T Pool Service",
    metaDescription:
      "Cuidado semanal de piscinas y albercas, filtros y revisión del sistema en Houston 77025 (Braeswood Place, Willow Meadows), Meyerland, Bellaire y Mission Bend. (321) 404-9902.",
    heroSubtitle:
      "Mantenimiento semanal, limpieza de filtros, recuperación de piscinas verdes y revisión del sistema en Houston 77025 (Braeswood Place, Willow Meadows), en Meyerland y Bellaire, que quedan cerca, en Mission Bend y en West Houston.",
    localIntro:
      "M&T Pool Service hace rutas semanales por Southwest Houston y West Houston, incluidos Braeswood Place y Willow Meadows en 77025, Meyerland y Bellaire, que quedan cerca, y también Mission Bend, Alief, Westchase, Energy Corridor, Briar Forest y Memorial. Damos mantenimiento semanal, limpieza profunda de filtros, recuperación de piscinas verdes y revisión del sistema, sin contratos largos.",
    climateNote:
      "La temporada larga y húmeda de Houston y las tormentas fuertes del Golfo son ideales para que las algas crezcan rápido y la química cambie de golpe. Nuestras visitas semanales mantienen estable el desinfectante y detectan temprano fugas en bombas, sellos y válvulas.",
    faqs: [
      {
        q: "¿Qué partes de Houston cubren?",
        a: "Atendemos Southwest Houston y West Houston, incluidos Braeswood Place y Willow Meadows en 77025, Meyerland y Bellaire, que quedan cerca, y Mission Bend, Alief, Westchase, Energy Corridor, Briar Forest y Memorial, además de ciudades vecinas de Fort Bend como Richmond, Sugar Land, Katy, Fulshear, Missouri City, Stafford y Rosenberg.",
      },
      {
        q: "Mi bomba gotea o mi calentador dejó de funcionar. ¿Lo pueden revisar en Houston?",
        a: "Sí. Revisamos bombas ruidosas o con fuga, calentadores, válvulas atascadas y controles de automatización, y encontramos qué falla. También reparamos fugas de tubería.",
      },
      {
        q: "¿Piden un contrato anual para la limpieza semanal?",
        a: "No, no te amarramos a contratos largos. Nos ganamos tu confianza cada semana con un servicio cumplido y buena comunicación.",
      },
    ],
  },
  "missouri-city-tx": {
    county: "Fort Bend County y Harris County",
    title: "Servicio y Limpieza de Piscinas en Missouri City, TX | M&T Pool Service",
    metaDescription:
      "Limpieza semanal de piscinas y albercas, filtros y revisión del sistema en Missouri City, TX (Sienna, Quail Valley, Lake Olympia, 77459). (321) 404-9902.",
    heroSubtitle:
      "Mantenimiento semanal cumplido, limpieza de filtros y revisión del sistema para casas de Sienna, Quail Valley y Missouri City.",
    localIntro:
      "M&T Pool Service mantiene impecables las piscinas de Missouri City, TX, incluidos Sienna, Quail Valley, Lake Olympia, Brightwater y las secciones de Riverstone que están en Missouri City. Ya sea que necesites un balance semanal confiable o que alguien revise una bomba o un calentador que falla, llegamos a tiempo y sin contratos anuales.",
    climateNote:
      "En Missouri City, la mucha humedad, las tormentas de verano del Golfo y los robles grandes pueden enturbiar el agua y saturar los cartuchos del filtro muy rápido. Sacar hojas, cepillar y balancear el agua cada semana mantiene lejos las algas todo el año.",
    faqs: [
      {
        q: "¿Dan servicio semanal en Sienna y Quail Valley?",
        a: "Sí. Atendemos piscinas residenciales en Sienna, Quail Valley, Lake Olympia, Brightwater y los códigos postales cercanos de Missouri City (77459 y 77489).",
      },
      {
        q: "¿Pueden revisar una bomba o un calentador que dejó de funcionar en Missouri City, TX?",
        a: "Sí. Revisamos bombas, calentadores, sistemas de sal y controles de automatización Pentair, Hayward y Jandy para encontrar qué falla, y reparamos fugas en tubería de PVC.",
      },
      {
        q: "¿Cómo pido una cotización gratis en Missouri City?",
        a: "Llama o manda un mensaje al (321) 404-9902, escríbenos por WhatsApp o llena el formulario en línea. Contestamos el mismo día, en español o en inglés.",
      },
    ],
  },
  "rosenberg-tx": {
    county: "Fort Bend County",
    title: "Servicio y Limpieza de Piscinas en Rosenberg, TX | M&T Pool Service",
    metaDescription:
      "Mantenimiento semanal de piscinas y albercas, filtros, piscinas verdes y revisión del sistema en Rosenberg, TX (Summer Lakes, Kingdom Heights, 77471). (321) 404-9902.",
    heroSubtitle:
      "Limpieza semanal puntual, recuperación de piscinas con algas y revisiones honestas del sistema en Rosenberg y Fort Bend County.",
    localIntro:
      "A pocos minutos de Richmond, M&T Pool Service hace rutas semanales por todo Rosenberg, TX: Summer Lakes, Kingdom Heights, Bryan Crossing, Walnut Creek y los vecindarios cerca de Brazos Town Center. Nos encargamos de cada detalle, desde el balance químico hasta desarmar y lavar el filtro o revisar el sistema.",
    climateNote:
      "El viento de campo abierto y el calor fuerte del verano en Fort Bend llevan polvo, polen y mucho sol a las piscinas de Rosenberg, y el cloro se gasta rápido. El balance semanal constante y dos limpiezas de filtro al año protegen el plaster y mantienen el agua en su punto.",
    faqs: [
      {
        q: "¿Qué vecindarios de Rosenberg, TX cubren?",
        a: "Atendemos casas en todo Rosenberg (77471 y 77469), incluidos Summer Lakes, Kingdom Heights, Bryan Crossing, Walnut Creek y las comunidades cercanas de Fort Bend.",
      },
      {
        q: "¿Recuperan piscinas verdes en Rosenberg?",
        a: "Sí. Recuperamos piscinas verdes o descuidadas después de una tormenta con tratamiento de choque fuerte contra algas, cepillado, limpieza del filtro y lavado ácido cuando hace falta.",
      },
      {
        q: "¿Sus técnicos hablan español e inglés?",
        a: "Sí. Damos todo el servicio y la comunicación en español y en inglés, por teléfono, mensaje de texto o WhatsApp.",
      },
    ],
  },
  "stafford-tx": {
    county: "Fort Bend County y Harris County",
    title: "Servicio y Limpieza de Piscinas en Stafford, TX | M&T Pool Service",
    metaDescription:
      "Mantenimiento semanal de piscinas y albercas, limpieza de filtros y revisión del sistema en Stafford y Meadows Place, TX (77477). Llama al (321) 404-9902.",
    heroSubtitle:
      "Cuidado semanal constante, limpieza profunda de filtros y diagnóstico rápido de equipos en Stafford y Meadows Place.",
    localIntro:
      "Stafford queda justo entre Mission Bend, Sugar Land y Southwest Houston, y sus vecinos cuentan con M&T Pool Service para un mantenimiento semanal atento y revisiones confiables. Atendemos Stafford Run, Meadows Place, Dove Country y las piscinas residenciales cercanas en 77477, sin contratos que te amarren.",
    climateNote:
      "Los patios con años en Stafford y Meadows Place suelen tener árboles grandes y bombas o calentadores viejos que hay que vigilar. Nuestra revisión visual del equipo cada semana detecta fugas pequeñas en sellos y filtros tapados antes de que se conviertan en averías caras.",
    faqs: [
      {
        q: "¿Atienden piscinas en Stafford y Meadows Place, TX?",
        a: "Sí. Tenemos rutas semanales de mantenimiento, limpieza de filtros y revisión del sistema en Stafford (77477) y en las zonas vecinas de Meadows Place, Sugar Land y Mission Bend.",
      },
      {
        q: "¿Cada cuánto debo programar la limpieza de un filtro DE o de cartucho?",
        a: "Cada 3 a 6 meses en el clima de Greater Houston: normalmente una vez después de que cae el polen de primavera y otra después de la temporada fuerte de verano.",
      },
      {
        q: "¿Atienden piscinas de cloro y de sal en Stafford?",
        a: "Sí. Damos mantenimiento a piscinas de cloro tradicional y de sal, y cada semana revisamos la celda de sal, el estabilizador, el pH, la alcalinidad y el estado del equipo.",
      },
    ],
  },
  "memorial-houston-tx": {
    county: "Harris County",
    title: "Servicio y Limpieza de Piscinas en Memorial, Houston, TX | M&T Pool Service",
    metaDescription:
      "Limpieza semanal de piscinas y albercas, filtros y revisión del sistema en Memorial, Houston, TX (77024, 77079). Llama o escribe al (321) 404-9902.",
    heroSubtitle:
      "Mantenimiento semanal, limpieza de filtros y revisión del sistema para casas de Memorial, desde Memorial Bend hasta Nottingham Forest.",
    localIntro:
      "M&T Pool Service cuida piscinas de patio en Memorial, en el lado oeste de Houston, incluidos Memorial Bend, Frostwood, Fonn Villas, Nottingham Forest, Wilchester, Gaywood y Rustling Pines. Cada semana medimos y balanceamos el agua, sacamos hojas, cepillamos, vaciamos las canastas y aspiramos según haga falta, y después te mandamos un reporte con fotos. Sin contratos largos.",
    climateNote:
      "Memorial es una de las zonas arboladas de Houston, y los árboles altos junto a Buffalo Bayou dejan caer hojas, polen y ramitas en el agua. Si se quedan ahí, llenan las canastas, frenan el paso del agua y pueden manchar el fondo. Sacar hojas cada semana y tener el filtro limpio evita que se acumulen, y después de una tormenta fuerte hay que volver a medir el agua.",
    faqs: [
      {
        q: "¿Qué partes de Memorial cubren?",
        a: "Atendemos casas en Memorial Bend, Frostwood, Fonn Villas, Nottingham Forest, Wilchester, Gaywood y Rustling Pines, en los códigos postales 77024 y 77079. Si tu calle queda cerca y no está en la lista, llama o manda un mensaje al (321) 404-9902 y te decimos.",
      },
      {
        q: "Mi patio tiene muchos árboles. ¿Basta con el servicio semanal?",
        a: "Para la mayoría de las piscinas, sí. En cada visita limpiamos la superficie, vaciamos las canastas del skimmer y de la bomba, cepillamos y aspiramos según haga falta. Cuando los árboles sueltan muchas hojas, ayuda que vacíes tú la canasta del skimmer entre visitas para que el agua siga circulando.",
      },
      {
        q: "¿Pueden revisar una bomba o un calentador que dejó de funcionar en Memorial?",
        a: "Sí. Revisamos bombas, filtros, calentadores, sistemas de sal, válvulas y controles de automatización, encontramos el problema y te lo explicamos en palabras sencillas. También reparamos fugas de tubería.",
      },
    ],
  },
  "pearland-tx": {
    county: "Brazoria County, Harris County y Fort Bend County",
    title: "Servicio y Limpieza de Piscinas en Pearland, TX | M&T Pool Service",
    metaDescription:
      "Limpieza semanal de piscinas y albercas, filtros y revisión del sistema en Pearland, TX (Shadow Creek Ranch, Silverlake, 77584 y 77581). (321) 404-9902.",
    heroSubtitle:
      "Mantenimiento semanal, limpieza de filtros y revisión del sistema para casas de Pearland, desde Shadow Creek Ranch hasta Silverlake.",
    localIntro:
      "M&T Pool Service cuida piscinas de patio en Pearland, TX, incluidos Shadow Creek Ranch, Silverlake, Southern Trails, West Oaks, Sunset Meadows y The Lakes at Highland Glen. Cada semana medimos y balanceamos el agua, sacamos hojas, cepillamos, vaciamos las canastas y aspiramos según haga falta, y después te mandamos un reporte con fotos. Sin contratos largos.",
    climateNote:
      "Pearland es plano, tiene suelo de arcilla y drena hacia Clear Creek, así que un aguacero fuerte del Golfo puede dejar los patios empapados. En la piscina, esa lluvia diluye el cloro y el estabilizador, sube el nivel del agua y arrastra tierra y hojas. Medir el agua cada semana, y otra vez después de una tormenta fuerte, ayuda a frenar las algas antes de que se instalen.",
    faqs: [
      {
        q: "¿Qué vecindarios de Pearland, TX atienden?",
        a: "Atendemos casas en Shadow Creek Ranch, Silverlake, Southern Trails, West Oaks, Sunset Meadows y The Lakes at Highland Glen, en los códigos postales 77581 y 77584. Si tu calle queda cerca y no está en la lista, llama o manda un mensaje al (321) 404-9902 y te decimos.",
      },
      {
        q: "Mi piscina se puso verde después de una tormenta. ¿La pueden recuperar en Pearland?",
        a: "Sí. La recuperación incluye tratamiento contra las algas, cepillado, limpieza del filtro y balance de seguimiento hasta que el agua vuelve a estar clara y balanceada.",
      },
      {
        q: "¿Atienden piscinas de sal en Pearland?",
        a: "Sí. Damos mantenimiento a piscinas de cloro y de sal. En las de sal también revisamos la celda, el nivel de sal y el pH, y si el sistema no está produciendo cloro encontramos el problema.",
      },
    ],
  },
};

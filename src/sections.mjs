// Visible top-level frames of "Brand Guidelines · Plantilla" (9:190), page "01 · Plantilla", in order: [node id, height in px].
// Frames hidden in Figma are left out (Personalidad, Orientación del logotipo no: it is visible, Submarcas, Uso especial
// para eventos, Uso tipográfico, Sistema de íconos, Contenido digital, Pauta, Impresos). "Frame 7" (41:446), the
// floating MENÚ button, is replaced by the bottom navigation bar (src/main.js).
export const sections = [
  ['2:2', 872],        // 01 · Portada
  ['8:227', 1420],     // 02 · Introducción
  ['2:12', 1428],      // 03 · Índice
  ['2:86', 1080],      // 03 · Core Values
  ['8:294', 1655],     // 04 · ADN
  ['8:410', 1457],     // 05 · Nuestra Misión
  ['8:445', 749],      // 06-Pilares
  ['12:264', 1183],    // 08- Voz
  ['4074:586', 1960],  // Voz · En la práctica
  ['13:208', 1080],    // 09 · Logotipo
  ['3:14', 678],       // 10 · Logo · Standard
  ['14:353', 678],     // 11. Logo con tagline
  ['6008:1697', 1080], // 11e · Wordmark vivo · En movimiento
  ['6008:1082', 1080], // 11b · Wordmark vivo · Anatomía
  ['6008:1275', 900],  // 11c · Wordmark vivo · La regla
  ['6008:1464', 1410], // 11d · Wordmark vivo · Combinaciones
  ['14:397', 714],     // 12. Logotipo Clear space
  ['15:511', 1081],    // 13. Logotipo orientación
  ['17:1225', 989],    // 14. Logotipo Tamaños
  ['15:661', 1221],    // 15-Logotipo ejemplos de aplicación
  ['15:927', 1639],    // 16-Logotipo usos incorrectos
  ['4020:287', 1080],  // 17 - Isotipo
  ['4018:274', 678],   // 18 - Isotipo estándar
  ['4020:304', 714],   // 19 - Isotipo clear space
  ['4022:394', 800],   // 20 - Isotipo orientación
  ['4023:320', 1080],  // 21 - Isotipo ejemplos de aplicación
  ['4023:496', 1243],  // 22 - Isotipo usos incorrectos
  ['6017:3736', 795],  // 22b - Emblemas
  ['19:2758', 1080],   // 28 - Color
  ['20:2771', 1779],   // 29 - Color Paleta Principal
  ['20:2897', 1121],   // 30 - Color Armonías
  ['31:1034', 1157],   // 32 - Color usos incorrectos
  ['27:485', 1080],    // 33 - Tipografía
  ['27:498', 2543],    // 34 - Tipografía Títulos
  ['27:597', 685],     // 35 - Tipografía Subtítulos
  ['27:573', 686],     // 36 - Tipografía Texto Corrido
  ['33:1232', 919],    // 37 - Tipografía Jerarquía Visual
  ['31:1142', 1678],   // 38 - Tipografía Usos Incorrectos
  ['27:654', 1080],    // Divisor · Lenguaje Visual
  ['4027:320', 1587],  // Lenguaje Visual · Geometría sagrada
  ['28:667', 898],     // Lenguaje Visual · Texturas
  ['4043:310', 1080],  // Divisor · Fotografía
  ['23:471', 1031],    // Fotografía · Principios
  ['4043:333', 1001],  // Fotografía · Comida y bebida
  ['4043:371', 1031],  // Fotografía · Personas
  ['4043:409', 971],   // Fotografía · Eventos
  ['4043:447', 1031],  // Fotografía · Espacios
  ['4075:600', 1546],  // Fotografía · Usos incorrectos
  ['29:776', 1080],    // Divisor · Key Visuals
  ['29:789', 5465],    // Key Visuals · Piezas
  ['30:867', 937],     // Descargar manual
  ['30:904', 846],     // Cierre
].map(([node, h]) => ({ node, h, id: `n${node.replace(':', '-')}`, file: `n${node.replace(':', '-')}` }));

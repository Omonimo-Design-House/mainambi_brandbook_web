// Everything that changes between projects lives here. build.mjs reads it.
export default {
  // <head>
  lang: 'es',
  title: 'Mainambí® — Brand guidelines',
  description: 'Brand guidelines de Mainambí® por Omónimo Design House.',
  googleFonts: 'https://fonts.googleapis.com/css2?family=Google+Sans+Flex:ital,opsz,wght@0,6..144,100..1000;1,6..144,100..1000&display=swap',

  designWidth: 1920,
  pageBackground: '#f6efdd',

  fonts: {
    Google_Sans_Flex: "'Google Sans Flex', sans-serif",
  },
  fontFaces: [],

  // Index rows: clicked node id -> target section node id.
  nav: {
    '2:25': '2:86',         // Core Values
    '2:30': '13:208',       // Logotipo
    '4020:299': '4020:287', // Isotipo
    '2013:875': '19:2758',  // Color
    '2:50': '27:485',       // Tipografía
    '2:58': '27:654',       // Lenguaje Visual
    '4045:598': '4043:310', // Fotografía
    '2:61': '29:776',       // Key Visuals
  },
  navFallback: {},
  links: {},

  // Bottom floating menu (replaces the Figma MENÚ button). label -> section node id.
  menu: [
    ['Inicio', '2:2'],
    ['Índice', '2:12'],
    ['Core values', '2:86'],
    ['Logotipo', '13:208'],
    ['Isotipo', '4020:287'],
    ['Color', '19:2758'],
    ['Tipografía', '27:485'],
    ['Lenguaje visual', '27:654'],
    ['Fotografía', '4043:310'],
    ['Key visuals', '29:776'],
  ],

  // Nodes with Figma's GLASS effect (CSS approximation is applied to them).
  // Video fills on frames published as shots (file goes in src/media).
  shotVideos: {
    '4027:320': [{ file: 'fondos.mp4', poster: 'fondos.jpg', x: 572, y: 231, w: 1136, h: 639, r: 29, border: '1px solid #130000' }],
  },
  glassNodes: ['41:453', '41:457', '13:287', '41:469', '41:477'],

  floating: [],
  favicon: null,
};

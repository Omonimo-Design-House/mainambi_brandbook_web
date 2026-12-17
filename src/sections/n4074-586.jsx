import { fv, Chrome } from './_shared.jsx';
const assetPathPrefix = "https://www.figma.com/api/mcp/asset/2ca30981-9345-452a-bb1b-74d54d91cc2d";
const escalas = ['4237ba69a1a2bec7', 'b0a2f0c8d18a4dfc', 'fc1310ff6ccb2555', '7b58616387a2730a', 'f8ff9ab293b4adc4'].map(h => `${assetPathPrefix}/${h}.svg`);
const tono = [['Formal', 'Cercano'], ['Apurado', 'Pausado'], ['Exagerado', 'Sobrio'], ['Técnico', 'Sensorial'], ['Serio', 'Juguetón']];
const usamos = ['tarde', 'samán', 'sombra', 'quedarse', 'familia', 'sábado', 'atardecer', 'tierra caliente', 'camino', 'vecinos', 'cosecha', 'volver'];
const evitamos = ['exclusivo', 'lujo', 'paraíso', 'inversión segura', 'valorización', 'oportunidad única', 'precio por metro', 'el mejor', 'espectacular'];
const reglas = [
  ['Mostrar en lugar de calificar', '«A las cinco la luz entra por debajo del samán.»', '«Un paisaje espectacular.»'],
  ['Ser específicos: qué lote, qué día, qué hora', '«Atardecer desde el lote 12, sábado 5:30 p.m.»', '«Las mejores vistas de la zona.»'],
  ['Voz activa', '«Te mostramos el lote el sábado.»', '«El lote será mostrado.»'],
  ['Una idea y una invitación por mensaje', '«Este sábado hay visitas al lote. Escríbenos para venir.»', '«Conoce todos nuestros beneficios y amenidades.»'],
  ['Escribir para el celular', 'Frases cortas. Lo importante en la primera línea.', 'Párrafos largos y la información clave al final.'],
];
const Label = ({ children }) => <p className="[word-break:break-word] font-['Google_Sans_Flex:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#130000] text-[18px] tracking-[4.14px] uppercase whitespace-nowrap" style={fv}>{children}</p>;
const Col = ({ children }) => <p className="[word-break:break-word] font-['Google_Sans_Flex:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#13000073] text-[14px] tracking-[1.68px] uppercase whitespace-nowrap" style={fv}>{children}</p>;
const strike = "[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid line-through";

function Arquetipo({ left, color, name, tag, quote, note }) {
  return (
    <div className="absolute bg-[#f6efdd] content-stretch flex flex-col gap-[18px] h-[373px] items-start overflow-clip p-[40px] rounded-[24px] top-[1477px] w-[726px]" style={{ left }}>
      <div className="[word-break:break-word] content-stretch flex gap-[14px] items-center leading-[normal] overflow-clip relative shrink-0 text-[18px] whitespace-nowrap" style={{ color }}>
        <p className="font-['Google_Sans_Flex:Medium'] font-medium not-italic relative shrink-0 tracking-[4.14px] uppercase" style={fv}>{name}</p>
        <p className="font-['Google_Sans_Flex:Light_Italic'] font-light italic relative shrink-0" style={fv}>{tag}</p>
      </div>
      <p className="[word-break:break-word] font-['Google_Sans_Flex:Thin'] font-thin leading-[48px] relative shrink-0 text-[38px] w-[646px]" style={{ ...fv, color }}>{quote}</p>
      <div className="h-px opacity-40 relative shrink-0 w-[646px]" style={{ background: color }} />
      <p className="[word-break:break-word] font-['Google_Sans_Flex:Light'] font-light leading-[normal] not-italic relative shrink-0 text-[18px] w-[646px]" style={{ ...fv, color }}>{note}</p>
    </div>
  );
}

export default function VozEnLaPractica() {
  return (
    <div className="bg-[#f6efdd] relative size-full overflow-clip" data-node-id="4074:586" data-name="Voz · En la práctica">
      <Chrome title="Nuestra voz" metaLeft={81} titleLeft={365} />
      <p className="[word-break:break-word] absolute font-['Google_Sans_Flex:Light_Italic'] font-light italic leading-[normal] left-[365px] text-[#13000073] text-[24px] top-[116px] whitespace-nowrap" style={fv}>En la práctica</p>
      <div className="absolute bg-[#13000073] h-[2px] left-[81px] top-[237px] w-[247px]" data-name="Regla lateral" />
      <div className="[word-break:break-word] absolute font-['Google_Sans_Flex:ExtraLight'] font-extralight leading-[0] left-[83px] not-italic text-[#130000] text-[20px] top-[257px] w-[247px] whitespace-pre-wrap" style={fv}>
        <p className="leading-[normal] mb-0">Así suena Mainambí cuando escribe un caption, responde un mensaje o presenta un lote.</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal]">Aplica a redes, web, WhatsApp, fichas de venta y pauta.</p>
      </div>
      <div className="[word-break:break-word] absolute bg-white content-stretch flex flex-col gap-[16px] h-[432px] items-start left-[365px] overflow-clip p-[32px] rounded-[24px] text-[#130000] top-[250px] w-[620px]" data-name="Quién habla">
        <Label>Quién habla</Label>
        <p className="font-['Google_Sans_Flex:Thin'] font-thin leading-[42px] relative shrink-0 text-[34px] w-[556px]" style={fv}>Un vecino que conoce los árboles por su nombre y nunca tiene afán.</p>
        <p className="font-['Google_Sans_Flex:Light'] font-light leading-[normal] not-italic relative shrink-0 text-[19px] w-[556px]" style={fv}>Habla con calma, no vende ni compara. Cuenta lo que se siente estar ahí y deja que cada quien decida.</p>
      </div>
      <div className="absolute bg-white content-stretch flex flex-col gap-[22px] h-[432px] items-start left-[1009px] overflow-clip p-[32px] rounded-[24px] top-[250px] w-[832px]" data-name="Tono">
        <Label>Tono</Label>
        {tono.map(([a, b], i) => (
          <div key={a} className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-full">
            <div className="[word-break:break-word] content-stretch flex font-['Google_Sans_Flex:Light'] font-light items-start justify-between leading-[normal] not-italic overflow-clip relative shrink-0 text-[#13000073] text-[17px] w-full whitespace-nowrap">
              <p className="relative shrink-0" style={fv}>{a}</p>
              <p className="relative shrink-0" style={fv}>{b}</p>
            </div>
            <div className="h-[16px] relative shrink-0 w-[768px]" data-name="Escala">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={escalas[i]} />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bg-white content-stretch flex flex-col gap-[16px] h-[253px] items-start left-[365px] overflow-clip p-[32px] rounded-[24px] top-[706px] w-[726px]" data-name="Palabras que usamos">
        <Label>Palabras que usamos</Label>
        <div className="content-start flex flex-wrap gap-[10px] items-start overflow-clip relative shrink-0 w-full">
          {usamos.map(w => (
            <div key={w} className="bg-[#f6efdd] content-stretch flex items-start overflow-clip px-[16px] py-[8px] relative rounded-[20px] shrink-0">
              <p className="[word-break:break-word] font-['Google_Sans_Flex:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#130000] text-[17px] whitespace-nowrap" style={fv}>{w}</p>
            </div>
          ))}
        </div>
        <p className="[word-break:break-word] font-['Google_Sans_Flex:Light'] font-light leading-[normal] not-italic relative shrink-0 text-[#130000] text-[18px] w-[662px]" style={fv}>Lo concreto siempre gana.</p>
      </div>
      <div className="absolute bg-white content-stretch flex flex-col gap-[16px] h-[253px] items-start left-[1115px] overflow-clip p-[32px] rounded-[24px] top-[706px] w-[726px]" data-name="Palabras que evitamos">
        <Label>Palabras que evitamos</Label>
        <div className="content-start flex flex-wrap gap-[10px] items-start overflow-clip relative shrink-0 w-full">
          {evitamos.map(w => (
            <div key={w} className="border border-[#13000073] border-solid content-stretch flex items-start overflow-clip px-[16px] py-[8px] relative rounded-[20px] shrink-0">
              <p className={`${strike} [word-break:break-word] font-['Google_Sans_Flex:Light'] font-light leading-[normal] not-italic relative shrink-0 text-[#13000073] text-[17px] whitespace-nowrap`} style={fv}>{w}</p>
            </div>
          ))}
        </div>
        <p className="[word-break:break-word] font-['Google_Sans_Flex:Light'] font-light leading-[normal] not-italic relative shrink-0 text-[#130000] text-[18px] w-[662px]" style={fv}>Las mayúsculas sostenidas sí las usamos, pero solo en Raleway Bold para destacados y microtexto. Lo que no usamos son cadenas de emojis ni varios signos de exclamación seguidos.</p>
      </div>
      <div className="absolute bg-white content-stretch flex flex-col items-start left-[365px] overflow-clip p-[32px] rounded-[24px] top-[983px] w-[1476px]" data-name="Así escribimos">
        <Label>Así escribimos</Label>
        <div className="h-[20px] relative shrink-0 w-[10px]" />
        <div className="content-stretch flex items-start overflow-clip pb-[12px] relative shrink-0 w-full">
          <div className="flex relative shrink-0 w-[380px]"><Col>Regla</Col></div>
          <div className="flex relative shrink-0 w-[500px]"><Col>Así sí</Col></div>
          <div className="flex relative shrink-0 w-[500px]"><Col>Así no</Col></div>
        </div>
        {reglas.map(([r, si, no]) => (
          <div key={r} className="contents">
            <div className="bg-[#13000073] h-px opacity-50 relative shrink-0 w-[1412px]" />
            <div className="content-stretch flex items-start overflow-clip py-[16px] relative shrink-0 w-full">
              <div className="flex pr-[24px] relative shrink-0 w-[380px]">
                <p className="[word-break:break-word] font-['Google_Sans_Flex:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#130000] text-[19px] w-[356px]" style={fv}>{r}</p>
              </div>
              <div className="flex pr-[24px] relative shrink-0 w-[500px]">
                <p className="[word-break:break-word] font-['Google_Sans_Flex:Light'] font-light leading-[normal] not-italic relative shrink-0 text-[#130000] text-[19px] w-[476px]" style={fv}>{si}</p>
              </div>
              <div className="flex pr-[24px] relative shrink-0 w-[500px]">
                <p className={`${strike} [word-break:break-word] font-['Google_Sans_Flex:Light'] font-light leading-[normal] not-italic relative shrink-0 text-[#13000073] text-[19px] w-[476px]`} style={fv}>{no}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Arquetipo left={365} color="#e43817" name="El Inocente" tag="escoge lo bello sin pedir disculpas"
        quote="«Llegaron a las cuatro y a las seis ya habían escogido el lote. Dijeron que les gustó cómo se veía la tarde desde ahí.»"
        note="Para atardeceres, historias de propietarios y la decisión de quedarse." />
      <Arquetipo left={1115} color="#34482d" name="El Explorador" tag="siempre encuentra algo nuevo en el lugar"
        quote="«Esta semana floreció el guayacán del camino de abajo. Si vienen el sábado, todavía lo alcanzan.»"
        note="Para senderos, especies, recorridos y contenido que enseña algo del lugar." />
    </div>
  );
}

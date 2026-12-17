import { fv, Chrome } from './_shared.jsx';
const VRule = ({ left }) => <div className="absolute bg-[#13000073] h-[269px] top-[333px] w-[2px]" style={{ left }} data-name="Regla lateral" />;
const Name = ({ left, children }) => <p className="[word-break:break-word] absolute font-['Google_Sans_Flex:Medium'] font-medium h-[52px] leading-[42px] not-italic text-[#130000] text-[36px] top-[344px] tracking-[8.28px] uppercase w-[436px]" style={{ ...fv, left }}>{children}</p>;
const Body = ({ left, children }) => <p className="[word-break:break-word] absolute font-['Google_Sans_Flex:Light'] font-light leading-[normal] not-italic text-[#130000] text-[20px] top-[415px] w-[436px]" style={{ ...fv, left }}>{children}</p>;

export default function Component06Pilares() {
  return (
    <div className="bg-[#f6efdd] relative size-full" data-node-id="8:445" data-name="06-Pilares">
      <Chrome title="Pilares de marca" metaLeft={81} titleLeft={365} />
      <VRule left={845} /><VRule left={1365} />
      <Name left={365}>BELLEZA</Name><Name left={885}>ASOMBRO</Name><Name left={1405}>PERTENENCIA</Name>
      <Body left={365}>Nos enseñaron a justificar todo con números, y escoger algo porque es bonito empezó a sonar a capricho. Mainambí cree que la belleza, física y espiritual, es una forma seria de saber qué vale la pena. Si algo no es bello, no entra al proyecto.</Body>
      <Body left={885}>Con los años dejamos de preguntar cómo se llama un pájaro o adónde lleva un camino. Mainambí quiere devolver la mirada de quien llega a un lugar y todo le parece nuevo, aunque sea su décima visita.</Body>
      <Body left={1405}>Llenamos la casa de cosas que no nos dicen nada y la agenda de planes que olvidamos al mes. Mainambí se piensa para que la gente sienta que pertenece a un lugar, que sus hijos crecen ahí y que sus amigos siempre vuelven.</Body>
    </div>
  );
}

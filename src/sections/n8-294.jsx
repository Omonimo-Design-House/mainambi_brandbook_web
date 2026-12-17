import { fv, Chrome } from './_shared.jsx';
const Q = ({ top, children }) => <p className="[word-break:break-word] absolute font-['Google_Sans_Flex:SemiBold'] font-semibold leading-[27px] left-[81px] not-italic text-[#130000] text-[20px] uppercase whitespace-nowrap" style={{ ...fv, top }}>{children}</p>;
const A = ({ top, children }) => <p className="[word-break:break-word] absolute font-['Google_Sans_Flex:Thin'] font-thin leading-[64px] left-[360px] text-[#130000] text-[64px] w-[1330px]" style={{ ...fv, top }}>{children}</p>;
const R = ({ top }) => <div className="absolute bg-[#13000073] h-[2px] left-[81px] w-[1759px]" style={{ top }} data-name="Regla lateral" />;

export default function Component04Adn() {
  return (
    <div className="bg-[#f6efdd] relative size-full" data-node-id="8:294" data-name="04 · ADN">
      <Chrome title="ADN" metaLeft={81} titleLeft={365} />
      <A top={319.25}>Una comunidad campestre en Apulo, Cundinamarca, para quienes quieren quedarse a vivir muchos años en un lugar que les gusta.</A>
      <A top={642.25}>Lotes campestres en tierra caliente.</A>
      <A top={950}>Alrededor de la comunidad, mostrando el lugar por lo que se siente al llegar antes que por lo que mide.</A>
      <A top={1248.25}>Para enriquecer la vida de las personas.</A>
      <Q top={319.25}>¿Quiénes somos?</Q>
      <Q top={642.25}>¿Qué hacemos?</Q>
      <Q top={950.25}>¿Cómo lo hacemos?</Q>
      <Q top={1248.25}>¿Por qué?</Q>
      <R top={294} /><R top={618} /><R top={926} /><R top={1223} />
    </div>
  );
}

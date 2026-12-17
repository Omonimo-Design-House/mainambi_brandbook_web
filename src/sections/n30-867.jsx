import { fv, TopRules, Meta, Download } from './_shared.jsx';
export default function DescargarManual() {
  return (
    <div className="bg-[#f6efdd] relative size-full" data-node-id="30:867" data-name="Descargar manual">
      <TopRules /><Meta left={81} />
      <p className="[word-break:break-word] absolute font-['Google_Sans_Flex:Thin'] font-thin leading-[157px] left-[92px] text-[#130000] text-[158px] top-[181px] tracking-[-3.16px] w-[1324px]" style={fv}>Para descargar la versión PDF de este manual, haz clic en el botón</p>
      <Download node="41:477" linkNode="41:478" left={661} top={714} href="https://drive.google.com/file/d/1dpHJCKqODb9UEB2uyeDzaVpHVVt07X70/view?usp=sharing" />
    </div>
  );
}

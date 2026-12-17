import { fv, Chrome, Download } from './_shared.jsx';

function Item({ node, children }) {
  return (
    <button className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id={node} data-name="Item">
      <div className="bg-[#130000] h-[1.5px] relative shrink-0 w-full" data-name="Regla" />
      <div className="content-stretch flex items-start justify-between overflow-clip pb-[22px] pt-[18px] relative shrink-0 w-full">
        <p className="[word-break:break-word] font-['Google_Sans_Flex:Thin'] font-thin leading-[normal] relative shrink-0 text-[#130000] text-[64px] text-left whitespace-nowrap" style={fv}>{children}</p>
      </div>
    </button>
  );
}

export default function Component03Indice() {
  return (
    <div className="bg-[#f6efdd] relative size-full" data-node-id="2:12" data-name="03 · Índice">
      <Chrome title="Index" titleLeft={361} />
      <div className="absolute content-stretch flex gap-[36px] items-start left-[365px] overflow-clip top-[418px] w-[1475px]" data-name="Columnas">
        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[718px]">
          <Item node="2:25">Core Values</Item>
          <Item node="2:30">Logotipo</Item>
          <Item node="4020:299">Isotipo</Item>
          <Item node="2013:875">Color</Item>
          <Item node="2:50">Tipografía</Item>
          <Item node="2:58">Lenguaje Visual</Item>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative">
          <Item node="4045:598">Fotografía</Item>
          <Item node="2:61">Key Visuals</Item>
        </div>
      </div>
      <Download node="41:453" linkNode="41:454" left={365} top={1218} href="https://drive.google.com/file/d/1dpHJCKqODb9UEB2uyeDzaVpHVVt07X70/view?usp=sharing" />
    </div>
  );
}

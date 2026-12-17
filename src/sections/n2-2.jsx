import { fv } from './_shared.jsx';
const assetPathPrefix = "https://www.figma.com/api/mcp/asset/9a556bc3-1a83-4ba5-abae-f12b364561f8";
const imgMainambiWordmark = `${assetPathPrefix}/9442731586131af6.svg`;

export default function Component01Portada() {
  return (
    <div className="bg-[#e43817] relative size-full" data-node-id="2:2" data-name="01 · Portada">
      <div className="absolute bg-[#f6efdd] h-[1.5px] left-[365px] top-[57px] w-[1475px]" />
      <div className="[word-break:break-word] absolute content-stretch flex flex-col font-[family-name:var(--texto\/familia,'Google_Sans_Flex:Medium')] font-medium gap-px items-start leading-[normal] left-[81px] not-italic overflow-clip text-[#f6efdd] text-[15px] top-[72px] whitespace-nowrap">
        <p className="relative shrink-0" style={fv}>{`By Omónimo Design House `}</p>
        <p className="relative shrink-0" style={fv}>{`(2026)© `}</p>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-px items-start left-[365px] not-italic overflow-clip text-[#f6efdd] top-[72px] whitespace-nowrap">
        <p className="font-[family-name:var(--texto\/familia,'Google_Sans_Flex:Medium')] font-medium leading-[0] relative shrink-0 text-[0px]" style={fv}>
          <span className="leading-[normal] text-[32px]">Mainambí</span>
          <span className="font-['Google_Sans_Flex:Medium'] leading-[normal] text-[32px]" style={fv}>®</span>
        </p>
        <p className="font-[family-name:var(--texto\/familia,'Google_Sans_Flex:Light')] font-light leading-[normal] relative shrink-0 text-[32px]" style={fv}>{`Brand guidelines `}</p>
      </div>
      <div className="absolute bg-[#f6efdd] h-[2px] left-[80px] top-[57px] w-[248px]" />
      <div className="absolute h-[342px] left-[-81px] top-[537px] w-[2062px]" data-name="Mainambí / Wordmark">
        <img alt="Mainambí" className="absolute block inset-0 max-w-none size-full" src={imgMainambiWordmark} />
      </div>
    </div>
  );
}

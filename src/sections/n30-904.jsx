const assetPathPrefix = "https://www.figma.com/api/mcp/asset/147ea313-3984-4c66-8d10-9931a532cdbd";
const imgGroup = `${assetPathPrefix}/f4c29f8f56f81c4b.svg`;
const imgIsotipo = `${assetPathPrefix}/6bd2987a9ce96582.svg`;
export default function Cierre() {
  return (
    <div className="bg-[#e43817] relative size-full" data-node-id="30:904" data-name="07 · Divisor de sección">
      <div className="-translate-x-1/2 absolute h-[170px] left-1/2 top-[362px] w-[414px]" data-name="Mainambí / Emblema arco">
        <div className="absolute inset-[0_0_27.42%_0]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} /></div>
        <div className="absolute inset-[26.25%_26.42%_0.01%_24.26%]"><img alt="Mainambí" className="absolute block inset-0 max-w-none size-full" src={imgIsotipo} /></div>
      </div>
    </div>
  );
}

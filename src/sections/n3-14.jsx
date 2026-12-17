import { Page } from './_shared.jsx';
const assetPathPrefix = "https://www.figma.com/api/mcp/asset/d34677ff-5306-4193-ad46-f7c6dc130000";
const imgLogo = `${assetPathPrefix}/be724cdf10c682a2.svg`;
export default function Component10LogoStandard() {
  return (
    <Page node="3:14" name="10 · Logo · Standard" title="Logotipo" subtitle="Estándar">
      <div className="absolute h-[166px] left-[793px] top-[331px] w-[469px]" data-name="Mainambí / Logo principal">
        <img alt="Logotipo Mainambí" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
      </div>
    </Page>
  );
}

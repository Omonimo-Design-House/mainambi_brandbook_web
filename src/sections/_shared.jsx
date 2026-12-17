// Pieces repeated on almost every brandbook page in Figma (same classes as the exported layers).
export const fv = { fontVariationSettings: '"GRAD" 0, "ROND" 0, "wdth" 100' };
export const NOCHE = '#130000';
export const NOCHE45 = 'rgba(19,0,0,0.45)';
export const NUBE = '#f6efdd';

// The two top rules at y=57.
export function TopRules({ color = NOCHE }) {
  return (
    <>
      <div className="absolute h-[2px] left-[364px] top-[57px] w-[1476px]" style={{ background: color }} data-name="Regla lateral" />
      <div className="absolute h-[2px] left-[80px] top-[57px] w-[248px]" style={{ background: color }} data-name="Regla lateral" />
    </>
  );
}

// "Mainambí® / Brand Guidelines" meta block, top left.
export function Meta({ left = 79, color = NOCHE, dim = NOCHE45 }) {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Google_Sans_Flex:Medium'] font-medium gap-px items-start leading-[normal] not-italic text-[15px] top-[72px] whitespace-nowrap" style={{ left }} data-name="Meta">
      <p className="relative shrink-0" style={{ ...fv, color }}>Mainambí®</p>
      <p className="relative shrink-0" style={{ ...fv, color: dim }}>Brand Guidelines</p>
    </div>
  );
}

// Section title next to the meta block (32px Medium).
export function Title({ left = 362, color = NOCHE, children }) {
  return (
    <p className="[word-break:break-word] absolute font-['Google_Sans_Flex:Medium'] font-medium leading-[normal] not-italic text-[32px] top-[72px] whitespace-nowrap" style={{ ...fv, left, color }}>{children}</p>
  );
}

// Header of a content page: rules + meta + title.
export function Chrome({ title, color = NOCHE, dim = NOCHE45, metaLeft = 79, titleLeft = 362 }) {
  return (
    <>
      <TopRules color={color} />
      <Meta left={metaLeft} color={color} dim={dim} />
      {title && <Title left={titleLeft} color={color}>{title}</Title>}
    </>
  );
}

// Chapter divider: coloured page, meta in Nube, huge thin title.
export function Divider({ node, name, bg, title, color = NUBE, size = 315, lh = 275, track = -12.6, h = 286, w = 1493, top = 151, left = 364, children }) {
  return (
    <div className="relative size-full" style={{ background: bg }} data-node-id={node} data-name={name}>
      <TopRules color={color} />
      <Meta left={81} color={color} dim={color} />
      <p className="[word-break:break-word] absolute font-['Google_Sans_Flex:Thin'] font-thin" style={{ ...fv, left, color, fontSize: size, lineHeight: `${lh}px`, letterSpacing: track, height: h, width: w, top }}>{title}</p>
      {children}
    </div>
  );
}

// Glass "DESCARGAR" pill with a real link.
export function Download({ node, linkNode, href, left, top, color = NOCHE, label = 'descargar EN PDF' }) {
  return (
    <div className="absolute content-stretch drop-shadow-[0px_4px_2px_#00000040] flex items-center justify-center p-[25px] rounded-[37px]" style={{ left, top }} data-node-id={node}>
      <a className="[word-break:break-word] block font-['Google_Sans_Flex:Medium'] font-medium leading-[0] not-italic relative shrink-0 text-[16px] tracking-[4.16px] uppercase whitespace-nowrap" href={href} target="_blank" rel="noopener" data-node-id={linkNode} style={{ ...fv, color }}>
        <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[normal] underline">{label}</p>
      </a>
    </div>
  );
}

// Content page with a light background: chrome + italic subtitle + optional side note.
export function Page({ node, name, title, subtitle, note, bg = '#f6efdd', children }) {
  return (
    <div className="relative size-full overflow-clip" style={{ background: bg }} data-node-id={node} data-name={name}>
      <Chrome title={title} metaLeft={81} titleLeft={365} />
      {subtitle && <p className="[word-break:break-word] absolute font-['Google_Sans_Flex:Light_Italic'] font-light italic leading-[normal] left-[365px] text-[#13000073] text-[24px] top-[116px] whitespace-nowrap" style={fv}>{subtitle}</p>}
      {note && <>
        <div className="absolute bg-[#13000073] h-[2px] left-[79px] top-[237px] w-[249px]" data-name="Regla lateral" />
        <div className="[word-break:break-word] absolute font-['Google_Sans_Flex:ExtraLight'] font-extralight leading-[normal] left-[81px] not-italic text-[#130000] text-[20px] top-[257px] w-[247px]" style={fv}>{note}</div>
      </>}
      {children}
    </div>
  );
}

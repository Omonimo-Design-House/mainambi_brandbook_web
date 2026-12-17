import { Page } from './_shared.jsx';
// In Figma this slot (6020:4485, 1738×918, centred at +91/+81) holds a still of the animated wordmark.
// On the web it plays the real animation (vector, from the "Animar el wordmark" thread: src/media/).
export default function WordmarkVivoEnMovimiento() {
  return (
    <Page node="6008:1697" name="11e · Wordmark vivo · En movimiento" title="Logotipo" subtitle="Wordmark vivo · En movimiento">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[918px] left-[calc(50%+91px)] top-[calc(50%+81px)] w-[1738px]" data-name="mainambi_wordmark_vivo">
        <iframe className="absolute inset-0 size-full border-0 pointer-events-none" src="media/mainambi_wordmark_vivo.html" title="Mainambí wordmark vivo" loading="lazy" />
      </div>
    </Page>
  );
}

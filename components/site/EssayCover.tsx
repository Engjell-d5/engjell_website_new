import Rings from '@/components/site/Rings';

/*
 * The cover of an essay: a pine field with the year it was written in Bebas
 * and the growth rings up to that year, cropped at the right edge. It
 * replaces the old imported header images, which came from stock and
 * clip art and did not belong to the brand.
 *
 * Rules kept: rings only on the right, never behind the text; the tangerine
 * 2015 ring only on pine (the signature variant).
 */

const FIRST_YEAR = 2013;

export default function EssayCover({ year, theme, lang = 'en' }: { year: number; theme?: string; lang?: 'en' | 'sq' }) {
  const y = Math.max(year, FIRST_YEAR);
  const caption = lang === 'sq' ? 'Një unazë për çdo vit që nga 2013.' : 'One ring for every year since 2013.';
  return (
    <figure className="wrap es-figure" aria-hidden="true">
      <div className="es-cover">
        <div className="es-cover-text">
          {theme && <p className="es-cover-theme">{theme}</p>}
          <p className="es-cover-year num">{y}</p>
          <p className="es-cover-caption">{caption}</p>
        </div>
        <div className="es-cover-rings">
          <Rings variant="signature" year={y} />
        </div>
      </div>
    </figure>
  );
}

import type { CSSProperties } from "react";
import { holidayLabels, holidayPhotos, stockPhotos } from "@/content/images";
import { Img } from "./Img";

/*
  Candle pictures. If a real photo is set in src/content/images.ts it is shown;
  otherwise a simple drawn candle is used as a placeholder.
*/

const wax = (hex: string) => ({ "--wax": hex }) as CSSProperties;

/** Open candle in a glass (stock + custom candles). */
export function Vessel({ hex }: { hex: string }) {
  return (
    <div className="vessel" style={wax(hex)}>
      <span className="vessel__flame" />
      <span className="vessel__wick" />
      <span className="vessel__glass">
        <span className="vessel__wax" />
      </span>
    </div>
  );
}

/** Closed 8 oz jar with its label (holiday candles). */
export function Jar({ hex, slug }: { hex: string; slug: string }) {
  const label = holidayLabels[slug];
  return (
    <div className="jar" style={wax(hex)}>
      <span className="jar__lid" />
      <span className="jar__glass">
        <span className="jar__wax" />
      </span>
      {label && <Img pic={label} className="jar__label" />}
    </div>
  );
}

const frame = "relative grid aspect-square w-full place-items-center overflow-hidden bg-inset";
// The seasonal photos are portraits (4:5), so the frame matches and the whole jar shows.
const photoFrame = "relative grid aspect-[4/5] w-full place-items-center overflow-hidden bg-inset";

export function StockArt({ slug, hex }: { slug: string; hex: string }) {
  const photo = stockPhotos[slug];
  return (
    <div className={frame}>
      {photo ? <Img pic={photo} className="h-full w-full object-cover" /> : <Vessel hex={hex} />}
    </div>
  );
}

export function HolidayArt({ slug, hex }: { slug: string; hex: string }) {
  const photo = holidayPhotos[slug];
  return (
    <div className={photo ? photoFrame : frame}>
      {photo ? (
        <Img pic={photo} className="h-full w-full object-cover" />
      ) : (
        <>
          <Jar hex={hex} slug={slug} />
          <span className="absolute bottom-2 left-3 text-[10px] uppercase tracking-widest text-muted">
            Placeholder photo
          </span>
        </>
      )}
    </div>
  );
}

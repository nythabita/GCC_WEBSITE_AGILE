import { heroCaptions, heroPhotos } from "../../data/site-content";
import { cqw, pinStyle, type Box, type Pin } from "./collage";

// Polaroid collage under the Discover hero (same artwork as the former homepage hero).
// Design-pixel geometry from the Figma mobile frame (390 wide), measured from the top of the collage.
const BOX: Box = { w: 390, h: 256 };

const polaroids: { pin: Pin; ratio: number; padding: [top: number, side: number, bottom: number] }[] = [
  { pin: { cx: 130.06, cy: 84.85, w: 151.35, rotate: -11.29, skewX: 1.49 }, ratio: 151.35 / 96.82, padding: [4.1, 5.8, 14.2] },
  { pin: { cx: 268.43, cy: 109.79, w: 153.22, rotate: 13.94, skewX: -1.81 }, ratio: 153.22 / 101.86, padding: [5.2, 6, 17.2] },
  { pin: { cx: 193.76, cy: 174.93, w: 160.06 }, ratio: 160.06 / 106.08, padding: [4.2, 6.6, 20.3] },
];

const captionPins: Pin[] = [
  { cx: 113.6, cy: 29.4, w: 191.1, rotate: -11.64 },
  { cx: 287.8, cy: 52.64, w: 191.1, rotate: 13.66 },
  { cx: 191.5, cy: 237.1, w: 191.1, rotate: 0.26 },
];

export default function HeroCollage() {
  return (
    <div className="@container relative mx-auto w-full max-w-[390px] md:max-w-[480px] lg:max-w-[600px]" style={{ aspectRatio: `${BOX.w} / ${BOX.h}` }}>
      {polaroids.map(({ pin, ratio, padding: [top, side, bottom] }, index) => (
        <div key={heroPhotos[index].src} className="bg-white shadow-md" style={{ ...pinStyle(pin, BOX), aspectRatio: ratio }}>
          <div className="absolute" style={{ top: cqw(top, BOX.w), bottom: cqw(bottom, BOX.w), left: cqw(side, BOX.w), right: cqw(side, BOX.w) }}>
            <img src={heroPhotos[index].src} alt={heroPhotos[index].alt} className="block h-full w-full object-cover" />
          </div>
        </div>
      ))}
      {captionPins.map((pin, index) => (
        <p
          key={heroCaptions[index]}
          className="whitespace-nowrap text-glow text-center font-display font-bold leading-none"
          style={{ ...pinStyle(pin, BOX), fontSize: `max(14px, ${cqw(14, BOX.w)})` }}
        >
          {heroCaptions[index]}
        </p>
      ))}
    </div>
  );
}

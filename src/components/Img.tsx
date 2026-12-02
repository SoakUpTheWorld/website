/* eslint-disable @next/next/no-img-element */
import type { Picture } from "@/content/images";

/* Every picture on the site goes through here. Images are listed in src/content/images.ts. */
export function Img({ pic, className = "" }: { pic: Picture; className?: string }) {
  return <img src={pic.src} alt={pic.alt} className={className} loading="lazy" />;
}

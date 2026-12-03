import Link from "next/link";
import { site } from "@/content/site";
import { logo } from "@/content/images";
import { Img } from "./Img";

/* Uses your logo image if one is set in src/content/images.ts, else a simple compass mark. */
export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5">
      {logo ? (
        <Img pic={logo} className="h-11 w-auto" />
      ) : (
        <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary text-primary">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 6.5l2.3 4.1L12 17.5 9.7 10.6 12 6.5z" fill="currentColor" />
          </svg>
        </span>
      )}
      <span className="font-display text-base leading-none sm:text-lg">{site.name}</span>
    </Link>
  );
}

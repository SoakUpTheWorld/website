import Link from "next/link";

/* Shown next to the "Add to order" button after a candle is added, with a link to the cart. */
export function AddedNote() {
  return (
    <span role="status" className="text-sm text-tealight">
      Added ✓ ·{" "}
      <Link href="/order" className="underline hover:text-primary">
        View cart
      </Link>
    </span>
  );
}

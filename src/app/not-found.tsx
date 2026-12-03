import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="font-display text-4xl">Off the map</h1>
      <p className="mt-3 text-muted">That page doesn&apos;t exist (yet).</p>
      <Link href="/#collection" className="btn-primary mt-6">Back to the candles</Link>
    </div>
  );
}

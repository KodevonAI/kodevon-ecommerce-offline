import Link from "next/link";

export default function StoreNotFound() {
  return (
    <div className="env -mb-28 flex min-h-[70svh] flex-col items-center justify-center gap-6 px-4 py-24 text-center md:-mb-40">
      <p className="wordmark write-in text-[clamp(7rem,30vw,22rem)] leading-[0.8]" aria-hidden>404</p>
      <h1 className="font-wide max-w-xl text-3xl md:text-4xl">Esta página no existe o el producto <em>ya no está.</em></h1>
      <Link href="/tienda" className="inline-flex h-12 items-center press rounded-full px-7 text-xs font-semibold uppercase tracking-[0.14em]">
        Ver tienda
      </Link>
    </div>
  );
}

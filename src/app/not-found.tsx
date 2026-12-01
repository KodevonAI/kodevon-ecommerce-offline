import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página no encontrada" };

/** 404 para cualquier ruta que no existe (fuera del layout de la tienda): el sobre burdeos a pantalla completa. */
export default function NotFound() {
  return (
    <main className="store env flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-[1440px] items-center px-4 pt-6 md:px-8">
        <Link href="/" aria-label="Offline, inicio" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--env-ink)]">
          <span aria-hidden className="logo h-11 md:h-12" />
        </Link>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="wordmark write-in text-[clamp(7rem,30vw,22rem)] leading-[0.8]" aria-hidden>404</p>
        <h1 className="font-wide max-w-xl text-3xl md:text-4xl">Esta página no existe <em>o ya no está.</em></h1>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link href="/tienda" className="inline-flex h-12 items-center press rounded-full px-7 text-xs font-semibold uppercase tracking-[0.14em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--env-ink)]">
            Ver la tienda
          </Link>
          <Link href="/" className="inline-flex h-12 items-center rounded-full border border-current px-7 text-xs font-semibold uppercase tracking-[0.14em]">
            Ir al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}

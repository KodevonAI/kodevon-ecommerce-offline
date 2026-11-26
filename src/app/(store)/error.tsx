"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function StoreError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Solo el digest: el mensaje y el stack no se muestran ni se registran en el cliente.
    if (error.digest) console.error("store error digest:", error.digest);
  }, [error.digest]);

  return (
    <div className="env -mb-28 flex min-h-[70svh] flex-col items-center justify-center gap-6 px-4 py-24 text-center md:-mb-40">
      <h1 className="font-wide write-in text-5xl md:text-7xl">Algo <em>salió mal</em></h1>
      <p className="max-w-md text-[color:var(--env-mute)]">No pudimos cargar esta página. Intenta de nuevo; si sigue fallando, vuelve a la tienda.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex h-12 items-center press rounded-full px-7 text-xs font-semibold uppercase tracking-[0.14em]"
        >
          Reintentar
        </button>
        <Link href="/tienda" className="inline-flex h-12 items-center rounded-full border border-current px-7 text-xs font-semibold uppercase tracking-[0.14em]">
          Ver tienda
        </Link>
      </div>
    </div>
  );
}

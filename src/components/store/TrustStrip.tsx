import { TRUST_POINTS } from "@/lib/store-info";

export function TrustStrip() {
  return (
    <section aria-label="Cómo compras en Offline" className="mx-auto max-w-[1440px] px-4 pt-24 md:px-8 md:pt-36">
      <ul className="t-rule-y grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-4 md:py-12">
        {TRUST_POINTS.map((p) => (
          <li key={p.title}>
            <p className="font-wide text-xl italic md:text-2xl">{p.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-mute">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { HowToOrder } from "@/components/store/HomeSections";
import { Ribbon } from "@/components/store/Ribbon";
import { ProductGrid } from "@/components/store/ProductCard";
import { TrustStrip } from "@/components/store/TrustStrip";
import { cachedBestsellers, cachedFilters, cachedList } from "@/server/cached";

// Foto decorativa por categoría (slug). Si la categoría no está aquí, la fila queda sin imagen.
const CATEGORY_ART: Record<string, string> = {
  camisetas: "/images/cat-camisetas.webp",
  buzos: "/images/cat-buzos.webp",
  pantalones: "/images/cat-pantalones.webp",
};

function SectionHead({ id, title, href }: { id: string; title: string; href: string }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-4 md:mb-14">
      <h2 id={id} className="write-on-view font-wide text-4xl md:text-6xl">{title}</h2>
      <Link href={href} className="t-nav t-nav--strong shrink-0">Ver todo</Link>
    </div>
  );
}

export default async function HomePage() {
  const [filters, products, bestsellers] = await Promise.all([
    cachedFilters(),
    cachedList({ sort: "new" }),
    cachedBestsellers(),
  ]);
  const latest = products.slice(0, 8);

  return (
    <>
      {/* Hero: solo el logo, a sangre. La foto del hero (/images/hero.webp) queda oculta por ahora. */}
      <section aria-labelledby="hero-titulo" className="hero env relative isolate flex min-h-[calc(100svh-6.5rem)] flex-col overflow-hidden">
        <h1 id="hero-titulo" className="sr-only">Offline, marca de ropa para mujer</h1>

        <div className="hero-stage relative flex flex-1 items-center justify-center px-3 py-16 md:px-6">
          <span aria-hidden className="hero-side hero-side--l">Style<br />branding</span>
          <span aria-hidden className="logo hero-logo w-[min(84vw,1040px,calc((100svh-22rem)*2.376))]" />
          <span aria-hidden className="hero-side hero-side--r">Fashion<br />design</span>
        </div>

        <div className="hero-foot relative grid items-end gap-6 px-4 pb-8 md:grid-cols-3 md:px-8 md:pb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--env-mute)] max-md:text-center">
            Ropa para mujer<span className="mx-3 inline-block h-px w-8 bg-current align-middle" />Desde 2026
          </p>
          <div className="flex justify-center">
            <Link
              href="/tienda"
              className="press inline-flex h-14 items-center gap-3 rounded-full pl-2 pr-7 text-xs font-semibold uppercase tracking-[0.16em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--env-ink)]"
            >
              <span aria-hidden className="seal-mark seal-mark--inverse">O</span>
              Ver la tienda
            </Link>
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--env-mute)] max-md:text-center md:text-right">
            Pides aquí · Confirmas por WhatsApp
          </p>
        </div>
      </section>

      <Ribbon />

      {filters.categories.length > 0 && (
        <nav aria-label="Categorías" className="mx-auto max-w-[1440px] px-4 pt-28 md:px-8 md:pt-44">
          <ul className="t-rule-strong-t">
            {filters.categories.map((c) => {
              const art = Object.hasOwn(CATEGORY_ART, c.slug) ? CATEGORY_ART[c.slug] : undefined;
              return (
                <li key={c.slug} className="cat-in t-rule-b">
                  <Link
                    href={`/tienda?category=${encodeURIComponent(c.slug)}`}
                    className="t-cat group flex items-center justify-between gap-6 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:py-7"
                  >
                    <span className="font-wide text-4xl transition-[font-style] md:text-7xl group-hover:italic">{c.name}</span>
                    <span className="flex items-center gap-5 md:gap-8">
                      <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-mute transition-colors group-hover:text-ink sm:inline">Ver colección</span>
                      {art && (
                        <Image
                          src={art}
                          alt=""
                          width={240}
                          height={240}
                          className="size-16 rounded-[2px] object-cover transition-transform duration-500 ease-out group-hover:-rotate-3 md:size-24"
                        />
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {bestsellers.length >= 3 && (
        <section className="mx-auto max-w-[1440px] px-4 pt-24 md:px-8 md:pt-36" aria-labelledby="mas-vendidos">
          <SectionHead id="mas-vendidos" title="Lo más vendido" href="/tienda" />
          <ProductGrid products={bestsellers.slice(0, 4)} />
        </section>
      )}

      <section className="mx-auto max-w-[1440px] px-4 pt-24 md:px-8 md:pt-36" aria-labelledby="novedades">
        <SectionHead id="novedades" title="Novedades" href="/tienda?sort=new" />
        {latest.length > 0 ? (
          <ProductGrid products={latest} />
        ) : (
          <p className="py-16 text-mute">Pronto subimos la primera tanda.</p>
        )}
      </section>

      <TrustStrip />
      {/* Lookbook oculto por ahora: <Lookbook /> de HomeSections. */}
      <HowToOrder />
    </>
  );
}

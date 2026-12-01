import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/store/FavoriteButton";
import { Gallery } from "@/components/store/Gallery";
import { Price, discountPct } from "@/components/store/Price";
import { ProductGrid } from "@/components/store/ProductCard";
import { ProductInfo } from "@/components/store/ProductInfo";
import { VariantPicker } from "@/components/store/VariantPicker";
import { cachedFilters, cachedList, cachedProduct, storeSettings } from "@/server/cached";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ talla?: string | string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await cachedProduct((await params).slug);
  if (!p) return { title: "Producto no encontrado" };
  const description = (p.description || `${p.name} de OFFLINE`).slice(0, 160);
  const title = p.colorName ? `${p.name} · ${p.colorName}` : p.name;
  return {
    title,
    description,
    openGraph: { title, description, images: p.images[0] ? [p.images[0]] : undefined },
  };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const [p, settings] = await Promise.all([cachedProduct((await params).slug), storeSettings()]);
  if (!p) notFound();
  const tallaParam = (await searchParams).talla;
  const talla = Array.isArray(tallaParam) ? tallaParam[0] : tallaParam;
  const pct = discountPct(p.price, p.salePrice);
  const soldOut = p.variants.every((v) => v.stock <= 0);

  // "Completa el look": prendas de otras categorías (hasta 2 por categoría), solo con stock.
  const options = await cachedFilters();
  const mine = options.categories.find((c) => c.name === p.categoryName)?.slug;
  const others = options.categories.filter((c) => c.slug !== mine).slice(0, 2);
  const lists = await Promise.all(others.map((c) => cachedList({ category: c.slug, sort: "new" })));
  const look = lists.flatMap((l) => l.filter((x) => x.inStock).slice(0, 2)).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-6 md:px-8 md:pt-10">
      <nav aria-label="Ruta" className="mb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-mute">
        <Link href="/tienda" className="underline-offset-4 hover:text-ink hover:underline">Tienda</Link>
        {p.categoryName && <span> / {p.categoryName}</span>}
      </nav>
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-12 lg:gap-20">
        <Gallery images={p.images} name={p.name} />
        <div className="md:sticky md:top-24 md:self-start">
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-wide write-in text-5xl leading-[0.95] md:text-7xl">{p.name}</h1>
            <FavoriteButton slug={p.slug} name={p.name} className="mt-1 shrink-0 border border-[color:var(--store-line)]" />
          </div>
          {p.colorName && <p className="mt-2 text-base text-mute">{p.colorName}</p>}
          <div className="mt-4 flex items-center gap-3 text-xl font-semibold">
            <Price price={p.price} salePrice={p.salePrice} />
            {pct > 0 && !soldOut && <span className="t-sale t-sale--inline">−{pct}%</span>}
          </div>
          <div className="mt-8">
            <VariantPicker key={p.slug} productName={p.name} whatsappNumber={settings.whatsappNumber} variants={p.variants} colorName={p.colorName} siblings={p.siblings ?? []} currentSlug={p.slug} initialSize={talla} />
          </div>
          {p.description && (
            <div className="mt-8 t-rule-t pt-6">
              <h2 className="mb-2 text-sm font-medium">Descripción</h2>
              <p className="max-w-prose whitespace-pre-line leading-relaxed text-ink/80">{p.description}</p>
            </div>
          )}
          <ProductInfo />
        </div>
      </div>

      {look.length > 0 && (
        <section aria-labelledby="completa-el-look" className="env look-band -mb-28 mt-24 mx-[calc(50%-50vw)] md:-mb-40 md:mt-36">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
            <h2 id="completa-el-look" className="write-on-view font-wide mb-10 text-5xl md:mb-14 md:text-7xl">Completa <em>el look</em></h2>
            <ProductGrid products={look} />
          </div>
        </section>
      )}
    </div>
  );
}

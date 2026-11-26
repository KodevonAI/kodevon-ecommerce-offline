import type { Metadata } from "next";
import Link from "next/link";
import { Filters } from "@/components/store/Filters";
import { PageBand } from "@/components/store/PageBand";
import { ProductGrid } from "@/components/store/ProductCard";
import { parseFilters } from "@/lib/filters";
import { cachedFilters, cachedList } from "@/server/cached";

export const metadata: Metadata = { title: "Tienda", description: "Todo el catálogo de Offline, ropa para mujer." };

type Params = Parameters<typeof parseFilters>[0];

export default async function TiendaPage({ searchParams }: { searchParams: Promise<Params> }) {
  const sp = await searchParams;
  const options = await cachedFilters();
  const f = parseFilters(sp, options);
  const products = await cachedList({ ...f, sort: f.sort ?? "new" });
  const category = options.categories.find((c) => c.slug === f.category);

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-8">
      <PageBand
        title={category?.name ?? (f.sale ? "Ofertas" : "Tienda")}
        note={f.sale ? "Precios rebajados, mientras haya unidades" : "Tandas cortas · Pides por WhatsApp"}
        meta={<p>{products.length} {products.length === 1 ? "producto" : "productos"}</p>}
      />

      <Filters options={options} active={f} />

      <div className="pt-8">
        {products.length > 0 ? (
          <ProductGrid products={products} priorityCount={4} />
        ) : (
          <div className="flex flex-col items-start gap-4 py-20">
            <p className="font-wide text-3xl md:text-4xl">No hay productos con esos filtros</p>
            <p className="text-ink/70">Prueba con otra talla o color, o quita algún filtro.</p>
            <Link href="/tienda" className="inline-flex h-12 items-center press rounded-full px-7 text-xs font-semibold uppercase tracking-[0.14em]">
              Limpiar filtros
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

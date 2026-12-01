import Link from "next/link";
import { buildCustomerChatUrl } from "@/lib/whatsapp";

const link = "transition-colors hover:text-[color:var(--footer-hover)] underline-offset-4 hover:underline";
const head = "mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[color:var(--footer-fg)]";

export function Footer({ storeName, whatsappNumber }: { storeName: string; whatsappNumber: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className="t-footer">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <span aria-hidden className="footer-sign logo w-[min(100%,18rem)] text-[color:var(--footer-fg)]" />
            <p className="mt-8 max-w-sm text-base leading-relaxed text-[color:var(--footer-mute)]">
              Pides por la web, confirmamos por WhatsApp y acordamos el envío contigo. Sin cuentas ni contraseñas.
            </p>
            {whatsappNumber && (
              <a
                href={buildCustomerChatUrl(whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-12 items-center gap-3 rounded-full bg-[color:var(--footer-fg)] pl-1.5 pr-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--footer-bg)] transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--footer-fg)]"
              >
                <span aria-hidden className="grid size-9 place-items-center rounded-full bg-[color:var(--footer-bg)] font-[family-name:var(--font-display)] text-lg italic normal-case tracking-normal text-[color:var(--footer-fg)]">O</span>
                Escríbenos por WhatsApp
              </a>
            )}
          </div>
          <nav aria-label="Tienda" className="flex flex-col gap-2 text-sm text-[color:var(--footer-mute)] md:col-span-2">
            <p className={head}>Tienda</p>
            <Link href="/tienda" className={link}>Todo</Link>
            <Link href="/tienda?sort=new" className={link}>Novedades</Link>
            <Link href="/tienda?sale=1" className={link}>Ofertas</Link>
          </nav>
          <nav aria-label="Pedido" className="flex flex-col gap-2 text-sm text-[color:var(--footer-mute)] md:col-span-2">
            <p className={head}>Tu pedido</p>
            <Link href="/carrito" className={link}>Carrito</Link>
            <Link href="/favoritos" className={link}>Favoritos</Link>
            <Link href="/#como-pedir" className={link}>Cómo pedir</Link>
          </nav>
          <nav aria-label="Legal" className="flex flex-col gap-2 text-sm text-[color:var(--footer-mute)] md:col-span-2">
            <p className={head}>Legal</p>
            <Link href="/privacidad" className={link}>Privacidad</Link>
            <Link href="/terminos" className={link}>Términos de compra</Link>
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-[color:var(--footer-line)] py-6 pb-24 sm:pb-6 sm:pr-20 text-[11px] uppercase tracking-[0.16em] text-[color:var(--footer-mute)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {storeName}. Precios en pesos colombianos.</p>
          <p>Ropa para mujer · Desde 2026</p>
        </div>
      </div>
    </footer>
  );
}

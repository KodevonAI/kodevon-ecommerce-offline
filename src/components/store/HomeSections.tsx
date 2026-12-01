import Image from "next/image";
import Link from "next/link";

export function Lookbook() {
  return (
    <section aria-labelledby="lookbook" className="mx-auto max-w-[1440px] px-4 pt-20 md:px-8 md:pt-32">
      <div className="grid gap-4 md:grid-cols-12 md:gap-5">
        <div className="reveal md:col-span-7">
          <div className="t-frame relative aspect-[5/6]">
            <Image
              src="/images/look-ruta-lenta.webp"
              alt="Mujer caminando por un sendero con pantalón cargo verde oliva y camiseta oversize color crema"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 md:col-span-5 md:pt-16">
          <div className="reveal max-w-sm">
            <h2 id="lookbook" className="font-wide text-4xl leading-[1.02] md:text-6xl">
              Hecha para caminar <em>sin mirar el teléfono.</em>
            </h2>
            <p className="mt-6 leading-relaxed text-mute">
              Algodón peinado de 220 g, cortes rectos y colores que no cansan. Producimos pocas unidades por modelo y, cuando se acaban, se acaban.
            </p>
            <Link href="/tienda?sort=new" className="press-quiet mt-8 inline-flex h-12 items-center rounded-full px-6 text-xs font-semibold uppercase tracking-[0.16em]">
              Ver la última tanda
            </Link>
          </div>
          <div className="t-frame reveal relative aspect-[4/5] w-3/5 self-end md:w-2/3">
            <Image
              src="/images/look-hueso.webp"
              alt="Mujer sentada contra un muro terracota con buzo y pantalón ancho color crema"
              fill
              sizes="(min-width: 768px) 28vw, 60vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { title: "Elige tu prenda y tu talla", body: "Arma el carrito con lo que quieras. No necesitas crear una cuenta." },
  { title: "Déjanos tu nombre y celular", body: "Es lo único que pedimos. Al enviar, se abre WhatsApp con tu pedido ya escrito." },
  { title: "Confirmamos contigo por WhatsApp", body: "Revisamos que haya unidades, y acordamos el envío y la forma de pago por ahí." },
];

export function HowToOrder() {
  return (
    <section id="como-pedir" aria-labelledby="como-pedir-titulo" className="env how -mb-28 mt-24 scroll-mt-20 md:-mb-40 md:mt-36">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-20 md:grid-cols-12 md:gap-5 md:px-8 md:py-32">
        <div className="md:col-span-4">
          <h2 id="como-pedir-titulo" className="write-on-view font-wide text-6xl md:sticky md:top-28 md:text-8xl">Cómo <em>pedir</em></h2>
        </div>
        <ol className="t-rule-strong-t md:col-span-7 md:col-start-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-5 t-rule-b py-7 md:grid-cols-[5.5rem_minmax(0,1fr)] md:py-9">
              <span aria-hidden className="t-step">{i + 1}</span>
              <div>
                <h3 className="font-wide text-2xl md:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-[color:var(--env-mute)]">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

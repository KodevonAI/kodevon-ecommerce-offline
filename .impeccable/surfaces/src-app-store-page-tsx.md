---
version: 1
slug: "src-app-store-page-tsx"
primary_target: "src/app/(store)/page.tsx"
related_targets: ["src/app/(store)/layout.tsx"]
---

# Storefront (tienda pública)

Mode: persuade (home) + operate (tienda, producto, carrito, checkout). Admin fuera de alcance.
Audience: mujeres en Colombia, celular, llegan de Instagram/WhatsApp. Action: armar carrito y enviar pedido por WhatsApp.

## Direction contract

seed: 0e63863374c48ad00e731ef0d68bca21 (assigned index 6: Carta sellada)

THESIS: Pedir en Offline es escribirle una nota a la tienda y sellarla. Rechaza la tienda de moda genérica blanco+negro con hero centrado.
OWN-WORLD: Dos tintas, nunca una tercera: burdeos de sobre (#4A0013 y su escala) y rosa papel algodón (#F6C3CF y su escala). Logo script como firma. Sello de lacre circular (burdeos con relieve) marca la acción principal. Etiqueta colgante con perforación y cordel para precio/estado de cada prenda. Display serif con contraste de pluma; texto sans geométrica en versalitas tracked como la leyenda del logo. Sin tarjetas con sombra: fotos sin marco sobre papel, separadas por reglas finas de una tinta.
STORY: La clienta reconoce la marca del Instagram, ve prendas reales, entiende que pide sin cuenta y confirma por WhatsApp, y envía.
FIRST VIEWPORT: Campo burdeos completo. Izquierda: titular serif grande en rosa, línea de leyenda en versalitas, CTA sello "Ver la tienda". Derecha: foto hero alta recortada como carta asomando del sobre (borde superior en solapa). Logo script en header.
SIGNATURE: El sello: al agregar al carrito / enviar pedido el lacre se "presiona" (scale + sombra que se aplasta). La solapa del sobre se abre al cargar el hero (clip-path), estado final visible bajo reduced-motion.
RISK: Exceso ornamental = invitación de boda. Contención: ornamento solo en logo, sello y etiqueta; resto es grilla estricta, precios tabulares.

Raises from declined challengers:
- split-flap: celdas fijas; grilla de producto con ritmo estricto y precios tabular-nums.
- cracktro: nada encerrado en cajas; sin tarjetas.
- noir one-sheet: disciplina de dos tintas estricta.
- industrial quote: navegación literal por nombre (categorías con su nombre tal cual).
- moon-shadow bazaar (competitive en audiencia): ticket de origen por prenda → etiqueta colgante.
- eBoy: una sola unidad de espaciado (4px) en todo.

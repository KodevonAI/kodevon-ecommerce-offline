/** Cinta rosa: el nombre corre de lado a lado, como un listón. Decorativa. */
export function Ribbon({ text = "Ropa para los ratos sin pantalla" }: { text?: string }) {
  return (
    <div aria-hidden className="ribbon overflow-hidden bg-[color:var(--rose-300)] py-3 text-[color:var(--wine-800)] md:py-4">
      <div className="ribbon-track flex w-max">
        {[0, 1].map((k) => (
          <span key={k} className="flex shrink-0 items-center">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="flex items-center font-[family-name:var(--font-display)] text-2xl italic md:text-4xl">
                <span className="px-6 md:px-10">Offline</span>
                <span className="font-[family-name:var(--font-store)] text-[11px] font-semibold not-italic uppercase tracking-[0.22em]">{text}</span>
                <span className="mx-6 block size-2 rotate-45 bg-current md:mx-10" />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

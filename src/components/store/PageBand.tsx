/**
 * Banda burdeos a sangre que abre cada página interna, con el título en la voz del logo.
 * `accent` es la parte del título que va en cursiva. Va como primer hijo del contenedor de la página.
 */
export function PageBand({
  title, accent, note, meta,
}: { title: string; accent?: string; note?: string; meta?: React.ReactNode }) {
  return (
    <header className="env page-band mx-[calc(50%-50vw)] mb-10 md:mb-14">
      <div className="mx-auto max-w-[1440px] px-4 pb-10 pt-14 md:px-8 md:pb-14 md:pt-20">
        <h1 className="font-wide write-in text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.92] tracking-[-0.02em]">
          {title}
          {accent && <> <em>{accent}</em></>}
        </h1>
        {(note || meta) && (
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[color:rgb(246_195_207/0.22)] pt-5 text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--env-mute)]">
            {note && <p>{note}</p>}
            {meta && <div className="tabular-nums">{meta}</div>}
          </div>
        )}
      </div>
    </header>
  );
}

import { PageBand } from "./PageBand";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-[760px] px-4 md:px-8">
      <PageBand title={title} note={`Última actualización: ${updated}`} />
      <div className="flex flex-col gap-8 leading-relaxed text-ink/90 [&_h2]:font-wide [&_h2]:mb-3 [&_h2]:text-2xl [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </article>
  );
}

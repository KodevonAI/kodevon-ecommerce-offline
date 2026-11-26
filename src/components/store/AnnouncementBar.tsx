import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="env px-4 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.18em]">
      Pides aquí, confirmamos por WhatsApp.{" "}
      <Link href="/#como-pedir" className="underline decoration-1 underline-offset-4 hover:decoration-2">
        Cómo pedir
      </Link>
    </div>
  );
}

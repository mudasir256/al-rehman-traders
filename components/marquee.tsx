import { services } from "@/lib/site";

export function Marquee() {
  return (
    <div className="ticker overflow-hidden bg-clay text-ink" aria-hidden>
      <div className="ticker-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {services.map((service) => (
              <li
                key={`${copy}-${service.id}`}
                className="flex items-center gap-6 px-6 py-4 font-sans text-[13px] font-semibold uppercase tracking-[0.16em]"
              >
                <span>{service.name}</span>
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-ink" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

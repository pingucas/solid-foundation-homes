import { MapPin, BedDouble, Ruler } from "lucide-react";
import type { House } from "@/data/houses";
import { statusLabels } from "@/data/houses";

interface Props {
  house: House;
  showSoldOverlay?: boolean;
}

const statusColor: Record<House["status"], string> = {
  built: "bg-foreground text-background",
  construction: "bg-accent text-accent-foreground",
  sold: "bg-[oklch(var(--sold))] text-white",
};

export function HouseCard({ house, showSoldOverlay }: Props) {
  const isSold = house.status === "sold";
  return (
    <article className="group relative overflow-hidden rounded-sm bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-elegant">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={house.image}
          alt={house.name}
          loading="lazy"
          width={1200}
          height={900}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Status chip */}
        <span
          className={`absolute left-3 top-3 rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${statusColor[house.status]}`}
          style={house.status === "sold" ? { backgroundColor: "oklch(0.55 0.22 27)", color: "white" } : undefined}
        >
          {statusLabels[house.status]}
        </span>

        {/* SOLD overlay */}
        {showSoldOverlay && isSold && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="rotate-[-8deg] border-4 px-8 py-2 text-3xl font-display font-semibold tracking-widest shadow-elegant"
              style={{
                backgroundColor: "oklch(0.55 0.22 27 / 0.92)",
                borderColor: "white",
                color: "white",
              }}
            >
              VENDIDA
            </div>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight">{house.name}</h3>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {house.zone}
        </div>
        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground leading-relaxed">
          {house.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            {house.bedrooms != null && (
              <span className="flex items-center gap-1.5">
                <BedDouble className="h-3.5 w-3.5" /> {house.bedrooms} quartos
              </span>
            )}
            {house.area != null && (
              <span className="flex items-center gap-1.5">
                <Ruler className="h-3.5 w-3.5" /> {house.area} m²
              </span>
            )}
          </div>
          <button className="text-xs font-medium text-foreground hover:text-accent transition-colors">
            Ver detalhes →
          </button>
        </div>

        {house.status === "construction" && house.progress != null && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Progresso da obra</span>
              <span className="font-medium text-foreground">{house.progress}%</span>
            </div>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-accent transition-all"
                style={{ width: `${house.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
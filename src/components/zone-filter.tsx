import { Search } from "lucide-react";

interface Props {
  zones: string[];
  zone: string;
  onZoneChange: (v: string) => void;
  query: string;
  onQueryChange: (v: string) => void;
}

export function ZoneFilter({ zones, zone, onZoneChange, query, onQueryChange }: Props) {
  return (
    <div className="flex flex-col gap-3 rounded-sm border border-border bg-card p-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Pesquisar por nome ou zona..."
          className="w-full rounded-sm border border-input bg-background pl-10 pr-3 py-2.5 text-sm outline-none focus:border-accent"
        />
      </div>
      <select
        value={zone}
        onChange={(e) => onZoneChange(e.target.value)}
        className="rounded-sm border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-accent sm:min-w-[200px]"
      >
        <option value="">Todas as zonas</option>
        {zones.map((z) => (
          <option key={z} value={z}>
            {z}
          </option>
        ))}
      </select>
    </div>
  );
}
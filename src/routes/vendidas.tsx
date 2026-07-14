import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { houses, getZones } from "@/data/houses";
import { HouseCard } from "@/components/house-card";
import { ZoneFilter } from "@/components/zone-filter";
import { PageHeader } from "@/components/page-header";

export const Route = createFileRoute("/vendidas")({
  head: () => ({
    meta: [
      { title: "Casas Vendidas — RA Construção" },
      { name: "description", content: "Moradias RA já vendidas e entregues aos seus novos proprietários. Prova do nosso trabalho e da confiança dos clientes." },
      { property: "og:title", content: "Casas Vendidas — RA Construção" },
      { property: "og:description", content: "Projetos RA já entregues e vendidos." },
    ],
  }),
  component: Page,
});

function Page() {
  const list = useMemo(() => houses.filter((h) => h.status === "sold"), []);
  const zones = useMemo(() => getZones(list), [list]);
  const [zone, setZone] = useState("");
  const [query, setQuery] = useState("");

  const filtered = list.filter(
    (h) =>
      (!zone || h.zone === zone) &&
      (!query ||
        h.name.toLowerCase().includes(query.toLowerCase()) ||
        h.zone.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <>
      <PageHeader
        eyebrow="Histórico"
        title="Casas Vendidas"
        description="Estas moradias já foram entregues aos seus novos proprietários. Um portefólio de confiança construído ao longo dos anos."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ZoneFilter zones={zones} zone={zone} onZoneChange={setZone} query={query} onQueryChange={setQuery} />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((h) => (
            <HouseCard key={h.id} house={h} showSoldOverlay />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">Sem casas vendidas nesta zona.</p>
        )}
      </section>
    </>
  );
}
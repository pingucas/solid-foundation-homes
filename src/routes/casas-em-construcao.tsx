import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { houses, getZones } from "@/data/houses";
import { HouseCard } from "@/components/house-card";
import { ZoneFilter } from "@/components/zone-filter";
import { PageHeader } from "@/components/page-header";

export const Route = createFileRoute("/casas-em-construcao")({
  head: () => ({
    meta: [
      { title: "Casas em Construção — RA Construção" },
      { name: "description", content: "Acompanhe as obras em curso da RA Construção — projetos em construção com progresso atualizado." },
      { property: "og:title", content: "Casas em Construção — RA Construção" },
      { property: "og:description", content: "Projetos em construção da RA — acompanhamento do progresso da obra." },
    ],
  }),
  component: Page,
});

function Page() {
  const list = useMemo(() => houses.filter((h) => h.status === "construction"), []);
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
        eyebrow="Em Obra"
        title="Casas em Construção"
        description="Projetos que estão neste momento em construção. Acompanhe a evolução de cada obra e reserve a sua nova casa."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ZoneFilter zones={zones} zone={zone} onZoneChange={setZone} query={query} onQueryChange={setQuery} />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((h) => (
            <HouseCard key={h.id} house={h} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">Sem projetos em construção nesta zona.</p>
        )}
      </section>
    </>
  );
}
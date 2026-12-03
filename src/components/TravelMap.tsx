import { feature } from "topojson-client";
import { geoContains, geoMercator, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { Topology } from "topojson-specification";
// Imported (not read from disk) so the map data is bundled into the page's code and works on any host.
import worldData from "world-atlas/countries-50m.json";
import usData from "us-atlas/states-10m.json";
import { travel, type Destination, type MapRegion } from "@/content/travel";

/*
  "Places we've been" map. Drawn once, on the server, when the site is built — there is
  no map code sent to visitors. Everything is configured in src/content/travel.ts.

  The map is a row of small regional panels (all the same size) rather than one world map,
  so no continent is ever drawn oversized. A panel only appears once a place falls inside it.
*/

type Shape = Feature<Geometry, { name?: string }>;
type Pin = Destination & { lat: number; lng: number };

const W = 400;
const H = 300;

function load(data: unknown, object: string): Shape[] {
  const topology = data as Topology;
  const shapes = feature(topology, topology.objects[object]) as unknown as FeatureCollection<Geometry, { name?: string }>;
  return shapes.features;
}

const countries = load(worldData, "countries");
const states = load(usData, "states");

const pins = travel.destinations.filter((d): d is Pin => d.lat != null && d.lng != null);
const at = (p: Pin): [number, number] => [p.lng, p.lat];

/*
  Which country is a pin in? Coastal pins (Venice sits in a lagoon, just off the mainland
  outline) can land a hair outside the map's coastline, so if the exact spot misses, we
  also try a few points nearby, up to about 55 km away.
*/
function countryOf(p: Pin): Shape | undefined {
  const around: [number, number][] = [[0, 0]];
  for (const r of [0.15, 0.3, 0.5]) {
    for (let a = 0; a < 8; a++) around.push([r * Math.cos((a * Math.PI) / 4), r * Math.sin((a * Math.PI) / 4)]);
  }
  for (const [dx, dy] of around) {
    const hit = countries.find((c) => geoContains(c, [p.lng + dx, p.lat + dy]));
    if (hit) return hit;
  }
  return undefined;
}

// Shade the US state a place is in; otherwise shade the whole country.
const stateOf = (p: Pin) => states.find((s) => geoContains(s, at(p)));
const visitedStates = new Set(pins.map(stateOf).filter((s): s is Shape => !!s));
const visitedCountries = new Set(
  pins.filter((p) => !stateOf(p)).map(countryOf).filter((c): c is Shape => !!c),
);

const inRegion = (p: Pin, [w, s, e, n]: MapRegion["box"]) => p.lng >= w && p.lng <= e && p.lat >= s && p.lat <= n;

const fills = {
  sea: "var(--color-inset)",
  land: "var(--color-surface)",
  border: "var(--color-line)",
  visited: "var(--color-light-teal)",
  pin: "var(--color-primary)",
  text: "var(--color-text)",
  bg: "var(--color-bg)",
};

function Panel({ region, regionPins }: { region: MapRegion; regionPins: Pin[] }) {
  const [w, s, e, n] = region.box;
  const projection = geoMercator()
    .fitExtent([[0, 0], [W, H]], { type: "MultiPoint", coordinates: [[w, s], [e, s], [e, n], [w, n]] })
    .clipExtent([[0, 0], [W, H]]);
  const draw = geoPath(projection).digits(1);

  const label = `Map of ${region.name}. Places we've been: ${regionPins.map((p) => p.name).join("; ")}.`;

  return (
    <figure>
      <figcaption className="mb-2 text-xs uppercase tracking-widest text-tealight">{region.name}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="w-full rounded-xl border border-line">
        <rect width={W} height={H} style={{ fill: fills.sea }} />
        {countries.map((c, i) => (
          <path
            key={i}
            d={draw(c) ?? ""}
            style={{ fill: visitedCountries.has(c) ? fills.visited : fills.land, stroke: fills.border }}
            strokeWidth={0.6}
          />
        ))}
        {states.map((s, i) => (
          <path
            key={i}
            d={draw(s) ?? ""}
            style={{ fill: visitedStates.has(s) ? fills.visited : "none", stroke: fills.border }}
            strokeWidth={0.5}
          />
        ))}
        {regionPins.map((p) => {
          const xy = projection(at(p));
          if (!xy) return null;
          const [x, y] = xy;
          const onRight = x > W * 0.65;
          return (
            <g key={p.name}>
              <title>{p.name}</title>
              <circle cx={x} cy={y} r={4.5} strokeWidth={1.5} style={{ fill: fills.pin, stroke: fills.bg }} />
              {travel.map.showLabels && (
                <text
                  x={onRight ? x - 8 : x + 8}
                  y={y + 4}
                  textAnchor={onRight ? "end" : "start"}
                  fontSize={11}
                  strokeWidth={3}
                  paintOrder="stroke"
                  style={{ fill: fills.text, stroke: fills.bg }}
                >
                  {p.name.split(",")[0]}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export function TravelMap() {
  const panels = travel.map.regions
    .map((region) => ({ region, regionPins: pins.filter((p) => inRegion(p, region.box)) }))
    .filter((p) => p.regionPins.length > 0);

  if (panels.length === 0) return null;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {panels.map(({ region, regionPins }) => (
        <Panel key={region.name} region={region} regionPins={regionPins} />
      ))}
    </div>
  );
}

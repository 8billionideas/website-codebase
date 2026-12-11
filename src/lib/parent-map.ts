import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature, merge, mesh } from "topojson-client";
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import countries110m from "world-atlas/countries-110m.json";
import { REST_OF_WORLD, mapCityLabel, parentRegions, type RegionId } from "@/content/parents";

// Builds the /parents world map on the server (at build time for the static page): one SVG path per
// region (its countries merged), a thin mesh of country borders, and the projected tooltip anchors and
// Dubai marker. Only these strings reach the browser; d3-geo, topojson-client and world-atlas don't.
// Countries come from world-atlas (Natural Earth 1:110m), drawn locally with no map service.

export const MAP_WIDTH = 960;
export const MAP_HEIGHT = 470;

export interface MapRegionShape {
  id: RegionId;
  d: string;
  anchor: [number, number];
}

export interface WorldMapData {
  width: number;
  height: number;
  regions: MapRegionShape[];
  borders: string;
  city: { label: string; region: RegionId; point: [number, number] };
}

type CountryProps = { name: string };
type CountryGeometry = Polygon<CountryProps> | MultiPolygon<CountryProps>;
const ANTARCTICA = "010";

export function regionForCountry(id: string | undefined, name: string): RegionId {
  const match = parentRegions.find(
    (region) => (id !== undefined && region.countries.includes(id)) || region.countryNames?.includes(name)
  );
  return match?.id ?? REST_OF_WORLD;
}

export function buildWorldMap(): WorldMapData {
  const topology = countries110m as unknown as Topology<{ countries: GeometryCollection<CountryProps> }>;
  const all = topology.objects.countries.geometries as CountryGeometry[];
  const drawn = all.filter((geometry) => geometry.id !== ANTARCTICA);

  const shapes = feature(topology, { type: "GeometryCollection", geometries: drawn }) as FeatureCollection<
    Geometry,
    CountryProps
  >;
  const projection = geoNaturalEarth1().fitSize([MAP_WIDTH, MAP_HEIGHT], shapes);
  const path = geoPath(projection).digits(1);
  const point = (coordinates: [number, number]) => {
    const [x, y] = projection(coordinates) ?? [0, 0];
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10] as [number, number];
  };

  const regions = parentRegions.map((region) => {
    const geometries = drawn.filter(
      (geometry) => regionForCountry(geometry.id as string | undefined, (geometry.properties as CountryProps | undefined)?.name ?? "") === region.id
    );
    return { id: region.id, d: path(merge(topology, geometries)) ?? "", anchor: point(region.anchor) };
  });

  const borders =
    path(
      mesh(
        topology,
        { type: "GeometryCollection", geometries: drawn },
        (a, b) => a !== b
      )
    ) ?? "";

  return {
    width: MAP_WIDTH,
    height: MAP_HEIGHT,
    regions,
    borders,
    city: { label: mapCityLabel.label, region: mapCityLabel.region, point: point(mapCityLabel.coordinates) },
  };
}

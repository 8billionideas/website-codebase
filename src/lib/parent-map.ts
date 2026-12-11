import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature, merge, mesh } from "topojson-client";
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import countries110m from "world-atlas/countries-110m.json";
import { mapMarkers, parentRegions, type RegionId } from "@/content/parents";

// Builds the /parents world map on the server (at build time for the static page): one SVG path per
// region (its countries merged), one light-grey path for the countries in no region (not choosable), a
// thin mesh of country borders, and the projected tooltip anchors and markers. Only these strings
// reach the browser; d3-geo, topojson-client and world-atlas don't. Countries come from world-atlas
// (Natural Earth 1:110m), drawn locally with no map service.

export const MAP_WIDTH = 960;
export const MAP_HEIGHT = 470;

export interface MapRegionShape {
  id: RegionId;
  d: string;
  anchor: [number, number];
}

export interface MapMarker {
  region: RegionId;
  point: [number, number];
  label: string | null;
  hitRadius: number;
}

export interface WorldMapData {
  width: number;
  height: number;
  regions: MapRegionShape[];
  // Countries in no region: drawn, not choosable.
  unassigned: string;
  borders: string;
  markers: MapMarker[];
}

type CountryProps = { name: string };
type CountryGeometry = Polygon<CountryProps> | MultiPolygon<CountryProps>;
const ANTARCTICA = "010";

// The region a map country belongs to, or null if it's in none.
export function regionForCountry(id: string | undefined, name: string): RegionId | null {
  const match = parentRegions.find(
    (region) =>
      region.onMap && ((id !== undefined && region.countries.includes(id)) || region.countryNames?.includes(name))
  );
  return match?.id ?? null;
}

export function buildWorldMap(): WorldMapData {
  const topology = countries110m as unknown as Topology<{ countries: GeometryCollection<CountryProps> }>;
  const all = topology.objects.countries.geometries as CountryGeometry[];
  const drawn = all.filter((geometry) => geometry.id !== ANTARCTICA);
  const regionOf = (geometry: CountryGeometry) =>
    regionForCountry(geometry.id as string | undefined, (geometry.properties as CountryProps | undefined)?.name ?? "");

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

  const regions = parentRegions
    .filter((region) => region.onMap)
    .map((region) => ({
      id: region.id,
      d: path(merge(topology, drawn.filter((geometry) => regionOf(geometry) === region.id))) ?? "",
      anchor: point(region.anchor),
    }));

  const unassigned = path(merge(topology, drawn.filter((geometry) => regionOf(geometry) === null))) ?? "";
  const borders = path(mesh(topology, { type: "GeometryCollection", geometries: drawn }, (a, b) => a !== b)) ?? "";

  return {
    width: MAP_WIDTH,
    height: MAP_HEIGHT,
    regions,
    unassigned,
    borders,
    markers: mapMarkers.map((marker) => ({ ...marker, point: point(marker.coordinates) })),
  };
}

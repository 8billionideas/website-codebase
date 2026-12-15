import { geoCentroid, geoDistance, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature, merge, mesh } from "topojson-client";
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import countries110m from "world-atlas/countries-110m.json";
import { mapMarkers, mapTerritories, parentRegions, type RegionId } from "@/content/parents";

// Builds the /parents world map on the server (at build time for the static page): the whole world
// but Antarctica in a Natural Earth projection, fitted to the map's width; one SVG path per region;
// one pale path for anything in no region (not choosable); thin country borders and stronger region
// borders; and the projected tooltip anchors and markers. Only these strings reach the browser;
// d3-geo, topojson-client and world-atlas don't. No map service is used.
//
// Countries are split into their separate pieces (islands, exclaves), so a piece that lies in another
// region (mapTerritories in src/content/parents.ts, e.g. French Guiana) can be moved there.

export const MAP_WIDTH = 960;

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
  // Pieces in no region: drawn, not choosable.
  unassigned: string;
  // Country borders, and the (stronger) borders between regions.
  borders: string;
  regionBorders: string;
  markers: MapMarker[];
}

type CountryProps = { name: string };
type CountryGeometry = Polygon<CountryProps> | MultiPolygon<CountryProps>;
type Piece = Polygon<CountryProps> & { region: RegionId | null };
const ANTARCTICA = "010";
const TERRITORY_RADIUS_KM = 1000;
const EARTH_RADIUS_KM = 6371;

// The region a country belongs to as a whole (before any territory is moved), or null.
export function regionForCountry(id: string | undefined, name: string): RegionId | null {
  const match = parentRegions.find(
    (region) => (id !== undefined && region.countries.includes(id)) || region.countryNames?.includes(name)
  );
  return match?.id ?? null;
}

const topology = countries110m as unknown as Topology<{ countries: GeometryCollection<CountryProps> }>;

// Every country split into its pieces, each with its region.
export function mapPieces(): Piece[] {
  const countries = (topology.objects.countries.geometries as CountryGeometry[]).filter(
    (geometry) => geometry.id !== ANTARCTICA
  );
  return countries.flatMap((country) => {
    const id = country.id as string | undefined;
    const props = country.properties as CountryProps;
    const home = regionForCountry(id, props.name);
    const polygons = country.type === "Polygon" ? [country.arcs] : country.arcs;
    return polygons.map((arcs) => {
      const piece = { type: "Polygon", arcs, id, properties: props } as Polygon<CountryProps>;
      const centre = geoCentroid(feature(topology, piece));
      const territory = mapTerritories.find(
        (t) => t.country === id && geoDistance(centre, t.near) * EARTH_RADIUS_KM < TERRITORY_RADIUS_KM
      );
      return { ...piece, region: territory ? territory.region : home };
    });
  });
}

export function buildWorldMap(): WorldMapData {
  const pieces = mapPieces();
  const collection = { type: "GeometryCollection", geometries: pieces } as GeometryCollection<CountryProps>;
  const shapes = feature(topology, collection) as FeatureCollection<Geometry, CountryProps>;

  const projection = geoNaturalEarth1().fitWidth(MAP_WIDTH, shapes);
  const path = geoPath(projection).digits(1);
  const [[, top], [, bottom]] = path.bounds(shapes);
  const height = Math.ceil(bottom - Math.min(top, 0));
  const point = (coordinates: [number, number]) => {
    const [x, y] = projection(coordinates) ?? [0, 0];
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10] as [number, number];
  };

  const regions = parentRegions.map((region) => ({
    id: region.id,
    d: path(merge(topology, pieces.filter((piece) => piece.region === region.id))) ?? "",
    anchor: point(region.anchor),
  }));
  const unassigned = path(merge(topology, pieces.filter((piece) => piece.region === null))) ?? "";

  const regionOf = (geometry: unknown) => (geometry as Piece).region;
  const borders = path(mesh(topology, collection, (a, b) => a !== b && regionOf(a) === regionOf(b))) ?? "";
  const regionBorders = path(mesh(topology, collection, (a, b) => a !== b && regionOf(a) !== regionOf(b))) ?? "";

  return {
    width: MAP_WIDTH,
    height,
    regions,
    unassigned,
    borders,
    regionBorders,
    markers: mapMarkers.map((marker) => ({ ...marker, point: point(marker.coordinates) })),
  };
}

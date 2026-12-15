"use client";

import { useId, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { parentRegions, regionById, regionChooser, type ParentRegion, type RegionId } from "@/content/parents";
import type { WorldMapData } from "@/lib/parent-map";
import { storeParentRegion, useParentRegion } from "@/lib/parent-region";

const CONTROL =
  "h-[52px] w-full cursor-pointer appearance-none rounded-lg border border-ink/15 bg-white px-4 pr-11 text-[16px] text-ink outline-none transition-[border-color,box-shadow] focus:border-accent focus:ring-[3px] focus:ring-accent/20";

// The fill for a region that's hovered, focused or chosen: accent green for Minerva Virtual Academy
// regions, violet for GEC Academy (China).
const isGec = (region: ParentRegion) => region.programme === "gec";
const activeFill = (region: ParentRegion) => (isGec(region) ? "fill-brand" : "fill-accent");

// Pills in the site's tag style; hover and chosen states use the map's colours.
const pillClass = (region: ParentRegion, chosen: boolean) =>
  `cursor-pointer rounded-full border px-4 py-2 text-[14px] leading-[1.3] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent/40 motion-reduce:transition-none ${
    chosen
      ? isGec(region)
        ? "border-brand bg-brand font-medium text-white"
        : "border-accent bg-accent font-medium text-ink"
      : isGec(region)
        ? "border-ink/15 bg-white text-ink/80 hover:border-brand hover:bg-brand/10 hover:text-ink"
        : "border-ink/15 bg-white text-ink/80 hover:border-accent hover:bg-accent/15 hover:text-ink"
  }`;

// "Where are you based?": the world map (from 640px, when map data is passed), a centred row of pills
// under it (from 640px) and the dropdown – the main control below 640px and an accessible fallback
// above. The map and the pills share one highlight, so hovering a pill lights its region. Choosing a
// region stores it (src/lib/parent-region.ts). With confirm, a centred panel then says "You’re in: UK"
// with the way on to the Online Academy and Camps; onChosen lets a page react instead
// (e.g. /parents/online-academy).
export default function RegionChooser({
  map,
  confirm = true,
  onChosen,
}: {
  map?: WorldMapData;
  confirm?: boolean;
  onChosen?: (id: RegionId) => void;
}) {
  const stored = useParentRegion();
  const selected = stored?.id ?? null;
  const [highlight, setHighlight] = useState<RegionId | null>(null);
  const selectRef = useRef<HTMLSelectElement>(null);
  const labelId = useId();
  const selectId = useId();
  const unhighlight = (id: RegionId) => setHighlight((current) => (current === id ? null : current));

  function choose(id: RegionId) {
    storeParentRegion(id);
    onChosen?.(id);
  }

  return (
    <div>
      {map && <WorldMap map={map} selected={selected} highlight={highlight} onChoose={choose} />}

      <p id={labelId} className={`text-center text-[15px] font-medium text-ink ${map ? "sm:mt-12" : ""}`}>
        {regionChooser.label}
      </p>

      {/* Pills, from 640px. */}
      <div
        role="group"
        aria-labelledby={labelId}
        className="mx-auto mt-5 hidden max-w-[980px] flex-wrap justify-center gap-2.5 sm:flex"
      >
        {parentRegions.map((region) => (
          <button
            key={region.id}
            type="button"
            aria-pressed={selected === region.id}
            onClick={() => choose(region.id)}
            onPointerEnter={() => setHighlight(region.id)}
            onPointerLeave={() => unhighlight(region.id)}
            onFocus={() => setHighlight(region.id)}
            onBlur={() => unhighlight(region.id)}
            className={pillClass(region, selected === region.id)}
          >
            {region.label}
          </button>
        ))}
      </div>

      {/* The dropdown: the control below 640px, a fallback above. */}
      <div className="mx-auto mt-3 max-w-[420px] sm:mt-6 sm:max-w-[300px]">
        <label htmlFor={selectId} className="sr-only">
          {regionChooser.label}
        </label>
        <div className="relative">
          <select
            ref={selectRef}
            id={selectId}
            value={stored?.id ?? ""}
            onChange={(event) => {
              const region = regionById(event.target.value);
              if (region) choose(region.id);
            }}
            className={`${CONTROL} ${stored ? "" : "text-ink/45"}`}
          >
            <option value="" disabled>
              {regionChooser.placeholder}
            </option>
            {parentRegions.map((region) => (
              <option key={region.id} value={region.id} className="text-ink">
                {region.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-ink/55"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
      </div>

      {confirm && (
        <div aria-live="polite">
          {stored && (
            <div className="mx-auto mt-10 max-w-[640px] rounded-xl border border-ink/10 bg-white p-6 text-center md:p-8">
              <p className="text-[20px] font-light leading-[1.3] text-ink md:text-[24px]">
                {regionChooser.confirmation} <span className="font-normal">{stored.label}</span>
              </p>
              <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
                <Button href="/parents/online-academy" arrow className="w-full sm:w-auto">
                  {regionChooser.onlineAcademyCta}
                </Button>
                <Link
                  href="/parents/camps"
                  className="text-[16px] font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-brand"
                >
                  {regionChooser.campsLink}
                </Link>
              </div>
              <button
                type="button"
                onClick={() => selectRef.current?.focus()}
                className="mt-6 cursor-pointer text-[14px] text-ink/65 underline underline-offset-4 transition-colors hover:text-ink"
              >
                {regionChooser.changeLocation}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// The map: one path per region. Pointer hover and keyboard focus fill the region and show its name
// (hovering or focusing its pill fills it too); clicking (or Enter/Space) chooses it. Anything in no
// region is a paler grey and can't be chosen.
// Markers give small regions a bigger target (Dubai is labelled). Hidden below 640px, where the
// dropdown is the control.
function WorldMap({
  map,
  selected,
  highlight,
  onChoose,
}: {
  map: WorldMapData;
  selected: RegionId | null;
  highlight: RegionId | null;
  onChoose: (id: RegionId) => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ id: RegionId; x: number; y: number } | null>(null);

  // Tooltip position as percentages of the map box, so it follows the map's size.
  function atPointer(id: RegionId, event: ReactPointerEvent) {
    const box = boxRef.current?.getBoundingClientRect();
    if (!box) return;
    setTip({ id, x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 });
  }
  function atAnchor(id: RegionId) {
    const shape = map.regions.find((region) => region.id === id);
    if (shape) setTip({ id, x: (shape.anchor[0] / map.width) * 100, y: (shape.anchor[1] / map.height) * 100 });
  }

  const tipRegion = tip ? regionById(tip.id) : null;

  return (
    <div ref={boxRef} className="relative hidden sm:block" onPointerLeave={() => setTip(null)}>
      <svg
        viewBox={`0 0 ${map.width} ${map.height}`}
        className="block h-auto w-full"
        role="group"
        aria-label={regionChooser.mapLabel}
      >
        {/* Anything in no region: paler, not choosable (moving onto them clears the label). */}
        <path d={map.unassigned} className="fill-ink/[0.06]" aria-hidden="true" onPointerMove={() => setTip(null)} />
        {map.regions.map((shape) => {
          const region = regionById(shape.id) as ParentRegion;
          const active = tip?.id === shape.id || highlight === shape.id || selected === shape.id;
          return (
            <path
              key={shape.id}
              d={shape.d}
              role="button"
              tabIndex={0}
              aria-label={region.label}
              aria-pressed={selected === shape.id}
              className={`cursor-pointer outline-none transition-[fill] duration-150 motion-reduce:transition-none ${
                active ? activeFill(region) : "fill-ink/[0.15]"
              } ${selected === shape.id ? "stroke-ink stroke-[0.6]" : ""}`}
              onPointerMove={(event) => atPointer(shape.id, event)}
              onFocus={() => atAnchor(shape.id)}
              onBlur={() => setTip(null)}
              onClick={() => onChoose(shape.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onChoose(shape.id);
                }
              }}
            />
          );
        })}
        {/* Country borders (thin) and region borders (stronger), over the fills. */}
        <path d={map.borders} className="pointer-events-none fill-none stroke-paper stroke-[0.4]" aria-hidden="true" />
        <path d={map.regionBorders} className="pointer-events-none fill-none stroke-paper stroke-[1.2]" aria-hidden="true" />
        {map.markers.map((marker) => (
          <g
            key={marker.region}
            aria-hidden="true"
            className="cursor-pointer"
            onPointerMove={(event) => atPointer(marker.region, event)}
            onClick={() => onChoose(marker.region)}
          >
            <circle cx={marker.point[0]} cy={marker.point[1]} r={marker.hitRadius} className="fill-transparent" />
            {marker.label && (
              <>
                <circle cx={marker.point[0]} cy={marker.point[1]} r={3} className="fill-ink stroke-paper stroke-[1.5]" />
                <text
                  x={marker.point[0] + 6}
                  y={marker.point[1] + 3.5}
                  className="fill-ink text-[10px] font-medium"
                  style={{ paintOrder: "stroke" }}
                  stroke="var(--color-paper)"
                  strokeWidth={3}
                >
                  {marker.label}
                </text>
              </>
            )}
          </g>
        ))}
      </svg>
      {tipRegion && tip && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+10px)] rounded-md bg-ink px-2.5 py-1 text-[13px] whitespace-nowrap text-white shadow-[0_4px_12px_rgba(22,33,61,0.18)]"
          style={{ left: `${Math.min(Math.max(tip.x, 6), 94)}%`, top: `${tip.y}%` }}
          aria-hidden="true"
        >
          {tipRegion.label}
        </div>
      )}
    </div>
  );
}

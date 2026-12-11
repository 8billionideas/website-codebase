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
const activeFill = (region: ParentRegion) => (region.programme === "gec" ? "fill-brand" : "fill-accent");

// "Where are you based?": the world map (from 640px, when map data is passed) and the dropdown, which
// is the main control on mobile and for keyboard users. Choosing a region stores it
// (src/lib/parent-region.ts). With confirm, a panel then says "You’re in: UAE" with the way on to the
// Online Academy and Camps; onChosen lets a page react instead (e.g. /parents/online-academy).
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
  const selectRef = useRef<HTMLSelectElement>(null);
  const selectId = useId();

  function choose(id: RegionId) {
    storeParentRegion(id);
    onChosen?.(id);
  }

  return (
    <div>
      {map && <WorldMap map={map} selected={stored?.id ?? null} onChoose={choose} />}

      <div className={`max-w-[420px] ${map ? "sm:mt-8" : ""}`}>
        <label htmlFor={selectId} className="block text-[15px] font-medium text-ink">
          {regionChooser.label}
        </label>
        <div className="relative mt-2">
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
            <div className="mt-8 max-w-[640px] rounded-xl border border-ink/10 bg-white p-6 md:p-8">
              <p className="text-[20px] font-light leading-[1.3] text-ink md:text-[24px]">
                {regionChooser.confirmation} <span className="font-normal">{stored.label}</span>
              </p>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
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

// The map: one path per region. Pointer hover and keyboard focus fill the region and show its name;
// clicking (or Enter/Space) chooses it. Hidden below 640px, where the dropdown is the control.
function WorldMap({
  map,
  selected,
  onChoose,
}: {
  map: WorldMapData;
  selected: RegionId | null;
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
    <div ref={boxRef} className="relative mb-2 hidden max-w-[860px] sm:block" onPointerLeave={() => setTip(null)}>
      <svg
        viewBox={`0 0 ${map.width} ${map.height}`}
        className="block h-auto w-full"
        role="group"
        aria-label={regionChooser.mapLabel}
      >
        {map.regions.map((shape) => {
          const region = regionById(shape.id) as ParentRegion;
          const active = tip?.id === shape.id || selected === shape.id;
          return (
            <path
              key={shape.id}
              d={shape.d}
              role="button"
              tabIndex={0}
              aria-label={region.label}
              aria-pressed={selected === shape.id}
              className={`cursor-pointer outline-none transition-[fill] duration-150 motion-reduce:transition-none ${
                active ? activeFill(region) : "fill-ink/[0.13]"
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
        {/* Country borders, over the regions. */}
        <path d={map.borders} className="pointer-events-none fill-none stroke-paper stroke-[0.5]" aria-hidden="true" />
        {/* Dubai: the UAE is only a few pixels wide here, so the marker is a larger target for it. */}
        <g
          aria-hidden="true"
          className="cursor-pointer"
          onPointerMove={(event) => atPointer(map.city.region, event)}
          onClick={() => onChoose(map.city.region)}
        >
          <circle cx={map.city.point[0]} cy={map.city.point[1]} r={11} className="fill-transparent" />
          <circle cx={map.city.point[0]} cy={map.city.point[1]} r={3.5} className="fill-ink stroke-paper stroke-[1.5]" />
          <text
            x={map.city.point[0] + 7}
            y={map.city.point[1] + 4}
            className="fill-ink text-[12px] font-medium"
            style={{ paintOrder: "stroke" }}
            stroke="var(--color-paper)"
            strokeWidth={3}
          >
            {map.city.label}
          </text>
        </g>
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

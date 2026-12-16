"use client";

import { useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { ChevronDown } from "lucide-react";
import { parentRegions, regionById, regionSection, type ParentRegion, type RegionId } from "@/content/parents";
import type { WorldMapData } from "@/lib/parent-map";

const CONTROL =
  "h-[52px] w-full cursor-pointer appearance-none rounded-lg border border-ink/15 bg-white px-4 pr-11 text-[16px] text-ink/45 outline-none transition-[border-color,box-shadow] focus:border-accent focus:ring-[3px] focus:ring-accent/20";

// Every region looks and behaves the same: accent green when hovered or focused. The pills are in the
// site's tag style, with the map's colours.
const PILL =
  "cursor-pointer rounded-full border border-ink/15 bg-white px-4 py-2 text-[14px] leading-[1.3] text-ink/80 transition-colors duration-150 hover:border-accent hover:bg-accent/15 hover:text-ink focus-visible:border-accent focus-visible:bg-accent/15 focus-visible:text-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent/40 motion-reduce:transition-none";

// The map (from 640px, when map data is passed), a centred row of pills under it (from 640px) and the
// dropdown – the main control below 640px and an accessible fallback above. The map and the pills
// share one highlight, so hovering a pill lights its region. Labels are region names only. Choosing a
// region (clicking it or pressing Enter or Space on the map, its pill or its dropdown option) calls
// onChoose – on the parent pages, that opens the enquiry pop-up (RegionEnquirySection). labelledBy
// names the pills and the dropdown (the section's heading).
export default function RegionChooser({
  map,
  labelledBy,
  onChoose,
}: {
  map?: WorldMapData;
  labelledBy: string;
  onChoose: (id: RegionId) => void;
}) {
  const [highlight, setHighlight] = useState<RegionId | null>(null);
  const selectId = useId();
  const unhighlight = (id: RegionId) => setHighlight((current) => (current === id ? null : current));

  return (
    <div>
      {map && <WorldMap map={map} highlight={highlight} onChoose={onChoose} />}

      {/* Pills, from 640px. */}
      <ul
        aria-labelledby={labelledBy}
        className={`mx-auto hidden max-w-[980px] list-none flex-wrap justify-center gap-2.5 p-0 sm:flex ${map ? "sm:mt-12" : ""}`}
      >
        {parentRegions.map((region) => (
          <li key={region.id} className="flex">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => onChoose(region.id)}
              onPointerEnter={() => setHighlight(region.id)}
              onPointerLeave={() => unhighlight(region.id)}
              onFocus={() => setHighlight(region.id)}
              onBlur={() => unhighlight(region.id)}
              className={PILL}
            >
              {region.label}
            </button>
          </li>
        ))}
      </ul>

      {/* The dropdown: the control below 640px, a fallback above. Always shows the placeholder, so any
          region can be chosen again. */}
      <div className="mx-auto max-w-[420px] sm:mt-6 sm:max-w-[300px]">
        <div className="relative">
          <select
            id={selectId}
            aria-labelledby={labelledBy}
            data-region-select=""
            value=""
            onChange={(event) => {
              const region = regionById(event.target.value);
              if (region) onChoose(region.id);
            }}
            className={CONTROL}
          >
            <option value="" disabled>
              {regionSection.placeholder}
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
    </div>
  );
}

// The map: one shape per region, each a button (in the tab order; Enter or Space chooses it). Pointer hover and keyboard focus fill the region and show its name
// ("Middle East" – region names only, no programme names); hovering or focusing its pill fills it
// too. Anything in no region is a paler grey and can't be chosen. Markers give small regions a bigger target (Dubai
// is labelled). Hidden below 640px, where the dropdown is the control.
function WorldMap({
  map,
  highlight,
  onChoose,
}: {
  map: WorldMapData;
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
        aria-label={regionSection.mapLabel}
      >
        {/* Anything in no region: paler, not choosable (moving onto them clears the label). */}
        <path d={map.unassigned} className="fill-ink/[0.06]" aria-hidden="true" onPointerMove={() => setTip(null)} />
        {map.regions.map((shape) => {
          const region = regionById(shape.id) as ParentRegion;
          const active = tip?.id === shape.id || highlight === shape.id;
          return (
            <g
              key={shape.id}
              role="button"
              tabIndex={0}
              aria-label={region.label}
              aria-haspopup="dialog"
              className="group cursor-pointer outline-none"
              onPointerMove={(event) => atPointer(shape.id, event)}
              onFocus={() => atAnchor(shape.id)}
              onBlur={() => setTip(null)}
              onClick={() => onChoose(shape.id)}
              onKeyDown={(event: ReactKeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onChoose(shape.id);
                }
              }}
            >
              <path
                d={shape.d}
                className={`transition-[fill] duration-150 group-focus-visible:stroke-ink group-focus-visible:stroke-[1.5] motion-reduce:transition-none ${
                  active ? "fill-accent" : "fill-ink/[0.15]"
                }`}
              />
            </g>
          );
        })}
        {/* A subtle outline between regions (the countries within a region are one shape). */}
        <path d={map.regionBorders} className="pointer-events-none fill-none stroke-paper stroke-[1]" aria-hidden="true" />
        {map.markers.map((marker) => (
          <g
            key={`${marker.region}-${marker.point.join(",")}`}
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
      {/* Shifted by its own position (left-aligned at the map's left edge, centred in the middle,
          right-aligned at the right edge), so it never spills out of the map. */}
      {tipRegion && tip && (
        <div
          className="pointer-events-none absolute z-10 rounded-md bg-ink px-2.5 py-1 text-[13px] whitespace-nowrap text-white shadow-[0_4px_12px_rgba(22,33,61,0.18)]"
          style={{
            left: `${tip.x}%`,
            top: `${tip.y}%`,
            transform: `translate(-${Math.min(Math.max(tip.x, 0), 100)}%, calc(-100% - 10px))`,
          }}
          aria-hidden="true"
        >
          {tipRegion.label}
        </div>
      )}
    </div>
  );
}

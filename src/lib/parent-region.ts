"use client";

import { useSyncExternalStore } from "react";
import { PARENT_REGION_STORAGE_KEY, regionById, regionFromStored, type ParentRegion, type RegionId } from "@/content/parents";

// The parent's chosen region, kept in localStorage ("8bi-parent-region") so /parents and
// /parents/online-academy agree. Storage can be unavailable (private windows, blocked site data), so
// every read and write is wrapped; the choice then lasts only for the visit. Values stored by the first
// version of the page are read through legacyRegionIds (src/content/parents.ts); anything else unknown
// counts as no choice.

const CHANGE_EVENT = "8bi-parent-region-change";
let memoryFallback: RegionId | null = null;

function read(): RegionId | null {
  try {
    const stored = window.localStorage.getItem(PARENT_REGION_STORAGE_KEY);
    return regionFromStored(stored)?.id ?? null;
  } catch {
    return memoryFallback;
  }
}

export function storeParentRegion(id: RegionId | null) {
  memoryFallback = id;
  try {
    if (id) window.localStorage.setItem(PARENT_REGION_STORAGE_KEY, id);
    else window.localStorage.removeItem(PARENT_REGION_STORAGE_KEY);
  } catch {
    // Storage blocked: keep it in memory for this visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === PARENT_REGION_STORAGE_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

// undefined while the page is rendered on the server and hydrating (the choice isn't known yet), then
// the stored region or null.
export function useParentRegion(): ParentRegion | null | undefined {
  const id = useSyncExternalStore<RegionId | null | undefined>(subscribe, read, () => undefined);
  return id === undefined ? undefined : regionById(id);
}

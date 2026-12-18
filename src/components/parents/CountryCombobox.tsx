"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { matchCountry, searchCountries } from "@/lib/countries";

// The parent enquiry form's Country field: a searchable dropdown of every country (src/lib/countries.ts),
// following the ARIA combobox pattern (list autocomplete). Typing filters the list; the arrow keys move
// through it, Enter or a click chooses, Escape closes the list (without closing the pop-up around it).
// Leaving the field turns a typed name or other name ("uk", "UAE") into the list's spelling.
export default function CountryCombobox({
  id,
  value,
  onChange,
  onBlur,
  invalid,
  describedBy,
  placeholder,
  noMatch,
  className,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: (value: string) => void;
  invalid: boolean;
  describedBy?: string;
  placeholder: string;
  noMatch: string;
  className: string;
}) {
  const listId = useId();
  const optionId = (index: number) => `${listId}-option-${index}`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listRef = useRef<HTMLUListElement>(null);
  // While a typed value already names a country exactly, show the whole list (for browsing).
  const results = useMemo(() => (matchCountry(value) === value ? searchCountries("") : searchCountries(value)), [value]);

  useEffect(() => {
    if (!open || active < 0) return;
    listRef.current?.querySelector<HTMLElement>(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: "nearest" });
    // optionId only depends on listId, which is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, open]);

  function choose(country: string) {
    onChange(country);
    setOpen(false);
    setActive(-1);
  }

  function openAt(index: number) {
    setOpen(true);
    setActive(results.length ? Math.max(0, Math.min(index, results.length - 1)) : -1);
  }

  return (
    <div className="relative">
      <input
        id={id}
        data-field="country"
        name="country"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        aria-required="true"
        autoComplete="off"
        spellCheck={false}
        placeholder={placeholder}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setOpen(true);
          setActive(event.target.value.trim() ? 0 : -1);
        }}
        onClick={() => setOpen(true)}
        onBlur={(event) => {
          setOpen(false);
          setActive(-1);
          const country = matchCountry(event.currentTarget.value);
          if (country && country !== event.currentTarget.value) onChange(country);
          onBlur(country ?? event.currentTarget.value);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (!open) openAt(Math.max(0, results.indexOf(value)));
            else setActive((index) => Math.min(index + 1, results.length - 1));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (!open) openAt(Math.max(0, results.indexOf(value)));
            else setActive((index) => Math.max(index - 1, 0));
          } else if (event.key === "Home" && open) {
            event.preventDefault();
            setActive(0);
          } else if (event.key === "End" && open) {
            event.preventDefault();
            setActive(results.length - 1);
          } else if (event.key === "Enter") {
            if (open && active >= 0 && results[active]) {
              // Choose the country, rather than sending the form.
              event.preventDefault();
              choose(results[active]);
            }
          } else if (event.key === "Escape" && open) {
            // Closes the list only, not the pop-up.
            event.preventDefault();
            event.stopPropagation();
            setOpen(false);
            setActive(-1);
          } else if (event.key === "Tab" && open && active >= 0 && results[active] && value.trim()) {
            // Tabbing on from a highlighted match keeps it.
            choose(results[active]);
          }
        }}
        className={`${className} pr-11`}
      />
      <ChevronDown
        className={`pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-ink/55 transition-transform ${open ? "rotate-180" : ""}`}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      {/* Always in the page (aria-controls points at it); shown while open. */}
      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-label="Countries"
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 mt-1 max-h-64 list-none overflow-y-auto overscroll-contain rounded-lg border border-ink/15 bg-white p-1 shadow-[0_10px_28px_color-mix(in_srgb,var(--color-ink)_12%,transparent)]"
      >
        {results.length === 0 ? (
          <li role="presentation" className="px-3 py-2.5 text-[15px] text-ink/60">
            {noMatch}
          </li>
        ) : (
          results.map((country, index) => (
            <li
              key={country}
              id={optionId(index)}
              role="option"
              aria-selected={country === value}
              // Keeps focus in the field, so the click chooses rather than blurs.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(country)}
              onMouseMove={() => setActive(index)}
              className={`cursor-pointer rounded-md px-3 py-2.5 text-[15px] text-ink ${
                index === active ? "bg-accent/15" : ""
              } ${country === value ? "font-medium" : ""}`}
            >
              {country}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

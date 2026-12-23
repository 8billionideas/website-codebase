import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

// The one style for every button-style CTA on the site: green with ink text, turning white with ink
// text (with a thin border and soft shadow) on hover – on the parent side, mint with plum text and a
// darker mint on hover (the action tokens in globals.css). Inline text
// links are not buttons and don't use this. variant="outline" (an ink outline on
// a transparent background) is for a secondary choice shown beside a green
// button at equal size, e.g. the cookie banner's Reject. variant="outline-dark" (a white outline
// with white text) is the same secondary style for navy sections.

type Size = "default" | "form" | "small";
type Variant = "solid" | "outline" | "outline-dark";

interface CommonProps {
  children: ReactNode;
  className?: string;
  // Thin ArrowRight on the right, nudging 2px on hover.
  arrow?: boolean;
  // "default" is 48px tall; "form" is the 56px full-width form submit; "small" is
  // 40px with 14px text. Min heights, so a long label can wrap on narrow screens
  // instead of overflowing.
  size?: Size;
  variant?: Variant;
}

type LinkButtonProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & { href: string };

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
    // Shows a spinner before the (caller-supplied) loading text, e.g. "Sending…".
    loading?: boolean;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const SIZE_CLASSES: Record<Size, string> = {
  default: "min-h-12 px-5 py-2 sm:px-7 text-body",
  form: "min-h-14 w-full px-5 py-2 sm:px-7 text-body",
  small: "min-h-10 px-5 py-1.5 text-[14px]",
};

const VARIANT_CLASSES: Record<Variant, string> = {
  // The action tokens (globals.css): the accent with on-accent text and a white hover with ink text on
  // the schools side; mint with plum text and a darker mint hover in the Families palette.
  solid: [
    "border-transparent bg-action text-on-action",
    "not-disabled:hover:border-ink/15 not-disabled:hover:bg-action-hover not-disabled:hover:text-on-action-hover not-disabled:hover:shadow-[0_4px_14px_color-mix(in_srgb,var(--color-ink)_10%,transparent)]",
    "not-disabled:active:bg-action-hover/90",
  ].join(" "),
  // The secondary token: ink on the schools side, violet in the Families palette.
  outline: "border-secondary bg-transparent text-secondary not-disabled:hover:bg-secondary/[0.05] not-disabled:active:bg-secondary/10",
  "outline-dark": [
    "border-white/60 bg-transparent text-white focus-visible:ring-offset-ink",
    "not-disabled:hover:border-white not-disabled:hover:bg-white/10 not-disabled:active:bg-white/15",
  ].join(" "),
};

// For a solid button that should turn a darker green on hover instead of white.
export const DARKER_HOVER =
  "not-disabled:hover:border-transparent! not-disabled:hover:bg-[#1CBB89]! not-disabled:hover:shadow-none! not-disabled:active:bg-[#19A97B]!";

export function buttonClasses(size: Size = "default", className = "", variant: Variant = "solid") {
  return [
    "group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border text-center font-medium",
    "transition-[background-color,border-color,box-shadow] duration-150 motion-reduce:transition-none",
    VARIANT_CLASSES[variant],
    "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent/40 focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-50",
    SIZE_CLASSES[size],
    className,
  ].join(" ");
}

function Arrow() {
  return (
    <ArrowRight
      className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-disabled:translate-x-0 motion-reduce:transition-none"
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}

export default function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { children, className, arrow = false, size, variant, href, ...rest } = props;
    const classes = buttonClasses(size, className, variant);
    // Plain <a> for downloads, external and non-page links; next/link for site pages.
    const usePlainAnchor = rest.download !== undefined || /^(https?:|mailto:|tel:|#)/.test(href);
    const content = (
      <>
        {children}
        {arrow && <Arrow />}
      </>
    );
    return usePlainAnchor ? (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    ) : (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  const { children, className, arrow = false, size, variant, loading = false, type = "button", ...rest } = props;
  return (
    <button type={type} aria-busy={loading || undefined} className={buttonClasses(size, className, variant)} {...rest}>
      {loading && (
        <Loader2 className="h-5 w-5 shrink-0 animate-spin motion-reduce:animate-none" strokeWidth={1.5} aria-hidden="true" />
      )}
      {children}
      {arrow && !loading && <Arrow />}
    </button>
  );
}

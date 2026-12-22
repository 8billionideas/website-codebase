// Placeholder copy on the draft families pages, shown as "[TO CONFIRM: …]" on a dashed violet tint so it
// can't be mistaken for approved copy. Never publish a page with one on it.
export default function ParentToConfirm({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p
      className={`max-w-[640px] rounded-lg border border-dashed border-accent bg-accent/[0.06] px-4 py-3 text-[15px] leading-[1.6] text-ink ${className}`}
    >
      [TO CONFIRM: {children}]
    </p>
  );
}

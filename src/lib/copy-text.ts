// Copies text to the clipboard. Without the Clipboard API (older browsers, or permission refused) it
// selects the text on the page, in element, so it can be copied by hand, and tries the browser's own
// copy command. For text that isn't on the page, element is null: the browser's copy command then uses a
// hidden copy of it, removed straight after. Resolves to whether the text was copied.
export async function copyText(text: string, element: HTMLElement | null): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const selection = window.getSelection();
    if (!selection) return false;
    const source = element ?? document.body.appendChild(document.createElement("span"));
    if (!element) {
      source.textContent = text;
      source.style.cssText = "position:fixed;top:0;opacity:0";
    }
    const range = document.createRange();
    range.selectNodeContents(source);
    selection.removeAllRanges();
    selection.addRange(range);
    const ok = document.execCommand("copy");
    if (!element) source.remove();
    return ok;
  }
}

// Copies text to the clipboard. Without the Clipboard API (older browsers, or permission refused) it
// selects the text on the page, in element, so it can be copied by hand, and tries the browser's own
// copy command. Resolves to whether the text was copied.
export async function copyText(text: string, element: HTMLElement | null): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const selection = window.getSelection();
    if (!element || !selection) return false;
    const range = document.createRange();
    range.selectNodeContents(element);
    selection.removeAllRanges();
    selection.addRange(range);
    return document.execCommand("copy");
  }
}

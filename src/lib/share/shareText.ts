// Shares text or a link through the system sheet. Without one, it copies to the clipboard.
// It makes no network request.

export type ShareOutcome = "shared" | "copied" | "cancelled";

async function copy(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch { /* fall through to the old way */ }
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.cssText = "position:fixed;opacity:0;top:0;left:0";
  document.body.append(el);
  el.select();
  const ok = document.execCommand("copy");
  el.remove();
  if (!ok) throw new Error("Copy failed.");
}

export async function shareOrCopy(payload: { text?: string; url?: string }): Promise<ShareOutcome> {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share(payload);
      return "shared";
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return "cancelled";
    }
  }
  await copy(payload.url ?? payload.text ?? "");
  return "copied";
}

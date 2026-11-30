import type { MouseEvent } from "react";

/**
 * Many desktops have no default mail app, so a mailto link does nothing there.
 * With a mouse, open Gmail compose instead; on touch devices keep mailto.
 * Links that are not mailto are left alone.
 */
export function openMail(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute("href") ?? "";
  if (!href.startsWith("mailto:") || !window.matchMedia("(pointer: fine)").matches) return;
  e.preventDefault();
  const to = encodeURIComponent(href.slice("mailto:".length));
  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${to}`, "_blank", "noopener,noreferrer");
}

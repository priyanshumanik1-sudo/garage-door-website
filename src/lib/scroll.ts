/** Scrolls to a section and keeps the address in step. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView();
  window.history.replaceState(window.history.state, "", `#${id}`);
}

/** Use when a dialog or menu is closing: its scroll lock has to lift first. */
export function scrollToSectionAfterClose(id: string) {
  window.setTimeout(() => scrollToSection(id), 320);
}

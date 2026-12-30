/**
 * True when a Radix "outside" event started on a toast. Dialogs and side
 * panels ignore those, so pressing a toast's button (Undo) doesn't close
 * the dialog under it.
 */
export const isToastEvent = (event: Event) =>
  event.target instanceof Element &&
  event.target.closest("[data-sonner-toaster]") !== null;

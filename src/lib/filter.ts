/** Pill filters: buttons with data-f show grid items whose data-k matches. */
document.addEventListener("astro:page-load", () => {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-filters] button")];
  for (const b of buttons)
    b.addEventListener("click", () => {
      for (const x of buttons) x.setAttribute("aria-pressed", String(x === b));
      for (const li of document.querySelectorAll<HTMLElement>("[data-k]")) li.hidden = !!b.dataset.f && li.dataset.k !== b.dataset.f;
      // The blog also offers the Telegram channel that fits the chosen section.
      for (const a of document.querySelectorAll<HTMLElement>("[data-channel]")) a.hidden = !!b.dataset.f && a.dataset.channel !== (b.dataset.f === "code" ? "code" : "thoughts");
    });
});

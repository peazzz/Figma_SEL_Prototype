// Capture also reaches scroll containers mounted in dialog portals.
export function installScrollbars() {
  const active = new Map<HTMLElement, { animation: Animation; timer?: number }>();
  function onScroll(event: Event) {
    const element = event.target === document ? document.scrollingElement : event.target;
    if (!(element instanceof HTMLElement)) return;
    let state = active.get(element);
    if (!state) {
      const animation = element.animate([
        { "--sel-scroll-thumb": "transparent" },
        { "--sel-scroll-thumb": "#9aada1" },
      ], { duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 220, fill: "both" });
      state = { animation };
      active.set(element, state);
    }
    const { animation } = state;
    if (animation.playbackRate < 0) animation.reverse();
    clearTimeout(state.timer);
    state.timer = window.setTimeout(() => {
      animation.reverse();
      animation.onfinish = () => {
        if (animation.playbackRate > 0) return;
        animation.cancel();
        active.delete(element);
      };
    }, 700);
  }
  document.addEventListener("scroll", onScroll, true);
  return () => {
    document.removeEventListener("scroll", onScroll, true);
    for (const { animation, timer } of active.values()) { clearTimeout(timer); animation.cancel(); }
    active.clear();
  };
}

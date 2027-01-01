export const OVERTURE_END = "elysea:overture-end";

/* *
 * Runs before the page is painted, so the opening screen never flashes in
 * late and Skip works before React has loaded. The screen stays hidden
 * without JavaScript, with reduced motion, and after the first page of a
 * browser session.
 */
export const OVERTURE_SCRIPT = `(function () {
    var HOLD = 1050, LEAVE = 500, KEY = "elysea-overture";
    var root = document.documentElement;
    try {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (sessionStorage.getItem(KEY)) return;
        sessionStorage.setItem(KEY, "1");
    } catch (error) {
        return;
    }
    root.setAttribute("data-overture", "play");
    var timer = setTimeout(leave, HOLD);
    function leave() {
        clearTimeout(timer);
        document.removeEventListener("click", onClick);
        document.removeEventListener("keydown", onKey);
        document.removeEventListener("focusin", onFocus);
        root.setAttribute("data-overture", "leave");
        setTimeout(function () {
            root.removeAttribute("data-overture");
            dispatchEvent(new Event("${OVERTURE_END}"));
        }, LEAVE);
    }
    function onClick(event) {
        if (event.target.closest("[data-overture-skip]")) leave();
    }
    function onKey(event) {
        if (event.key === "Escape") leave();
    }
    function onFocus(event) {
        if (!event.target.closest("#overture")) leave();
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
})();`;

import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Lightweight smooth-scroll controller replacing gsap-trial ScrollSmoother. */
export class SmoothController {
  scrollTop(y: number) {
    window.scrollTo({ top: y, behavior: "auto" });
  }

  paused(isPaused: boolean) {
    const overflowValue = isPaused ? "hidden" : "auto";
    document.documentElement.style.overflowY = overflowValue;
    document.body.style.overflowY = overflowValue;
  }

  scrollTo(target: string | number | null, smooth = true) {
    if (typeof target === "number") {
      window.scrollTo({
        top: target,
        behavior: smooth ? "smooth" : "auto",
      });
      return;
    }
    if (!target) return;

    if (target === "#work") {
      const workEl = document.querySelector("#work");
      const pinSpacer = workEl?.parentElement?.classList.contains("pin-spacer")
        ? workEl.parentElement
        : workEl;
      const workTrigger = ScrollTrigger.getById("work");
      const targetTop = pinSpacer
        ? pinSpacer.getBoundingClientRect().top + window.scrollY
        : workTrigger?.start;
      if (typeof targetTop === "number") {
        window.scrollTo({
          top: Math.floor(targetTop),
          behavior: smooth ? "smooth" : "auto",
        });
        return;
      }
    }

    const el = document.querySelector(target);
    if (!el) return;

    const anchorTarget = el.parentElement?.classList.contains("pin-spacer")
      ? el.parentElement
      : el;
    const top = anchorTarget.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top,
      behavior: smooth ? "smooth" : "auto",
    });
  }
}

export function createSmoother(): SmoothController {
  return new SmoothController();
}

export function refreshSmoother() {
  ScrollTrigger.refresh(true);
}

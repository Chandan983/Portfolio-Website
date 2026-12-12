import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface TextSplitterOptions {
  type?: string;
  linesClass?: string;
}

/** Splits DOM text into char/word spans while preserving nested tags like <br> and <span>. */
export class TextSplitter {
  chars: HTMLElement[] = [];
  words: HTMLElement[] = [];
  private originals: Array<{ el: HTMLElement; html: string }> = [];

  constructor(
    targets: string | string[] | HTMLElement | HTMLElement[],
    options: TextSplitterOptions = {}
  ) {
    const elements = this.resolveTargets(targets);
    const type = options.type ?? "chars,words";
    const splitChars = type.includes("chars");
    const splitWords = type.includes("words");
    const linesClass = options.linesClass;

    for (const el of elements) {
      this.originals.push({ el, html: el.innerHTML });
      if (linesClass === "split-h2") {
        el.classList.add("split-h2");
      }
      this.processElement(el, splitChars, splitWords, linesClass);
    }
  }

  private resolveTargets(
    targets: string | string[] | HTMLElement | HTMLElement[]
  ): HTMLElement[] {
    if (typeof targets === "string") {
      return Array.from(document.querySelectorAll<HTMLElement>(targets));
    }
    if (Array.isArray(targets)) {
      const result: HTMLElement[] = [];
      for (const item of targets) {
        if (typeof item === "string") {
          result.push(
            ...Array.from(document.querySelectorAll<HTMLElement>(item))
          );
        } else {
          result.push(item);
        }
      }
      return result;
    }
    return [targets];
  }

  private processElement(
    root: HTMLElement,
    splitChars: boolean,
    splitWords: boolean,
    linesClass?: string
  ) {
    const walk = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent ?? "";
        if (!text.trim()) return;

        const frag = document.createDocumentFragment();
        const tokens = text.split(/(\s+)/);

        for (const token of tokens) {
          if (!token) continue;
          if (/^\s+$/.test(token)) {
            frag.appendChild(document.createTextNode(" "));
            continue;
          }

          if (splitWords && !splitChars) {
            const clip = document.createElement("span");
            if (linesClass) {
              clip.className = linesClass;
            }
            clip.style.display = "inline-block";
            clip.style.verticalAlign = "bottom";

            const wordSpan = document.createElement("span");
            wordSpan.style.display = "inline-block";
            wordSpan.textContent = token;
            this.words.push(wordSpan);

            clip.appendChild(wordSpan);
            frag.appendChild(clip);
          } else if (splitChars) {
            const wordWrap = document.createElement("span");
            wordWrap.style.display = "inline-block";
            wordWrap.style.whiteSpace = "nowrap";

            for (const ch of token) {
              const charSpan = document.createElement("span");
              charSpan.style.display = "inline-block";
              charSpan.textContent = ch;
              this.chars.push(charSpan);
              wordWrap.appendChild(charSpan);
            }
            this.words.push(wordWrap);
            frag.appendChild(wordWrap);
          }
        }

        node.parentNode?.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const children = Array.from(node.childNodes);
        for (const child of children) {
          walk(child);
        }
      }
    };

    walk(root);
  }

  revert() {
    for (const item of this.originals) {
      item.el.innerHTML = item.html;
    }
    this.chars = [];
    this.words = [];
    this.originals = [];
  }
}

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: TextSplitter;
}

let isRefreshBound = false;

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.innerWidth < 900) return;
  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    if (para.anim) {
      para.anim.progress(1).kill();
      para.split?.revert();
    }

    para.split = new TextSplitter(para, {
      type: "words",
      linesClass: "split-line",
    });

    para.anim = gsap.fromTo(
      para.split.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
  });

  titles.forEach((title: ParaElement) => {
    if (title.anim) {
      title.anim.progress(1).kill();
      title.split?.revert();
    }
    title.split = new TextSplitter(title, {
      type: "chars",
      linesClass: "split-line",
    });
    title.anim = gsap.fromTo(
      title.split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });

  if (!isRefreshBound) {
    isRefreshBound = true;
    ScrollTrigger.addEventListener("refresh", setSplitText);
  }
}

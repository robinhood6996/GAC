"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { IconName } from "@/lib/types";
import { Icon } from "./Icon";

const SHRINK = 0.05; // how much a card shrinks for every card stacked over it

/*
 * Process: a scroll-linked stacking deck.
 * Every card is sticky at a slightly lower offset, so the next card slides up over the previous one,
 * and on desktop covered cards shrink with the scroll (written straight to the DOM in a rAF, no React render per frame).
 * Desktop pairs the deck with a sticky step list; phones get a sticky numbered stepper above it.
 * Where stacking is off (short screens) the cards are a plain list, and the script stands down.
 */

/** Scroll offsets, relative to the deck's top, at which each card settles onto the stack. */
function settlePoints(deck: HTMLElement) {
  const slots = Array.from(deck.children) as HTMLElement[];
  const gap = parseFloat(getComputedStyle(deck).rowGap) || 0;
  let natural = 0;
  return slots.map((slot) => {
    const stick = parseFloat(getComputedStyle(slot).top) || 0; // offsetTop is unusable: it includes the sticky shift
    const at = natural - stick;
    natural += slot.offsetHeight + gap;
    return at;
  });
}

export type ProcessStep = { title: string; icon: IconName; spot: IconName; body: string; items: string[]; image?: string };
export type ProcessHead = { eyebrow: string; titleLead: string; titleMiddle: string; titleAccent: string; lead: string };

export function ProcessDeck({ steps, head }: { steps: ProcessStep[]; head: ProcessHead }) {
  const n = steps.length;
  const [active, setActive] = useState(0);
  const [stacked, setStacked] = useState(true);
  const deckRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;
    let last = -1;
    let at: number[] = [];
    let stacking = false;
    let target = 0; // where the scroll says the deck is, in "cards settled"
    let shown = -1; // what is drawn; eases towards target so wheel steps glide instead of jump
    let prev = 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    /* Phones stack with CSS sticky alone. Script-written transforms on sticky cards fall a frame behind the
       browser's own touch scrolling there (worst on iOS Safari), and the cards visibly shake. */
    const phone = window.matchMedia("(max-width: 63.99rem)");
    const flat = () => still.matches || phone.matches;

    const slots = () => Array.from(deckRef.current?.children ?? []) as HTMLElement[];

    /* Layout reads happen only here (mount, resize), never per frame. */
    const measure = () => {
      const deck = deckRef.current;
      if (!deck) return;
      const list = slots();
      stacking = !!list[0] && getComputedStyle(list[0]).position === "sticky";
      setStacked(stacking);
      if (!stacking) {
        list.forEach((s) => { const c = s.firstElementChild as HTMLElement; c.style.transform = ""; c.style.removeProperty("--cover"); });
        return;
      }
      at = settlePoints(deck);
    };

    const progress = () => {
      const deck = deckRef.current;
      if (!deck || !at.length) return 0;
      const scrolled = -deck.getBoundingClientRect().top;
      let p = 0;
      for (let i = 0; i < n - 1; i++) {
        if (scrolled >= at[i + 1]) p = i + 1;
        else { p = i + Math.max(0, (scrolled - at[i]) / (at[i + 1] - at[i])); break; }
      }
      return Math.min(Math.max(p, 0), n - 1);
    };

    const draw = (p: number) => {
      slots().forEach((slot, i) => {
        const card = slot.firstElementChild as HTMLElement;
        const cover = Math.min(Math.max(p - i, 0), n - 1 - i);
        if (flat()) { card.style.transform = ""; card.style.removeProperty("--cover"); return; }
        card.style.transform = cover > 0.0005 ? `scale(${(1 - cover * SHRINK).toFixed(4)})` : "";
        card.style.setProperty("--cover", Math.min(cover, 1).toFixed(3));
      });
      if (railRef.current) railRef.current.style.transform = `scaleY(${p / (n - 1)})`;
      if (lineRef.current) lineRef.current.style.transform = `scaleX(${p / (n - 1)})`;
    };

    const frame = (t: number) => {
      raf = 0;
      if (!stacking) return;
      const dt = prev ? Math.min(t - prev, 64) : 16.7;
      prev = t;
      if (shown < 0 || flat()) shown = target;
      else shown += (target - shown) * (1 - Math.pow(1 - 0.16, dt / 16.7)); // frame-rate independent ease
      if (Math.abs(target - shown) < 0.0008) shown = target;
      draw(shown);
      if (shown !== target) raf = requestAnimationFrame(frame);
      else prev = 0;
    };

    const onScroll = () => {
      if (!stacking) return;
      target = progress();
      const a = Math.min(Math.round(target), n - 1);
      if (a !== last) { last = a; setActive(a); }
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onResize = () => { measure(); onScroll(); };

    onResize();
    const ro = new ResizeObserver(onResize);
    if (deckRef.current) ro.observe(deckRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [n]);

  /* While stacking, scroll so the chosen card has just settled on top; otherwise the #step link jumps as usual. */
  const goTo = (i: number) => (e: React.MouseEvent) => {
    const deck = deckRef.current;
    const slot = deck?.children[i] as HTMLElement | undefined;
    if (!deck || !slot || getComputedStyle(slot).position !== "sticky") return;
    e.preventDefault();
    const top = deck.getBoundingClientRect().top + window.scrollY + settlePoints(deck)[i] + 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="process" aria-labelledby="process-title" className="section proc">
      <div aria-hidden className="proc__wave proc__wave--l" />
      <div aria-hidden className="proc__wave proc__wave--r" />

      <div className="container grid12 process">
        <div className="process__side">
          <div className="head-block">
            <span className="svc__eyebrow"><Icon name="cap" size={18} />{head.eyebrow}</span>
            <h2 id="process-title">
              {head.titleLead} <span className="proc__line">{head.titleMiddle} <span className="svc__accent proc__accent">{head.titleAccent}</span></span>
            </h2>
            <p className="lead">{head.lead}</p>
          </div>

          {/* Desktop: the step list, numbered on a rail. */}
          <nav className="process__index" aria-label="Process steps">
            <span aria-hidden className="process__rail"><i ref={railRef} /></span>
            <ol>
              {steps.map((s, i) => (
                <li key={s.title} data-on={i <= active ? "" : undefined}>
                  <a href={`#step-${i + 1}`} aria-current={i === active ? "step" : undefined} onClick={goTo(i)}>
                    <b className="process__num">{i + 1}</b>
                    <span className="process__pill"><Icon name={s.icon} size={22} />{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* Phone: a sticky numbered stepper. */}
        <nav className="process__stepper" aria-label="Process steps">
          <span aria-hidden className="process__line"><i ref={lineRef} /></span>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} data-on={i <= active ? "" : undefined}>
                <a href={`#step-${i + 1}`} aria-current={i === active ? "step" : undefined} aria-label={`Step ${i + 1}: ${s.title}`} onClick={goTo(i)}>
                  {i + 1}
                </a>
              </li>
            ))}
          </ol>
          <p aria-hidden className="process__now">{steps[active].title}</p>
        </nav>

        <ol ref={deckRef} className="deck">
          {steps.map((s, i) => (
            <li key={s.title} id={`step-${i + 1}`} className="deck__slot" style={{ ["--i" as string]: i } as React.CSSProperties}>
              <article className="step-card" data-seen={!stacked || i <= active ? "" : undefined}>
                <div className="step-card__media">
                  <span className="step-card__brand">
                    <span className="step-card__logo"><Image src="/gac-logo.jpg" alt="" width={30} height={30} /></span>
                    GAC
                  </span>
                  <span aria-hidden className="step-card__icon"><Icon name={s.icon} size={38} /></span>
                  <span aria-hidden className="step-card__num">{String(i + 1).padStart(2, "0")}</span>
                  <svg aria-hidden className="step-card__wave" viewBox="0 0 400 48" preserveAspectRatio="none">
                    <path className="step-card__wave-back" d="M0 22 C 90 2, 170 4, 250 18 S 360 40, 400 26 V48 H0 Z" />
                    <path className="step-card__wave-front" d="M0 34 C 100 14, 190 20, 270 30 S 370 44, 400 36 V48 H0 Z" />
                  </svg>
                </div>
                <div className="step-card__body">
                  <div className="step-card__meta">
                    <span className="step-card__step">Step {i + 1} of {n}</span>
                    <span aria-hidden className="step-card__dots">
                      {steps.map((_, k) => <i key={k} data-on={k <= i ? "" : undefined} />)}
                    </span>
                  </div>
                  <div className="step-card__main">
                    <div className="step-card__text">
                      <h3>{s.title}</h3>
                      <p>{s.body}</p>
                      <ul className="step-card__ticks">
                        {s.items.map((it, k) => (
                          <li key={it} style={{ ["--k" as string]: k } as React.CSSProperties}>
                            <span className="step-card__check"><Icon name="check" size={14} /></span>{it}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div aria-hidden className={`step-card__spot ${s.image ? "step-card__spot--photo" : ""}`}>
                      {s.image ? (
                        <Image src={s.image} alt="" fill sizes="200px" style={{ objectFit: "cover" }} />
                      ) : (
                        <>
                          <span className="step-card__spot-tile"><Icon name={s.spot} size={44} /></span>
                          <span className="step-card__spot-badge"><Icon name="check" size={16} /></span>
                          <span className="step-card__spot-base" />
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

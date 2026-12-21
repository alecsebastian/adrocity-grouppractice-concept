"use client";
import { useId, useState } from "react";
import { faq } from "@/content/faq";
import { practice } from "@/content/practice";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";

export function Faq() {
  const id = useId();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="section scroll-mt-[var(--header-h-compact)]">
      <div className="stage">
        {/* Two columns on wide screens (inspo: Stillness): the title stays in view while the answers scroll. */}
        <div className="grid gap-y-s8 lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
        <SectionHead
          className="lg:sticky lg:top-[calc(var(--header-h)+var(--spacing-s6))] lg:col-span-5 lg:mx-0 lg:items-start lg:self-start lg:text-left"
          eyebrow="Questions"
          id="faq-title"
          title={<>Questions people ask <span className="voice">before the first call.</span></>}
          lede={<>Something else on your mind? Call <a className="link t-num" href={practice.phoneHref}>{practice.phone}</a>. Asking a question does not sign you up for anything.</>}
        />
        <div className="mx-auto w-full max-w-[52rem] lg:col-span-7 lg:col-start-6">
          <div>
            <ul className="grid gap-s2">
              {faq.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q} className={`card !rounded-[var(--radius-md)] px-s5 transition-[border-color,box-shadow] duration-[var(--t-state)] md:px-s6 ${isOpen ? "border-line-strong/50 shadow-float" : ""}`}>
                    <h3>
                      <button
                        type="button"
                        id={`${id}-q${i}`}
                        aria-expanded={isOpen}
                        aria-controls={`${id}-a${i}`}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="group flex min-h-[4.5rem] w-full items-center justify-between gap-s5 py-s4 text-left font-display text-[length:var(--fs-h3)] leading-snug font-[440]"
                      >
                        <span className="decoration-1 underline-offset-[0.2em] group-hover:underline">{f.q}</span>
                        <span aria-hidden className={`grid size-[2.25rem] shrink-0 place-items-center rounded-full transition-colors duration-[var(--t-state)] ${isOpen ? "bg-accent" : "bg-surface"}`}>
                          <Icon name={isOpen ? "minus" : "plus"} className="size-[1rem]" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`${id}-a${i}`}
                      role="region"
                      aria-labelledby={`${id}-q${i}`}
                      className={`grid transition-[grid-template-rows] duration-[var(--t-state)] ease-[var(--ease-glide)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      hidden={!isOpen}
                    >
                      <div className="overflow-hidden">
                        <p className="t-body muted max-w-[62ch] pb-s6 pr-s4 text-pretty md:pr-s8">{f.a}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

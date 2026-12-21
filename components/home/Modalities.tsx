import Link from "next/link";
import { groups } from "@/content/practice";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { Art, type ArtName } from "@/components/ui/Art";
import { Icon } from "@/components/ui/Icon";
import { RowNav } from "@/components/ui/RowNav";

type Mod = { art: ArtName; name: string; who: string; title: React.ReactNode; body: string; extra?: React.ReactNode };

const mods: Mod[] = [
  {
    art: "mod-trauma",
    name: "Trauma and EMDR",
    who: "Maya, Ren",
    title: <>Back <span className="voice">and</span> forth.</>,
    body: "You hold a hard memory in mind briefly while following a gentle left-right rhythm. Over sessions, many people find it loses its charge. You do not have to describe it in detail.",
    extra: (
      <>
        <Link href="/services/trauma-and-emdr/" className="glass mt-s4 inline-flex min-h-tap items-center gap-s2 self-start rounded-pill px-s4 t-small hover:bg-white/24">
          How EMDR works here <Icon name="arrow" className="size-[1rem]" />
        </Link>
      </>
    ),
  },
  {
    art: "mod-cbt",
    name: "CBT and ACT",
    who: "Daniel, Ellen, Jonah",
    title: <>Test the thought, <span className="voice">not yourself.</span></>,
    body: "Practical and structured. Notice the thoughts that run the show, check them against what actually happens, and do what matters anyway.",
  },
  {
    art: "mod-couples",
    name: "Couples",
    who: "Hannah, Sofia",
    title: <>Slow the argument <span className="voice">down.</span></>,
    body: "Gottman and EFT. Most couples are not fighting about the dishes. Sessions help each of you hear what the other is asking for.",
  },
  {
    art: "mod-groups",
    name: "Groups",
    who: "Three this season",
    title: <>Not the <span className="voice">only one.</span></>,
    body: groups.map((g) => `${g.name}, ${g.day.replace(/s$/, "")} ${g.time}`).join(" · "),
  },
  {
    art: "mod-teens",
    name: "Teens and families",
    who: "Marcus, Sofia",
    title: <>On their side, <span className="voice">early.</span></>,
    body: "Teens meet on their own most weeks, parents join when it helps, and everyone hears where privacy ends in the first session.",
  },
];

/**
 * The evening band (inspo: the road-trip "Trips you'll love" scene and Stillness's green band).
 * The lit cottage fills the frame; the five approaches float over its dark meadow as a row
 * that scrolls sideways, so the scene stays whole instead of being cut up by a grid.
 */
export function Modalities() {
  return (
    <section id="approaches" data-header-dark data-tone="dark" aria-labelledby="mod-title" className="relative scroll-mt-[4.5rem]">
      <div className="panel bg-forest-deep text-white">
        <Art name="evening" className="scene-img drift" imgClassName="object-[50%_35%]" sizes="100vw" />
        {/* Top wash seats the title over the sky; bottom wash turns the meadow into a floor for the cards. */}
        <div aria-hidden className="scrim bg-[linear-gradient(180deg,rgb(14_16_40/0.35)_0%,transparent_30%,transparent_48%,rgb(12_24_18/0.55)_72%,rgb(12_24_18/0.85)_100%)]" />
        <div aria-hidden className="scrim opacity-[0.07] mix-blend-soft-light" style={{ backgroundImage: "var(--grain)" }} />

        <div className="pt-s9 pb-s6 md:pb-s8 lg:pt-s10">
          <div className="stage">
            <SectionHead
              tone="dark"
              eyebrow="How we work"
              id="mod-title"
              title={<>What the work looks like <span className="voice">in the room.</span></>}
              lede="Therapy approaches have names that tell you very little. Here is what five of them involve, in plain terms."
            />
          </div>

          {/* Room for the cottage to show between the title and the cards. */}
          <div aria-hidden className="h-[clamp(8rem,20vw,22rem)]" />

          <div className="stage flex items-end justify-between gap-s4">
            <p className="t-small text-white/80">Five approaches · scroll sideways</p>
            <RowNav target="mod-row" label="Scroll the approaches" />
          </div>

          <ul
            id="mod-row"
            className="snap-row mt-s4 auto-cols-[min(82vw,21rem)] gap-[var(--bento-gap)] px-[calc(var(--margin)_-_var(--inset))] [scroll-padding-inline:calc(var(--margin)_-_var(--inset))] md:auto-cols-[22rem] lg:auto-cols-[24rem]"
          >
            {mods.map((m, i) => (
              <Reveal
                as="li"
                key={m.name}
                className="card lift enter-settle group flex aspect-[4/5] flex-col justify-end !border-white/14 p-s5 text-white md:p-s6"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <Art name={m.art} className="scene-img" imgClassName="transition-transform duration-[1200ms] ease-[var(--ease-settle)] group-hover:scale-[1.04]" sizes="(min-width: 64rem) 24rem, (min-width: 48rem) 22rem, 82vw" />
                <div aria-hidden className="scrim bg-[linear-gradient(180deg,rgb(10_16_14/0.08)_0%,rgb(10_16_14/0.2)_32%,rgb(10_16_14/0.62)_55%,rgb(10_16_14/0.86)_100%)]" />
                <p className="glass absolute left-s4 top-s4 rounded-pill px-s3 py-s1 t-small md:left-s5 md:top-s5">
                  <span className="font-[560]">{m.name}</span> <span className="text-white/75">· {m.who}</span>
                </p>
                <h3 className="t-h2 on-image">{m.title}</h3>
                <p className="t-small mt-s3 text-white/85 text-pretty">{m.body}</p>
                {m.extra ? <div className="flex flex-col">{m.extra}</div> : null}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

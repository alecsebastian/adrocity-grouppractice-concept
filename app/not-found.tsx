import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="stage flex min-h-[80svh] flex-col justify-center pt-[var(--header-h)]">
      <p className="t-label muted">Page not found</p>
      <h1 className="t-display mt-s4 max-w-[16ch]">This room is <span className="voice">empty.</span></h1>
      <p className="t-body-l muted mt-s5 max-w-[40ch]">The page may have moved. Everything you need is a step away.</p>
      <div className="mt-s7 flex flex-wrap gap-s3">
        <ButtonLink href="/" icon="arrow">Back to home</ButtonLink>
        <ButtonLink href="/team/" variant="secondary">Meet the team</ButtonLink>
      </div>
    </section>
  );
}

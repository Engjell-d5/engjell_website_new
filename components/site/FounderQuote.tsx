import { FOUNDER_QUOTE } from '@/lib/proof';

/** The signed founder quote, on its own after the ring story (Edition 05: not on the pattern). Home and Story. */
export default function FounderQuote() {
  return (
    <section className="sec-paper" aria-label="Founder quote">
      <div className="wrap py-major">
        <blockquote className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
          <span aria-hidden="true" className="num text-[clamp(120px,14vw,220px)] leading-[0.7] !text-forest lg:col-span-2">
            “
          </span>
          <div className="flex flex-col gap-8 lg:col-span-10">
            <p className="max-w-[1100px] text-[clamp(32px,4.4vw,64px)] font-medium leading-[1.12] tracking-[-0.025em] text-ink">
              {FOUNDER_QUOTE}
            </p>
            <footer className="flex flex-col gap-1">
              <span className="text-[17px] font-semibold text-ink">Engjell Rraklli</span>
              <span className="text-[15px] text-warm-muted">Founder of division5</span>
            </footer>
          </div>
        </blockquote>
      </div>
    </section>
  );
}

/* ==========================================================================
   Social Proof Section — SyncFlow Landing Page
   
   An honest social proof section that avoids fake testimonials or inflated
   user counts. Instead, it uses transparent, compelling copy that builds
   trust through authenticity.
   
   Key design choice: "2.5 hours per week" is highlighted in the brand
   accent color to draw the eye to the concrete benefit.
   ========================================================================== */

export default function SocialProof() {
  return (
    <section className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        {/* Decorative quotation marks — visual anchor for the statement */}
        <div
          className="
            mb-6 text-6xl font-serif leading-none
            text-slate-200 dark:text-slate-800
          "
          aria-hidden="true"
        >
          &ldquo;
        </div>

        {/* The honest social proof statement */}
        <p
          className="
            text-xl leading-relaxed sm:text-2xl
            text-slate-700 dark:text-slate-300
          "
        >
          We don&apos;t have 10,000 enterprise clients. Yet.
          <br className="hidden sm:block" />
          {" "}But the 42 teams using SyncFlow right now save an average of{" "}
          <span className="font-semibold text-brand dark:text-blue-400">
            2.5 hours per week
          </span>{" "}
          on meetings. We&apos;d love for you to be next.
        </p>

        {/* Horizontal rule — subtle visual separator */}
        <div
          className="
            mx-auto mt-10 h-px w-16
            bg-slate-200 dark:bg-slate-800
          "
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

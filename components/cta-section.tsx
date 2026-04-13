import { MotionWrapper } from "@/components/motion-wrapper";

export function CTASection() {
  return (
    <section className="py-40 px-8 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-[#8ff5ff]/5 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <MotionWrapper>
          <h2 className="font-heading text-5xl md:text-7xl font-extrabold tracking-tighter mb-8 leading-none text-white">
            Start Automating Your <br />
            Equity Today.
          </h2>
        </MotionWrapper>

        <MotionWrapper delay={0.1}>
          <p className="text-[#adaaab] text-xl mb-12 max-w-2xl mx-auto">
            Join institutional players using EquiSynth to strip complexity from
            execution. The first 100 trades are on us.
          </p>
        </MotionWrapper>

        <MotionWrapper delay={0.2}>
          <button className="px-12 py-5 bg-gradient-to-r from-[#8ff5ff] to-[#00eefc] text-[#005d63] rounded-md font-heading font-extrabold text-xl shadow-[0_0_60px_rgba(143,245,255,0.3)] hover:brightness-110 transition-all active:scale-[0.98]">
            Get Started for Free
          </button>
        </MotionWrapper>
      </div>

      {/* Background accents */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#8ff5ff]/10 blur-[120px] rounded-full"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-[#c8ffed]/10 blur-[120px] rounded-full"
        aria-hidden="true"
      />
    </section>
  );
}

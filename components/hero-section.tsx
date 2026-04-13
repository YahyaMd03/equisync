import { CommandCenter } from "@/components/command-center";
import { MotionWrapper } from "@/components/motion-wrapper";

export function HeroSection() {
  return (
    <main className="relative min-h-screen pt-24 flex flex-col items-center justify-center overflow-hidden bg-grid">
      {/* Cinematic Background Elements */}
      <div
        className="glow-orb w-[600px] h-[600px] bg-[#8ff5ff] top-[-10%] left-[-10%]"
        aria-hidden="true"
      />
      <div
        className="glow-orb w-[500px] h-[500px] bg-[#c8ffed] bottom-[-10%] right-[-5%]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0e0e0f] via-transparent to-[#0e0e0f]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl px-8 flex flex-col items-center">
        {/* Value Prop */}
        <div className="text-center mb-16 max-w-3xl">
          <MotionWrapper delay={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#201f21]/50 border border-[#484849]/20 mb-6 backdrop-blur-md">
              <span
                className="w-2 h-2 rounded-full bg-[#8ff5ff] animate-pulse"
                aria-hidden="true"
              />
              <span className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-[#8ff5ff]">
                v4.2 Alpha: Institutional Tier
              </span>
            </div>
          </MotionWrapper>

          <MotionWrapper delay={0.1}>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-6">
              Execution at the <br />
              <span className="text-gradient">Speed of Thought.</span>
            </h1>
          </MotionWrapper>

          <MotionWrapper delay={0.2}>
            <p className="text-[#adaaab] text-lg md:text-xl font-medium max-w-xl mx-auto opacity-80">
              The world&apos;s first natural language interface for
              institutional equity workflows.
            </p>
          </MotionWrapper>
        </div>

        {/* Interactive Visual */}
        <MotionWrapper delay={0.3} className="w-full flex justify-center">
          <CommandCenter />
        </MotionWrapper>

        {/* CTA Section */}
        <MotionWrapper delay={0.4}>
          <div className="mt-16 flex flex-col items-center gap-6">
            <button className="px-12 py-5 bg-gradient-to-r from-[#8ff5ff] to-[#00eefc] text-[#005d63] rounded-md font-heading font-extrabold text-xl shadow-[0_0_60px_rgba(143,245,255,0.25)] hover:brightness-110 transition-all active:scale-[0.98] border border-white/10">
              Get Early Access
            </button>
            <div className="flex items-center gap-8 opacity-40 grayscale group hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
                Trusted by
              </span>
              <span className="text-sm font-black tracking-tighter">
                MORGAN STANLEY
              </span>
              <span className="text-sm font-black tracking-tighter">
                GOLDMAN SACHS
              </span>
              <span className="text-sm font-black tracking-tighter">
                JP MORGAN
              </span>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </main>
  );
}

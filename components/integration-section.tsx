import { MotionWrapper } from "@/components/motion-wrapper";

const partners = ["FIDELITY", "SCHWAB", "IBKR", "ALPACA", "E*TRADE"];

export function IntegrationSection() {
  return (
    <section className="py-24 px-8 border-y border-[#484849]/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <MotionWrapper direction="left" className="max-w-md">
          <h4 className="font-heading text-sm font-bold tracking-[0.3em] uppercase text-[#8ff5ff] mb-4">
            Institutional Connectivity
          </h4>
          <p className="text-2xl font-heading font-bold">
            Seamless integration with the world&apos;s leading liquidity
            providers and communications stacks.
          </p>
        </MotionWrapper>

        <MotionWrapper direction="right">
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {partners.map((name) => (
              <div
                key={name}
                className="h-8 flex items-center font-bold tracking-tighter text-2xl"
              >
                {name}
              </div>
            ))}
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}

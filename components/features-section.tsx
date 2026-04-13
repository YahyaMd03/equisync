import {
  Brain,
  GitBranch,
  CheckCircle,
  Network,
  MessageCircle,
  TrendingUp,
  Hash,
} from "lucide-react";
import { MotionWrapper } from "@/components/motion-wrapper";

export function FeaturesSection() {
  return (
    <section className="py-32 px-8 bg-[#131314] border-t border-[#484849]/10">
      <div className="max-w-7xl mx-auto">
        <MotionWrapper>
          <div className="mb-20 text-center md:text-left">
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
              Core Infrastructure
            </h2>
            <p className="text-[#adaaab] max-w-xl">
              Precision-engineered tools for high-stakes equity automation.
            </p>
          </div>
        </MotionWrapper>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Feature 1: Natural Language Queries */}
          <MotionWrapper delay={0.1} className="md:col-span-8">
            <div className="group relative bg-[#1a191b] rounded-xl p-8 border border-[#484849]/10 hover:border-[#8ff5ff]/30 transition-all duration-500 overflow-hidden h-full">
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <Brain className="size-10 text-[#8ff5ff] mb-6" />
                  <h3 className="font-heading text-3xl font-bold mb-4">
                    Natural Language Queries
                  </h3>
                  <p className="text-[#adaaab] text-lg max-w-md">
                    Talk to your portfolio. Use plain English to query holdings,
                    analyze risk exposure, or check P&L across multiple accounts
                    instantly.
                  </p>
                </div>
                <div className="mt-12 flex gap-4 overflow-hidden opacity-40 group-hover:opacity-100 transition-all">
                  <div className="bg-[#262627] px-4 py-2 rounded text-xs font-mono">
                    &quot;Show exposure to AI tech&quot;
                  </div>
                  <div className="bg-[#262627] px-4 py-2 rounded text-xs font-mono">
                    &quot;Calculate weighted average cost&quot;
                  </div>
                </div>
              </div>
              <div
                className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#8ff5ff]/5 to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </MotionWrapper>

          {/* Feature 2: No-Code Agent Builder */}
          <MotionWrapper delay={0.2} className="md:col-span-4">
            <div className="bg-[#1a191b] rounded-xl p-8 border border-[#484849]/10 hover:border-[#8ff5ff]/30 transition-all duration-500 h-full">
              <GitBranch className="size-10 text-[#8ff5ff] mb-6" />
              <h3 className="font-heading text-2xl font-bold mb-4">
                No-Code Agent Builder
              </h3>
              <p className="text-[#adaaab]">
                Drag, drop, and automate. Build institutional-grade workflows
                with Zapier-like simplicity but high-frequency performance.
              </p>
              <div className="mt-8 pt-8 border-t border-[#484849]/10">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="size-4.5 text-[#c8ffed]" />
                    Conditionals &amp; Logic
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="size-4.5 text-[#c8ffed]" />
                    Multi-Step Triggers
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="size-4.5 text-[#c8ffed]" />
                    Risk Overrides
                  </li>
                </ul>
              </div>
            </div>
          </MotionWrapper>

          {/* Feature 3: Omnichannel Execution */}
          <MotionWrapper delay={0.3} className="md:col-span-12">
            <div className="group bg-[#1a191b] rounded-xl p-8 border border-[#484849]/10 hover:border-[#8ff5ff]/30 transition-all duration-500 flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1">
                <Network className="size-10 text-[#8ff5ff] mb-6" />
                <h3 className="font-heading text-3xl font-bold mb-4">
                  Omnichannel Execution
                </h3>
                <p className="text-[#adaaab] text-lg">
                  Your broker is wherever you are. Execute trades, confirm
                  alerts, and manage risk via WhatsApp, Slack, or direct API
                  integration without ever opening a terminal.
                </p>
              </div>
              <div className="flex-1 w-full grid grid-cols-3 gap-4">
                <div className="aspect-square bg-[#262627] rounded-lg flex items-center justify-center border border-[#484849]/10">
                  <MessageCircle className="size-10 opacity-60 group-hover:opacity-100 transition-all text-[#8ff5ff]" />
                </div>
                <div className="aspect-square bg-[#262627] rounded-lg flex items-center justify-center border border-[#484849]/10">
                  <TrendingUp className="size-10 opacity-60 group-hover:opacity-100 transition-all text-[#8ff5ff]" />
                </div>
                <div className="aspect-square bg-[#262627] rounded-lg flex items-center justify-center border border-[#484849]/10">
                  <Hash className="size-10 opacity-60 group-hover:opacity-100 transition-all text-[#8ff5ff]" />
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}

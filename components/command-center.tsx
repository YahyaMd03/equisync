"use client";

import { useState } from "react";
import { Terminal, Play, Zap, PlusCircle } from "lucide-react";

const positions = [
  {
    ticker: "NVDA",
    units: "500 Units",
    pnl: "+$1,240.50",
    pnlColor: "text-[#8ff5ff]",
    detail: "Trailing Stop: 112.50",
    opacity: "",
  },
  {
    ticker: "AAPL",
    units: "1,200 Units",
    pnl: "+$412.00",
    pnlColor: "text-[#c8ffed]",
    detail: "Active",
    opacity: "opacity-60",
  },
];

export function CommandCenter() {
  const [command, setCommand] = useState("");

  return (
    <div className="w-full max-w-5xl relative animate-float">
      {/* Glassmorphic Container */}
      <div className="glass-card rounded-2xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
        <div className="grid md:grid-cols-5 h-[400px]">
          {/* Mini Portfolio View */}
          <div className="hidden md:flex md:col-span-2 border-r border-[#484849]/10 p-6 flex-col gap-6 bg-black/30">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#767576]">
                Active Positions
              </h4>
              <span className="text-[10px] text-[#c8ffed]">LIVE</span>
            </div>

            <div className="space-y-3">
              {positions.map((pos) => (
                <div
                  key={pos.ticker}
                  className={`bg-[#1a191b] px-4 py-3 rounded border border-[#484849]/10 flex justify-between items-center group hover:bg-[#201f21] transition-all ${pos.opacity}`}
                >
                  <div>
                    <div className="text-xs font-bold">{pos.ticker}</div>
                    <div className="text-[10px] text-[#767576]">
                      {pos.units}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xs ${pos.pnlColor}`}>{pos.pnl}</div>
                    <div className="text-[10px] text-[#767576]">
                      {pos.detail}
                    </div>
                  </div>
                </div>
              ))}

              <button className="w-full p-4 border border-dashed border-[#484849]/20 rounded-lg flex items-center justify-center gap-2 group cursor-pointer hover:border-[#8ff5ff]/40 transition-all">
                <PlusCircle className="size-4 text-[#767576] group-hover:text-[#8ff5ff]" />
                <span className="text-[10px] text-[#767576] group-hover:text-[#8ff5ff] font-medium uppercase">
                  Queue New Agent
                </span>
              </button>
            </div>
          </div>

          {/* Command Center */}
          <div className="col-span-3 p-8 flex flex-col justify-center gap-8">
            <div>
              <h3 className="font-heading text-2xl font-bold mb-2">
                Command Center
              </h3>
              <p className="text-[#adaaab] text-sm">
                Type an instruction to see EquiSynth in action.
              </p>
            </div>

            {/* Interactive Input */}
            <div className="relative group">
              <div className="absolute inset-0 bg-[#8ff5ff]/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
              <div className="relative flex items-center bg-[#262627] border-2 border-[#484849]/30 group-focus-within:border-[#8ff5ff]/50 rounded-xl p-2 transition-all">
                <Terminal className="size-5 text-[#8ff5ff] ml-3" />
                <input
                  type="text"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  className="bg-transparent border-none focus:outline-none focus:ring-0 w-full px-4 py-3 font-mono text-sm text-white placeholder:text-[#767576]/50"
                  placeholder="Try: 'Buy 100 shares of TSLA if RSI is below 30...'"
                  aria-label="Trading command input"
                />
                <button className="bg-[#8ff5ff] text-[#005d63] px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all">
                  Run <Play className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Real-time Status */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-[#767576] uppercase tracking-wider">
                  Gateway:
                </span>
                <span className="px-2 py-0.5 bg-[#201f21] rounded text-[10px] font-mono text-[#8ff5ff] border border-[#8ff5ff]/20">
                  IBKR_CORE_NY
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-[#767576] uppercase tracking-wider">
                  Latency:
                </span>
                <span className="text-[10px] font-mono text-[#c8ffed]">
                  1.2ms
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Accent */}
      <div
        className="absolute -top-6 -right-6 w-32 h-32 bg-[#8ff5ff]/10 rounded-full border border-[#8ff5ff]/20 backdrop-blur-3xl flex items-center justify-center animate-pulse"
        aria-hidden="true"
      >
        <Zap className="size-10 text-[#8ff5ff]" />
      </div>
    </div>
  );
}

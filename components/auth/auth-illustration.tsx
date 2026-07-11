import * as React from "react";
import { ShieldCheck, Command, Layers, Sparkles } from "lucide-react";

export function AuthIllustration() {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(39,39,42,0.4),transparent)] pointer-events-none" />
      
      <div className="relative z-10 flex items-center space-x-3 text-white">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-neutral-200 to-white flex items-center justify-center shadow-md">
          <Command className="h-5 w-5 text-zinc-950 stroke-[2.5]" />
        </div>
        <span className="font-semibold tracking-tight text-xl font-sans text-neutral-100">Stevve</span>
      </div>

      <div className="relative z-10 my-auto space-y-8 max-w-sm">
        <div className="space-y-4">
          <h1 className="text-3xl font-medium tracking-tight text-neutral-100 leading-tight">
            The intelligent layer for modern engineers.
          </h1>
          <p className="text-zinc-400 text-[15px] leading-relaxed font-normal">
            Automate production-grade infrastructure routing, context processing, and secure integrations with absolute deterministic control.
          </p>
        </div>

        <ul className="space-y-4 border-t border-zinc-800/60 pt-6">
          <li className="flex items-start space-x-3 text-sm text-zinc-300">
            <Layers className="h-5 w-5 text-zinc-400 shrink-0 mt-0.5" />
            <span>Fully compliant multi-tenant schema state validation.</span>
          </li>
          <li className="flex items-start space-x-3 text-sm text-zinc-300">
            <ShieldCheck className="h-5 w-5 text-zinc-400 shrink-0 mt-0.5" />
            <span>Advanced isolated cryptographic runtime environments.</span>
          </li>
          <li className="flex items-start space-x-3 text-sm text-zinc-300">
            <Sparkles className="h-5 w-5 text-zinc-400 shrink-0 mt-0.5" />
            <span>Predictive analytical resource balancing down to the edge.</span>
          </li>
        </ul>
      </div>

      <div className="relative z-10 flex items-center justify-between text-xs text-zinc-500 border-t border-zinc-800/50 pt-4">
        <span>© 2026 Stevve Inc.</span>
        <div className="flex space-x-4">
          <span className="hover:text-zinc-400 transition-colors cursor-pointer">Privacy</span>
          <span className="hover:text-zinc-400 transition-colors cursor-pointer">Terms</span>
        </div>
      </div>
    </>
  );
}
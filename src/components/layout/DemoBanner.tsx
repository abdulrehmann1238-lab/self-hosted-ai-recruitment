import React from 'react';

export const DemoBanner: React.FC = () => {
  return (
    <div className="bg-[#1C2921] text-[#E9F1EB] px-4 py-1.5 text-xs flex items-center justify-between border-b border-[#2D3F33] select-none">
      <div className="flex items-center gap-2 truncate">
        <span className="w-2 h-2 rounded-full bg-[#799887] animate-pulse shrink-0" />
        <span className="font-semibold tracking-wider uppercase text-[10px] text-[#A6C0B2]">
          Demonstration Environment
        </span>
        <span className="text-[#8FA99B] hidden sm:inline">•</span>
        <span className="text-[#C5D6CC] text-[11px] truncate">
          Simulated self-hosted stack: Ollama Qwen3 8B • FastAPI • PostgreSQL • WordPress Webhook
        </span>
      </div>
      <div className="text-[10px] text-[#A6C0B2] uppercase tracking-wider font-mono hidden md:block">
        Zero Cloud AI Egress • Air-Gapped Ready
      </div>
    </div>
  );
};

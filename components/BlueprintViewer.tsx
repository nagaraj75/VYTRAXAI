"use client";

import { useState } from "react";
import { Maximize2, X, Download, ZoomIn } from "lucide-react";
import { BRAND } from "@/lib/prd-data";

export default function BlueprintViewer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="glass-panel rounded-2xl p-2 sm:p-3 overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 text-xs text-slate-400 border-b border-white/5 mb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="font-medium text-slate-200">
              VYTRAXAI Master PRD Blueprint
            </span>
            <span className="hidden sm:inline text-slate-500">
              • Executive Summary, 13 Agents, Pipeline, Architecture & Sample Dashboard
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={BRAND.blueprintPath}
              download="VYTRAXAI-Change-Impact-Blueprint.png"
              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 hover:bg-white/10 hover:text-white transition"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-1 rounded-md border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-200 hover:bg-sky-500/20 transition cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Full View
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative block w-full overflow-hidden rounded-xl border border-white/10 cursor-zoom-in text-left"
        >
          <img
            src={BRAND.blueprintPath}
            alt="VYTRAXAI Multi-Agent Platform for Change Impact & Blast Radius Prediction Blueprint"
            className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040712]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-[#040712]/90 px-4 py-2 text-xs font-semibold text-sky-200 shadow-lg backdrop-blur-md">
              <ZoomIn className="h-4 w-4" />
              Click to inspect full-resolution blueprint
            </span>
          </div>
        </button>
      </div>

      {/* Lightbox Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="VYTRAXAI Blueprint full screen view"
        >
          <div
            className="relative max-w-[96vw] max-h-[94vh] overflow-auto rounded-2xl border border-white/15 bg-[#040712] p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between rounded-xl bg-[#040712]/90 px-4 py-2.5 backdrop-blur border-b border-white/10 mb-2">
              <span className="text-sm font-semibold text-white">
                VYTRAXAI Change Impact & Blast Radius Blueprint (Full Resolution)
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/15 cursor-pointer"
              >
                <X className="h-4 w-4" />
                Close
              </button>
            </div>
            <img
              src={BRAND.blueprintPath}
              alt="VYTRAXAI Blueprint full resolution"
              className="w-[1500px] max-w-none md:w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </>
  );
}

import { Scan, Flame } from "lucide-react";

export default function LoadingScanner({ progress, filename }) {
  return (
    <div className="panel-glow relative overflow-hidden rounded-xl border border-cyber-orange/30 bg-cyber-panel p-8">
      <div className="pointer-events-none absolute inset-0 cyber-grid opacity-30" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 animate-pulse-glow rounded-full border-2 border-cyber-orange/40" />
          <div className="absolute inset-2 rounded-full border border-cyber-red/30" />
          <Scan className="h-10 w-10 animate-spin text-cyber-orange" style={{ animationDuration: "3s" }} />
          <Flame className="absolute -bottom-1 h-5 w-5 text-cyber-red animate-flicker" />
        </div>

        <div className="text-center">
          <p className="font-display text-lg font-bold tracking-widest text-cyber-orange neon-text">
            SCANNING VIDEO
          </p>
          <p className="mt-2 text-sm text-gray-400">
            Running YOLOv11 inference frame-by-frame
            {filename && (
              <>
                <br />
                <span className="text-gray-500">{filename}</span>
              </>
            )}
          </p>
        </div>

        <div className="relative h-2 w-full max-w-md overflow-hidden rounded-full bg-cyber-dark">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyber-orange to-cyber-red transition-all duration-300"
            style={{ width: `${Math.max(progress, 8)}%` }}
          />
          <div className="absolute inset-0 overflow-hidden">
            <div className="h-full w-full animate-scan bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          </div>
        </div>

        <p className="font-mono text-xs uppercase tracking-widest text-gray-500">
          {progress < 100 ? `Upload ${progress}% · Processing...` : "Processing frames..."}
        </p>
      </div>
    </div>
  );
}

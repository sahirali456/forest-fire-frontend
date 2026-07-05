import { AlertTriangle, CheckCircle2, Download, RotateCcw } from "lucide-react";

export default function ResultsSection({ result, onReset }) {
  if (!result) return null;

  const { fire_detected, video_url, filename } = result;

  return (
    <div className="panel-glow rounded-xl border border-cyber-border bg-cyber-panel p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold tracking-wide text-white">Analysis Results</h2>
          <p className="mt-1 text-sm text-gray-400">Processed output with YOLO bounding boxes</p>
        </div>

        <div
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 ${
            fire_detected
              ? "border-cyber-red/50 bg-cyber-red/10 text-cyber-red shadow-neon-strong"
              : "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
          }`}
        >
          {fire_detected ? (
            <>
              <AlertTriangle className="h-5 w-5" />
              <span className="font-display text-sm font-bold tracking-wider">FIRE DETECTED</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-display text-sm font-bold tracking-wider">NO FIRE DETECTED</span>
            </>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-cyber-border bg-black">
        <video
          key={video_url}
          src={video_url}
          controls
          autoPlay
          loop
          className="aspect-video w-full object-contain"
        >
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="truncate text-sm text-gray-500">{filename}</p>
        <div className="flex gap-3">
          <a
            href={video_url}
            download={filename}
            className="inline-flex items-center gap-2 rounded-lg border border-cyber-border px-4 py-2 text-sm text-gray-300 transition hover:border-cyber-orange/50 hover:text-cyber-orange"
          >
            <Download className="h-4 w-4" />
            Download
          </a>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-lg border border-cyber-orange/40 bg-cyber-orange/10 px-4 py-2 text-sm font-medium text-cyber-orange transition hover:bg-cyber-orange/20 hover:shadow-neon"
          >
            <RotateCcw className="h-4 w-4" />
            Scan Another
          </button>
        </div>
      </div>
    </div>
  );
}

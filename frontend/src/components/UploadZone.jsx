import { useCallback, useRef, useState } from "react";
import { Upload, Film, AlertCircle } from "lucide-react";

const ACCEPTED_TYPES = ["video/mp4", "video/webm", "video/avi", "video/quicktime", "video/x-msvideo"];

export default function UploadZone({ onFileSelect, disabled }) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const validateFile = (file) => {
    if (!file) return "No file selected";
    if (!file.type.startsWith("video/") && !ACCEPTED_TYPES.includes(file.type)) {
      return "Please upload a valid video file (MP4, WebM, AVI, MOV)";
    }
    if (file.size > 500 * 1024 * 1024) {
      return "Video must be under 500 MB";
    }
    return null;
  };

  const handleFile = useCallback(
    (file) => {
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      setError(null);
      onFileSelect(file);
    },
    [onFileSelect]
  );

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      const file = e.dataTransfer.files?.[0];
      handleFile(file);
    },
    [disabled, handleFile]
  );

  const onDragOver = (e) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  return (
    <div className="w-full">
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        onClick={() => !disabled && inputRef.current?.click()}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={`relative cursor-pointer overflow-hidden rounded-xl border-2 border-dashed p-10 text-center transition-all duration-300 panel-glow ${
          disabled
            ? "cursor-not-allowed opacity-50"
            : isDragging
              ? "border-cyber-orange bg-cyber-orange/10 shadow-neon-strong scale-[1.01]"
              : "border-cyber-border hover:border-cyber-orange/50 hover:bg-cyber-panel/50"
        }`}
      >
        <div className="pointer-events-none absolute inset-0 cyber-grid opacity-40" />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-full border ${
              isDragging ? "border-cyber-orange bg-cyber-orange/20" : "border-cyber-border bg-cyber-panel"
            }`}
          >
            {isDragging ? (
              <Film className="h-8 w-8 text-cyber-orange" />
            ) : (
              <Upload className="h-8 w-8 text-cyber-orange/80" />
            )}
          </div>

          <div>
            <p className="font-display text-lg font-semibold tracking-wide text-white">
              {isDragging ? "DROP VIDEO HERE" : "DRAG & DROP VIDEO"}
            </p>
            <p className="mt-1 text-sm text-gray-400">or click to browse · MP4, WebM, AVI, MOV</p>
          </div>

          <span className="rounded-full border border-cyber-orange/30 bg-cyber-orange/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-cyber-orange">
            Frame-by-frame YOLO scan
          </span>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          className="hidden"
          disabled={disabled}
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>

      {error && (
        <div className="mt-3 flex items-center gap-2 text-sm text-cyber-red">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}

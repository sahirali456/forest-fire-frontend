import { Flame, Linkedin, Globe } from "lucide-react";

export default function Header() {
  return (
    <header className="relative border-b border-cyber-border/60 bg-cyber-dark/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyber-orange/40 bg-cyber-panel shadow-neon">
            <Flame className="h-6 w-6 text-cyber-orange animate-flicker" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold tracking-wider text-white sm:text-2xl">
              <span className="neon-text">FOREST FIRE</span>
              <span className="ml-2 text-cyber-orange">DETECTION</span>
            </h1>
            <p className="text-sm text-gray-400">YOLOv11 · Real-time Video Analysis</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span className="text-gray-500">Developer:</span>
          <span className="font-semibold tracking-wide text-white">Sahir Ali</span>
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/sahir-ali-65380a33a"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1.5 rounded-md border border-cyber-border px-3 py-1.5 text-gray-300 transition hover:border-cyber-orange/50 hover:text-cyber-orange hover:shadow-neon"
              aria-label="Sahir Ali on LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href="https://sahirali.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1.5 rounded-md border border-cyber-border px-3 py-1.5 text-gray-300 transition hover:border-cyber-orange/50 hover:text-cyber-orange hover:shadow-neon"
              aria-label="Sahir Ali Portfolio"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">Portfolio</span>
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyber-orange/60 to-transparent" />
    </header>
  );
}

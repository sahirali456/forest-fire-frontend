import { Linkedin, Globe, Flame } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-cyber-border/60 bg-cyber-dark/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
        <div className="flex items-center gap-2 text-gray-500">
          <Flame className="h-4 w-4 text-cyber-orange/70" />
          <span className="text-sm">Forest Fire Detection System © 2026</span>
        </div>

        <div className="flex flex-col items-center gap-2 sm:items-end">
          <p className="text-sm text-gray-400">
            Built by <span className="font-semibold text-white">Sahir Ali</span>
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/sahir-ali-65380a33a"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyber-orange"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="https://sahirali.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyber-orange"
            >
              <Globe className="h-4 w-4" />
              Portfolio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

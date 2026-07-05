import { useCallback, useEffect, useState } from "react";
import { Server, Wifi, WifiOff } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import UploadZone from "./components/UploadZone";
import LoadingScanner from "./components/LoadingScanner";
import ResultsSection from "./components/ResultsSection";
import { predictVideo, checkHealth } from "./api/client";

const STATUS = {
  IDLE: "idle",
  UPLOADING: "uploading",
  PROCESSING: "processing",
  DONE: "done",
  ERROR: "error",
};

export default function App() {
  const [status, setStatus] = useState(STATUS.IDLE);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [backendOnline, setBackendOnline] = useState(null);
  const [modelLoaded, setModelLoaded] = useState(false);

  useEffect(() => {
    checkHealth()
      .then((data) => {
        setBackendOnline(true);
        setModelLoaded(data.model_loaded);
      })
      .catch(() => {
        setBackendOnline(false);
        setModelLoaded(false);
      });
  }, []);

  const handleFileSelect = useCallback(async (file) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
    setProgress(0);
    setStatus(STATUS.UPLOADING);

    try {
      const data = await predictVideo(file, (event) => {
        if (event.total) {
          const pct = Math.round((event.loaded * 100) / event.total);
          setProgress(pct);
          if (pct >= 100) setStatus(STATUS.PROCESSING);
        }
      });

      setResult(data);
      setStatus(STATUS.DONE);
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        err.message ||
        "Failed to process video. Ensure the backend is running and the model is loaded.";
      setError(message);
      setStatus(STATUS.ERROR);
    }
  }, []);

  const handleReset = () => {
    setStatus(STATUS.IDLE);
    setResult(null);
    setError(null);
    setProgress(0);
    setSelectedFile(null);
  };

  const isBusy = status === STATUS.UPLOADING || status === STATUS.PROCESSING;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="cyber-grid relative flex-1">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-widest ${
                backendOnline === null
                  ? "border-gray-600 text-gray-500"
                  : backendOnline
                    ? "border-emerald-500/40 text-emerald-400"
                    : "border-cyber-red/40 text-cyber-red"
              }`}
            >
              {backendOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              API {backendOnline === null ? "Checking..." : backendOnline ? "Online" : "Offline"}
            </div>

            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-widest ${
                modelLoaded
                  ? "border-cyber-orange/40 text-cyber-orange"
                  : "border-amber-500/40 text-amber-400"
              }`}
            >
              <Server className="h-3.5 w-3.5" />
              Model {modelLoaded ? "Ready" : "Missing best.pt"}
            </div>
          </div>

          <section className="mb-10">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold text-white">Video Upload</h2>
              <p className="mt-1 text-gray-400">
                Upload forest surveillance footage for AI-powered fire detection analysis.
              </p>
            </div>

            {!isBusy && status !== STATUS.DONE && (
              <UploadZone onFileSelect={handleFileSelect} disabled={isBusy} />
            )}

            {isBusy && (
              <LoadingScanner
                progress={status === STATUS.PROCESSING ? 100 : progress}
                filename={selectedFile?.name}
              />
            )}

            {status === STATUS.ERROR && (
              <div className="mt-4 rounded-lg border border-cyber-red/40 bg-cyber-red/10 p-4 text-sm text-cyber-red">
                <p className="font-medium">Processing failed</p>
                <p className="mt-1 text-cyber-red/80">{error}</p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-3 text-xs uppercase tracking-widest underline hover:no-underline"
                >
                  Try again
                </button>
              </div>
            )}
          </section>

          {status === STATUS.DONE && result && (
            <section>
              <ResultsSection result={result} onReset={handleReset} />
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

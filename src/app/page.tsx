"use client";
import { useState } from "react";
export default function WardrobeBudgetPage() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setResult(data.result || data.error || "No result.");
    } catch { setResult("Error connecting to API."); }
    setLoading(false);
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-300 mb-2">AI Wardrobe Budget</h1>
          <p className="text-slate-400">Smart wardrobe budgeting powered by DeepSeek AI.</p>
        </div>
        <div className="space-y-4">
          <textarea className="w-full bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 transition resize-none" rows={4} placeholder="Describe your budget situation... e.g., 'Build a professional wardrobe for a new job, $1500 budget, business casual environment'" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
          <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold bg-slate-600 hover:bg-slate-500 disabled:opacity-50 transition text-white">{loading ? "Planning..." : "Build Budget Plan"}</button>
          {result && <div className="bg-slate-800/40 border border-slate-700 rounded-xl p-6 whitespace-pre-wrap text-slate-200 leading-relaxed">{result}</div>}
        </div>
      </div>
    </main>
  );
}

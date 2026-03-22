"use client";

import { useState } from "react";

const THEME = {
  bg: "bg-gradient-to-br from-blue-950 via-slate-900 to-black",
  card: "bg-slate-900/80 border border-blue-500/30",
  accent: "text-blue-400",
  accentBg: "bg-blue-500 hover:bg-blue-400",
  input: "bg-slate-800/80 border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-blue-500/30",
  label: "text-slate-300",
};

export default function QuarterlyReviewPage() {
  const [form, setForm] = useState({ quarter: "", teamName: "", teamSize: "", revenueTarget: "", keyWins: "", keyLosses: "", topChallenges: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${THEME.bg} text-white p-6`}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-5xl">📊</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
              AI Quarterly Review Generator
            </h1>
          </div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Generate a complete quarterly business review in seconds — revenue analysis, win/loss reports, rep scorecards, pipeline analysis, and board-level metrics dashboards.
          </p>
        </div>

        <div className={`${THEME.card} rounded-2xl p-8 mb-8 shadow-2xl shadow-blue-900/20`}>
          <h2 className={`text-lg font-semibold ${THEME.accent} mb-6 flex items-center gap-2`}>
            <span>📋</span> Enter Quarterly Data
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Quarter</label>
                <select name="quarter" value={form.quarter} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`}>
                  <option value="">Select quarter...</option>
                  <option value="Q1 2026">Q1 2026</option>
                  <option value="Q2 2026">Q2 2026</option>
                  <option value="Q3 2026">Q3 2026</option>
                  <option value="Q4 2025">Q4 2025</option>
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Team / Department</label>
                <input name="teamName" value={form.teamName} onChange={handleChange} placeholder="e.g. Enterprise Sales Team" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Team Size</label>
                <input name="teamSize" value={form.teamSize} onChange={handleChange} placeholder="e.g. 8 AEs, 2 SEs" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Revenue Target</label>
                <input name="revenueTarget" value={form.revenueTarget} onChange={handleChange} placeholder="e.g. $2.4M ARR" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Key Wins</label>
              <textarea name="keyWins" value={form.keyWins} onChange={handleChange} rows={2} placeholder="e.g. Closed 2 enterprise logos (>$100K ARR each), expanded 3 existing accounts..." className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all resize-none`} />
            </div>
            <div>
              <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Key Losses</label>
              <textarea name="keyLosses" value={form.keyLosses} onChange={handleChange} rows={2} placeholder="e.g. Lost 1 competitive deal to incumbent, 2 deals pushed to Q2, 1 enterprise deal lost on price..." className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all resize-none`} />
            </div>
            <div>
              <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Top Challenges</label>
              <textarea name="topChallenges" value={form.topChallenges} onChange={handleChange} rows={2} placeholder="e.g. Longer sales cycles, competitive pressure on price, AE ramp time for 2 new hires..." className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all resize-none`} />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                loading ? "bg-slate-700 text-slate-400 cursor-not-allowed" : `${THEME.accentBg} text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-400/50`
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Building the quarterly review...
                </span>
              ) : (
                "⚡ Generate Quarterly Review"
              )}
            </button>
          </form>
          {error && (
            <div className="mt-4 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>

        {result && (
          <div className={`${THEME.card} rounded-2xl p-8 shadow-2xl shadow-blue-900/20`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-lg font-semibold ${THEME.accent} flex items-center gap-2`}>
                <span>📄</span> Generated Quarterly Review
              </h2>
              <button onClick={() => navigator.clipboard.writeText(result)} className="text-sm text-slate-400 hover:text-blue-400 transition-colors px-3 py-1.5 rounded-lg border border-slate-700 hover:border-blue-500/50">
                📋 Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed text-sm">{result}</pre>
          </div>
        )}

        <div className="text-center mt-8 text-slate-600 text-sm">
          Powered by DeepSeek · Built with OpenAI SDK + Next.js
        </div>
      </div>
    </div>
  );
}

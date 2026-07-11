"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import * as XLSX from "xlsx";
import {
  ArrowLeft,
  RotateCcw,
  Heart,
  GraduationCap,
  BookOpen,
  DollarSign,
  Trophy,
  Info,
  Download,
  History,
  Trash2,
  Eye,
} from "lucide-react";
import { PredictionResult, FeatureDetail } from "@/lib/types";
import {
  getCurrent,
  getHistory,
  clearHistory,
  removeFromHistory,
  HistoryEntry,
} from "@/lib/storage";

const featureMeta: Record<string, { label: string; icon: React.ReactNode; gradient: string }> = {
  life_expectancy: {
    label: "Life Expectancy",
    icon: <Heart className="w-4 h-4" />,
    gradient: "from-red-500 to-rose-600",
  },
  expected_schooling: {
    label: "Expected Schooling",
    icon: <GraduationCap className="w-4 h-4" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  mean_schooling: {
    label: "Mean Schooling",
    icon: <BookOpen className="w-4 h-4" />,
    gradient: "from-violet-500 to-purple-600",
  },
  gni_per_capita: {
    label: "GNI Per Capita",
    icon: <DollarSign className="w-4 h-4" />,
    gradient: "from-emerald-500 to-green-600",
  },
};

const categoryColors: Record<string, string> = {
  "Very High": "text-emerald-400",
  High: "text-cyan-400",
  Medium: "text-amber-400",
  Low: "text-red-400",
};

const hdiRanges = [
  { label: "Very High", range: "\u2265 0.800", color: "bg-emerald-500", width: "100%" },
  { label: "High", range: "0.700 \u2013 0.799", color: "bg-cyan-500", width: "80%" },
  { label: "Medium", range: "0.550 \u2013 0.699", color: "bg-amber-500", width: "60%" },
  { label: "Low", range: "< 0.550", color: "bg-red-500", width: "35%" },
];

function ScoreRing({ score, color }: { score: number; color: string }) {
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 1) * circumference;

  return (
    <div className="score-ring">
      <svg width="260" height="260" viewBox="0 0 260 260">
        <circle
          cx="130"
          cy="130"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="12"
        />
        <motion.circle
          cx="130"
          cy="130"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          style={{ filter: `drop-shadow(0 0 12px ${color}40)` }}
        />
      </svg>
      <motion.div
        className="score-value text-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="text-5xl font-bold" style={{ color }}>
          {score.toFixed(3)}
        </span>
        <span className="block text-xs text-white/40 mt-1 font-normal">HDI Score</span>
      </motion.div>
    </div>
  );
}

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const current = getCurrent();
    const hist = getHistory();
    setHistory(hist);
    if (!current) {
      if (hist.length > 0) {
        setResult(hist[0]);
      } else {
        router.push("/predict");
      }
    } else {
      setResult(current);
    }
  }, [router]);

  const refreshHistory = () => setHistory(getHistory());

  const handleDelete = (id: string) => {
    removeFromHistory(id);
    refreshHistory();
    if (result && "id" in result && (result as HistoryEntry).id === id) {
      const hist = getHistory();
      setResult(hist.length > 0 ? hist[0] : null);
    }
  };

  const handleView = (entry: HistoryEntry) => {
    setResult(entry);
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to delete all saved predictions?")) {
      clearHistory();
      refreshHistory();
      setResult(null);
      router.push("/predict");
    }
  };

  const handleDownloadExcel = () => {
    const data = history.length > 0 ? history : result ? [result] : [];
    if (data.length === 0) return;

    const rows = data.map((entry) => ({
      Date: new Date((entry as HistoryEntry).timestamp || Date.now()).toLocaleString(),
      "HDI Score": entry.hdi_score,
      Category: entry.category,
      "Life Expectancy (years)": entry.inputs.life_expectancy,
      "Expected Schooling (years)": entry.inputs.expected_schooling,
      "Mean Schooling (years)": entry.inputs.mean_schooling,
      "GNI Per Capita (PPP $)": entry.inputs.gni_per_capita,
      "Life Expectancy Contribution": entry.features.life_expectancy.contribution,
      "Expected Schooling Contribution": entry.features.expected_schooling.contribution,
      "Mean Schooling Contribution": entry.features.mean_schooling.contribution,
      "GNI Contribution": entry.features.gni_per_capita.contribution,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "HDI Predictions");

    worksheet["!cols"] = [
      { wch: 22 }, { wch: 12 }, { wch: 24 }, { wch: 22 }, { wch: 24 },
      { wch: 22 }, { wch: 24 }, { wch: 28 }, { wch: 30 }, { wch: 26 }, { wch: 18 },
    ];

    const fileName = `HDI_Predictions_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  if (!result) return null;

  const totalContribution = Object.values(result.features).reduce(
    (sum, f) => sum + f.contribution,
    0
  );

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div
        className="hero-glow"
        style={{
          background: result.color,
          top: "-200px",
          left: "30%",
          opacity: 0.1,
        }}
      />

      <section className="relative py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-3xl sm:text-4xl font-bold">
                Prediction <span className="gradient-text">Result</span>
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={handleDownloadExcel}
                className="btn-primary inline-flex items-center gap-2 text-sm !px-4 !py-2.5"
              >
                <Download className="w-4 h-4" />
                Download Excel
              </button>
              <Link href="/predict" className="btn-secondary inline-flex items-center gap-2 text-sm !px-4 !py-2.5">
                <RotateCcw className="w-4 h-4" />
                New
              </Link>
              <Link href="/" className="btn-secondary inline-flex items-center gap-2 text-sm !px-4 !py-2.5">
                <ArrowLeft className="w-4 h-4" />
                Home
              </Link>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Score Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 glass-card p-8 text-center gradient-border"
            >
              <ScoreRing score={result.hdi_score} color={result.color} />

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="mt-6"
              >
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10">
                  <Trophy className="w-5 h-5" style={{ color: result.color }} />
                  <span
                    className={`text-lg font-bold ${
                      categoryColors[result.category] || "text-white"
                    }`}
                  >
                    {result.category} Human Development
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* Feature Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-3 glass-card p-6 sm:p-8 gradient-border"
            >
              <div className="flex items-center gap-2 mb-6">
                <Info className="w-5 h-5 text-white/40" />
                <h3 className="text-lg font-bold text-white">Feature Breakdown</h3>
              </div>

              <div className="space-y-5">
                {Object.entries(result.features).map(([key, feature], i) => {
                  const meta = featureMeta[key];
                  if (!meta) return null;
                  const pct = totalContribution > 0 ? (feature.contribution / totalContribution) * 100 : 0;

                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${meta.gradient} flex items-center justify-center`}>
                            {meta.icon}
                          </div>
                          <div>
                            <span className="text-sm font-medium text-white">{meta.label}</span>
                            <span className="text-xs text-white/30 ml-2">{formatValue(key, feature)}</span>
                          </div>
                        </div>
                        <span className="text-sm font-mono text-white/50">{feature.contribution.toFixed(4)}</span>
                      </div>
                      <div className="progress-bar">
                        <motion.div
                          className={`progress-bar-fill bg-gradient-to-r ${meta.gradient}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ delay: 0.7 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* HDI Scale */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="glass-card p-6 sm:p-8 mt-6 gradient-border"
          >
            <h3 className="text-lg font-bold text-white mb-6">HDI Classification Scale</h3>
            <div className="relative h-8 rounded-full bg-white/5 overflow-hidden mb-4">
              <div className="absolute inset-0 flex">
                <div className="h-full bg-gradient-to-r from-red-500 to-red-600" style={{ width: "35%" }} />
                <div className="h-full bg-gradient-to-r from-amber-500 to-amber-600" style={{ width: "25%" }} />
                <div className="h-full bg-gradient-to-r from-cyan-500 to-cyan-600" style={{ width: "15%" }} />
                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600" style={{ width: "25%" }} />
              </div>
              <motion.div
                className="absolute top-0 h-full w-0.5 bg-white shadow-lg shadow-white/50"
                initial={{ left: "0%" }}
                animate={{ left: `${Math.min(result.hdi_score * 100, 100)}%` }}
                transition={{ delay: 1, duration: 1, ease: "easeOut" }}
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {hdiRanges.map((r) => (
                <div key={r.label} className="text-center">
                  <div className={`w-full h-1.5 ${r.color} rounded-full mb-2 opacity-60`} />
                  <span className="text-xs font-semibold text-white/70">{r.label}</span>
                  <span className="block text-xs text-white/30 mt-0.5">{r.range}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Input Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="glass-card p-6 sm:p-8 mt-6"
          >
            <h3 className="text-lg font-bold text-white mb-4">Input Summary</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {Object.entries(result.inputs).map(([key, value]) => {
                const meta = featureMeta[key];
                if (!meta) return null;
                return (
                  <div key={key} className="bg-white/3 rounded-xl p-4 border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-6 h-6 rounded-md bg-gradient-to-br ${meta.gradient} flex items-center justify-center`}>
                        {meta.icon}
                      </div>
                      <span className="text-xs text-white/40">{meta.label}</span>
                    </div>
                    <span className="text-xl font-bold text-white">{value.toLocaleString()}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* History Section */}
          {history.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="glass-card p-6 sm:p-8 mt-6 gradient-border"
            >
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-white/40" />
                  <h3 className="text-lg font-bold text-white">
                    Prediction History ({history.length})
                  </h3>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleDownloadExcel}
                    className="btn-secondary inline-flex items-center gap-2 text-sm !px-4 !py-2.5"
                  >
                    <Download className="w-4 h-4" />
                    Export Excel
                  </button>
                  <button
                    onClick={handleClearAll}
                    className="inline-flex items-center gap-2 text-sm !px-4 !py-2.5 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear All
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {history.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-cyan-500/20 transition-colors"
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-base shrink-0"
                      style={{ background: `${entry.color}20`, color: entry.color }}
                    >
                      {entry.hdi_score.toFixed(3)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-white truncate">
                        {entry.category}
                      </div>
                      <div className="text-xs text-white/30">
                        {new Date(entry.timestamp).toLocaleString()}
                      </div>
                    </div>
                    <div className="hidden sm:flex gap-4 text-xs text-white/40">
                      <span>LE: {entry.inputs.life_expectancy}</span>
                      <span>GNI: {entry.inputs.gni_per_capita.toLocaleString()}</span>
                    </div>
                    <button
                      onClick={() => handleView(entry)}
                      className="w-8 h-8 rounded-lg bg-white/5 hover:bg-cyan-500/20 flex items-center justify-center text-white/50 hover:text-cyan-400 transition-colors"
                      title="View details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-500/20 flex items-center justify-center text-white/50 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

function formatValue(key: string, feature: FeatureDetail): string {
  if (key === "gni_per_capita") {
    return `$${feature.value.toLocaleString()}`;
  }
  return `${feature.value} years`;
}

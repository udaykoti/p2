"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Heart,
  GraduationCap,
  BookOpen,
  DollarSign,
  ArrowRight,
  Loader2,
  AlertCircle,
  Globe,
} from "lucide-react";
import { predictHDI } from "@/lib/api";
import { SampleCountry } from "@/lib/types";
import { saveCurrent, saveToHistory } from "@/lib/storage";

const sampleCountries: SampleCountry[] = [
  {
    name: "Norway",
    flag: "\u{1F1F3}\u{1F1F4}",
    hdi: "0.961",
    inputs: { life_expectancy: 83.2, expected_schooling: 16.3, mean_schooling: 12.6, gni_per_capita: 55805 },
  },
  {
    name: "China",
    flag: "\u{1F1E8}\u{1F1F3}",
    hdi: "0.788",
    inputs: { life_expectancy: 73.1, expected_schooling: 14.5, mean_schooling: 10.7, gni_per_capita: 14131 },
  },
  {
    name: "India",
    flag: "\u{1F1EE}\u{1F1F3}",
    hdi: "0.633",
    inputs: { life_expectancy: 69.7, expected_schooling: 12.2, mean_schooling: 6.5, gni_per_capita: 6163 },
  },
  {
    name: "Niger",
    flag: "\u{1F1F3}\u{1F1EA}",
    hdi: "0.394",
    inputs: { life_expectancy: 61.6, expected_schooling: 9.2, mean_schooling: 3.6, gni_per_capita: 1196 },
  },
];

const fields = [
  {
    key: "life_expectancy" as const,
    label: "Life Expectancy at Birth",
    unit: "years",
    icon: <Heart className="w-4 h-4" />,
    min: 20,
    max: 90,
    step: 0.1,
    placeholder: "e.g., 72.5",
    hint: "Range: 20 \u2013 90 years",
    gradient: "from-red-500 to-rose-600",
  },
  {
    key: "expected_schooling" as const,
    label: "Expected Years of Schooling",
    unit: "years",
    icon: <GraduationCap className="w-4 h-4" />,
    min: 0,
    max: 25,
    step: 0.1,
    placeholder: "e.g., 13.2",
    hint: "Range: 0 \u2013 25 years",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    key: "mean_schooling" as const,
    label: "Mean Years of Schooling",
    unit: "years",
    icon: <BookOpen className="w-4 h-4" />,
    min: 0,
    max: 20,
    step: 0.1,
    placeholder: "e.g., 9.5",
    hint: "Range: 0 \u2013 20 years",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    key: "gni_per_capita" as const,
    label: "GNI Per Capita",
    unit: "PPP $",
    icon: <DollarSign className="w-4 h-4" />,
    min: 100,
    max: 200000,
    step: 1,
    placeholder: "e.g., 12500",
    hint: "Range: 100 \u2013 200,000 PPP $",
    gradient: "from-emerald-500 to-green-600",
  },
];

export default function PredictPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [values, setValues] = useState({
    life_expectancy: "",
    expected_schooling: "",
    mean_schooling: "",
    gni_per_capita: "",
  });

  const handleChange = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    setError(null);
  };

  const fillSample = (country: SampleCountry) => {
    setValues({
      life_expectancy: String(country.inputs.life_expectancy),
      expected_schooling: String(country.inputs.expected_schooling),
      mean_schooling: String(country.inputs.mean_schooling),
      gni_per_capita: String(country.inputs.gni_per_capita),
    });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await predictHDI({
        life_expectancy: parseFloat(values.life_expectancy),
        expected_schooling: parseFloat(values.expected_schooling),
        mean_schooling: parseFloat(values.mean_schooling),
        gni_per_capita: parseFloat(values.gni_per_capita),
      });

      saveCurrent(result);
      saveToHistory(result);
      router.push("/result");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="hero-glow bg-purple-600 top-[-150px] right-[-5%]" />

      <section className="relative py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6"
            >
              <Globe className="w-4 h-4" />
              HDI Prediction
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Predict <span className="gradient-text">HDI Score</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/40 max-w-md mx-auto"
            >
              Enter the four socio-economic indicators below to get an instant prediction.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 sm:p-10 gradient-border"
          >
            {error && (
              <div className="flex items-center gap-3 p-4 mb-6 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-5 mb-8">
                {fields.map((field) => (
                  <div key={field.key}>
                    <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2.5">
                      <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${field.gradient} flex items-center justify-center`}>
                        {field.icon}
                      </div>
                      {field.label}
                      <span className="text-white/30 text-xs">({field.unit})</span>
                    </label>
                    <input
                      type="number"
                      className="input-field"
                      value={values[field.key]}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      step={field.step}
                      min={field.min}
                      max={field.max}
                      placeholder={field.placeholder}
                      required
                    />
                    <p className="text-xs text-white/25 mt-1.5 ml-1">{field.hint}</p>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary inline-flex items-center gap-2 text-base"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Predicting...
                    </>
                  ) : (
                    <>
                      Predict HDI Score
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Sample Countries */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-10"
          >
            <h5 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4 text-center">
              Try Sample Data
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {sampleCountries.map((country) => (
                <button
                  key={country.name}
                  type="button"
                  className="sample-card"
                  onClick={() => fillSample(country)}
                >
                  <span className="text-2xl block mb-1">{country.flag}</span>
                  <span className="text-sm font-semibold text-white block">{country.name}</span>
                  <span className="text-xs text-white/30">HDI: {country.hdi}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

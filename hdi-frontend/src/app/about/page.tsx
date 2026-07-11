"use client";

import { motion } from "framer-motion";
import {
  Heart,
  GraduationCap,
  DollarSign,
  Globe,
  BookOpen,
  TrendingUp,
  Award,
  AlertTriangle,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const dimensions = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Long and Healthy Life",
    desc: "Measured by life expectancy at birth. This dimension captures the ability to live a long and healthy life, reflecting the state of healthcare systems and living conditions.",
    metric: "Life Expectancy at Birth",
    range: "20 \u2013 90 years",
    color: "from-red-500 to-rose-600",
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Knowledge",
    desc: "Measured by mean years of schooling for adults and expected years of schooling for children. This dimension captures access to education and the quality of educational attainment.",
    metric: "Mean & Expected Years of Schooling",
    range: "0 \u2013 25 years",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: "A Decent Standard of Living",
    desc: "Measured by Gross National Income (GNI) per capita adjusted for purchasing power parity (PPP). This dimension captures the economic well-being of a country's population.",
    metric: "GNI Per Capita (PPP $)",
    range: "100 \u2013 200,000 PPP $",
    color: "from-emerald-500 to-green-600",
  },
];

const classifications = [
  { label: "Very High", range: "\u2265 0.800", color: "bg-emerald-500", border: "border-emerald-500/30", example: "Norway (0.961), Switzerland (0.962)" },
  { label: "High", range: "0.700 \u2013 0.799", color: "bg-cyan-500", border: "border-cyan-500/30", example: "China (0.788), Brazil (0.760)" },
  { label: "Medium", range: "0.550 \u2013 0.699", color: "bg-amber-500", border: "border-amber-500/30", example: "India (0.633), Indonesia (0.713)" },
  { label: "Low", range: "< 0.550", color: "bg-red-500", border: "border-red-500/30", example: "Niger (0.394), Chad (0.394)" },
];

const faqs = [
  {
    q: "How is HDI calculated?",
    a: "HDI is the geometric mean of normalized indices for each of the three dimensions: health (life expectancy), education (mean and expected years of schooling), and standard of living (GNI per capita).",
  },
  {
    q: "What ML model is used?",
    a: "We use a Linear Regression model trained on historical UNDP data spanning 191 countries and 3,216 data points, achieving an R\u00B2 accuracy of approximately 98%.",
  },
  {
    q: "What data does the model use?",
    a: "The model uses four input features: life expectancy at birth, expected years of schooling, mean years of schooling, and GNI per capita (PPP). These are the same indicators used by the UNDP.",
  },
  {
    q: "How accurate are the predictions?",
    a: "The Linear Regression model achieves an R\u00B2 score of approximately 0.98, meaning it explains 98% of the variance in HDI scores. However, predictions are estimates and should not replace official UNDP data.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="hero-glow bg-cyan-500 top-[-200px] left-[20%]" />
      <div className="hero-glow bg-purple-600 top-[300px] right-[-10%]" />

      {/* Header */}
      <section className="relative py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6"
          >
            <BookOpen className="w-4 h-4" />
            About HDI
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold mb-4"
          >
            Understanding the{" "}
            <span className="gradient-text">Human Development Index</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-2xl mx-auto leading-relaxed"
          >
            The HDI is a composite statistic developed by the United Nations Development Programme
            (UNDP) that measures average achievement in key dimensions of human development.
          </motion.p>
        </div>
      </section>

      {/* Dimensions */}
      <section className="relative py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Three Dimensions of <span className="gradient-text">Development</span>
            </h2>
            <p className="text-white/40 max-w-md mx-auto">
              HDI measures average achievement across three fundamental dimensions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {dimensions.map((dim, i) => (
              <motion.div
                key={dim.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="glass-card-hover p-7"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${dim.color} flex items-center justify-center mb-5 shadow-lg`}
                >
                  {dim.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{dim.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-4">{dim.desc}</p>
                <div className="pt-4 border-t border-white/5">
                  <div className="text-xs text-white/30 mb-1">Measured by</div>
                  <div className="text-sm font-medium text-white/70">{dim.metric}</div>
                  <div className="text-xs text-white/30 mt-1">{dim.range}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Classifications */}
      <section className="relative py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              HDI <span className="gradient-text">Classifications</span>
            </h2>
            <p className="text-white/40 max-w-md mx-auto">
              Countries are classified into four tiers based on their HDI score
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {classifications.map((cls, i) => (
              <motion.div
                key={cls.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`glass-card p-6 border ${cls.border}`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-3 h-3 rounded-full ${cls.color}`} />
                  <span className="text-lg font-bold text-white">{cls.label}</span>
                  <span className="text-sm text-white/30 ml-auto font-mono">{cls.range}</span>
                </div>
                <p className="text-sm text-white/40">Examples: {cls.example}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How the ML Model Works */}
      <section className="relative py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 sm:p-10 gradient-border"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">How the ML Model Works</h3>
                <p className="text-sm text-white/40">Linear Regression on UNDP Data</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 rounded-xl bg-white/3">
                <span className="text-2xl font-bold text-cyan-400 block">191</span>
                <span className="text-sm text-white/40">Countries</span>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/3">
                <span className="text-2xl font-bold text-purple-400 block">3,216</span>
                <span className="text-sm text-white/40">Data Points</span>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/3">
                <span className="text-2xl font-bold text-emerald-400 block">98%</span>
                <span className="text-sm text-white/40">R\u00B2 Accuracy</span>
              </div>
            </div>

            <p className="text-sm text-white/40 leading-relaxed mb-6">
              Our model uses Linear Regression to learn the relationship between four input
              features (life expectancy, expected schooling, mean schooling, and GNI per capita)
              and the official HDI score. The model captures the geometric mean formula used by
              the UNDP with high fidelity, achieving an R\u00B2 score of approximately 0.98.
            </p>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-400/80">
                <strong>Disclaimer:</strong> This is a machine learning approximation. Predictions
                should not be used as official HDI data. Always refer to the{" "}
                <a
                  href="http://hdr.undp.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-amber-300"
                >
                  UNDP Human Development Reports
                </a>{" "}
                for official statistics.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="relative py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Frequently <span className="gradient-text">Asked</span> Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="glass-card p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Award className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">{faq.q}</h4>
                    <p className="text-sm text-white/40 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Source */}
      <section className="relative py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <Globe className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Data Source</h3>
            <p className="text-sm text-white/40 max-w-md mx-auto mb-4">
              All training data comes from the United Nations Development Programme (UNDP)
              Human Development Reports, covering 191 countries.
            </p>
            <a
              href="http://hdr.undp.org"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2 text-sm"
            >
              Visit UNDP HDR
              <Globe className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

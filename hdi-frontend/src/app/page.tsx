"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  Heart,
  GraduationCap,
  DollarSign,
  ArrowRight,
  Sparkles,
  BarChart3,
  Globe,
  Zap,
  ChevronRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const stats = [
  { number: "191", label: "Countries", suffix: "" },
  { number: "3,216", label: "Data Points", suffix: "" },
  { number: "98", label: "R² Accuracy", suffix: "%" },
];

const features = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: "Enter Data",
    desc: "Input four key socio-economic indicators including life expectancy, education metrics, and income data.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "ML Prediction",
    desc: "Our Linear Regression model trained on real UNDP data from 191 countries instantly computes the HDI score.",
    gradient: "from-purple-500 to-pink-600",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Get Results",
    desc: "Receive your HDI score, development category classification, and a detailed breakdown of each factor.",
    gradient: "from-emerald-500 to-teal-600",
  },
];

const hdiDimensions = [
  {
    icon: <Heart className="w-5 h-5" />,
    title: "Health",
    metric: "Life Expectancy",
    desc: "Life expectancy at birth measures the average number of years a newborn is expected to live.",
    color: "from-red-500 to-rose-600",
  },
  {
    icon: <GraduationCap className="w-5 h-5" />,
    title: "Education",
    metric: "Schooling Years",
    desc: "Mean and expected years of schooling capture access to and quality of education.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: <DollarSign className="w-5 h-5" />,
    title: "Standard of Living",
    metric: "GNI Per Capita",
    desc: "Gross National Income per capita (PPP) reflects the economic well-being of a population.",
    color: "from-emerald-500 to-green-600",
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="hero-glow bg-cyan-500 top-[-200px] left-[10%]" />
      <div className="hero-glow bg-purple-600 top-[100px] right-[-10%]" />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6"
              >
                <Zap className="w-4 h-4" />
                Machine Learning Powered
              </motion.div>

              <motion.h1
                custom={1}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
              >
                Predict{" "}
                <span className="gradient-text">Human Development</span>{" "}
                Index
              </motion.h1>

              <motion.p
                custom={2}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="text-lg text-white/50 leading-relaxed max-w-xl mb-8"
              >
                Enter key socio-economic indicators and get an instant HDI prediction powered by a machine learning model trained on real UNDP data spanning 191 countries.
              </motion.p>

              <motion.div
                custom={3}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="flex flex-wrap gap-4 mb-12"
              >
                <Link href="/predict" className="btn-primary inline-flex items-center gap-2">
                  Start Predicting
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/about" className="btn-secondary inline-flex items-center gap-2">
                  Learn More
                </Link>
              </motion.div>

              <motion.div
                custom={4}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="flex gap-8"
              >
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl sm:text-3xl font-bold text-white">
                      {stat.number}
                      {stat.suffix && (
                        <span className="text-cyan-400">{stat.suffix}</span>
                      )}
                    </div>
                    <div className="text-sm text-white/40 mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero Visual - Dimension Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block relative"
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                {/* Floating cards */}
                <div
                  className="absolute top-[10%] left-[5%] glass-card p-5 w-52"
                  style={{ animation: "float 6s ease-in-out infinite" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center mb-3 shadow-lg shadow-red-500/20">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm font-semibold text-white">Health</p>
                  <p className="text-xs text-white/40 mt-1">Life Expectancy</p>
                </div>

                <div
                  className="absolute top-[45%] right-[0%] glass-card p-5 w-52"
                  style={{ animation: "float-delayed 7s ease-in-out infinite" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-3 shadow-lg shadow-blue-500/20">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm font-semibold text-white">Education</p>
                  <p className="text-xs text-white/40 mt-1">Schooling Years</p>
                </div>

                <div
                  className="absolute bottom-[10%] left-[15%] glass-card p-5 w-52"
                  style={{ animation: "float 8s ease-in-out infinite 1s" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center mb-3 shadow-lg shadow-emerald-500/20">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm font-semibold text-white">Income</p>
                  <p className="text-xs text-white/40 mt-1">GNI Per Capita</p>
                </div>

                {/* Center circle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-white/10 flex items-center justify-center">
                  <Globe className="w-12 h-12 text-cyan-400/60" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              How It <span className="gradient-text">Works</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/40 max-w-lg mx-auto"
            >
              Three simple steps to get your HDI prediction
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card-hover p-8 text-center"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feat.gradient} flex items-center justify-center mx-auto mb-5 shadow-lg`}
                >
                  {feat.icon}
                </div>
                <div className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-2">
                  Step {i + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HDI Dimensions Section */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Three Dimensions of{" "}
              <span className="gradient-text">Human Development</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/40 max-w-lg mx-auto"
            >
              HDI measures average achievement across three key dimensions
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {hdiDimensions.map((dim, i) => (
              <motion.div
                key={dim.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card p-8"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${dim.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  {dim.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{dim.title}</h3>
                <p className="text-sm text-cyan-400 font-medium mb-3">{dim.metric}</p>
                <p className="text-sm text-white/40 leading-relaxed">{dim.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 sm:p-16 text-center gradient-border"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to <span className="gradient-text">Predict</span>?
            </h2>
            <p className="text-white/40 max-w-md mx-auto mb-8">
              Enter your data and see the predicted HDI score in seconds. Try it with sample data from countries around the world.
            </p>
            <Link
              href="/predict"
              className="btn-primary inline-flex items-center gap-2 text-lg"
            >
              Go to Predictor
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

import { Brain } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">HDI Predictor</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Machine learning powered Human Development Index prediction using socio-economic indicators from UNDP data.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white/80 mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              <li><a href="/" className="text-sm text-white/40 hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="/predict" className="text-sm text-white/40 hover:text-cyan-400 transition-colors">Predict</a></li>
              <li><a href="/about" className="text-sm text-white/40 hover:text-cyan-400 transition-colors">About HDI</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white/80 mb-4 text-sm uppercase tracking-wider">Model Info</h4>
            <ul className="space-y-2.5">
              <li className="text-sm text-white/40">191 Countries</li>
              <li className="text-sm text-white/40">3,216 Data Points</li>
              <li className="text-sm text-white/40">Linear Regression</li>
              <li className="text-sm text-white/40">R² Accuracy: 98%</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            HDI Predictor &mdash; Powered by Machine Learning
          </p>
          <p className="text-xs text-white/30">
            Data source: United Nations Development Programme
          </p>
        </div>
      </div>
    </footer>
  );
}

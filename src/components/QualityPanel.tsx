import { QualityCheckResult } from "../data/scriptGenerator";

interface Props {
  qualityCheck: QualityCheckResult;
}

const categoryIcons: Record<string, string> = {
  "Subtitles": "💬",
  "Voice & Audio": "🎙️",
  "YouTube Policy": "📋",
  "Editing & Structure": "🎬",
  "SEO & Metadata": "🔍",
  "Algorithm & Virality": "🚀",
};

const statusConfig = {
  pass: { icon: "✅", text: "PASS", bg: "bg-emerald-50", border: "border-emerald-200", textColor: "text-emerald-700" },
  fail: { icon: "❌", text: "FAIL", bg: "bg-red-50", border: "border-red-200", textColor: "text-red-700" },
  warning: { icon: "⚠️", text: "WARN", bg: "bg-amber-50", border: "border-amber-200", textColor: "text-amber-700" },
};

export default function QualityPanel({ qualityCheck }: Props) {
  const { checks, score, passed, improvements } = qualityCheck;

  // Group by category
  const grouped = checks.reduce<Record<string, typeof checks>>((acc, check) => {
    if (!acc[check.category]) acc[check.category] = [];
    acc[check.category].push(check);
    return acc;
  }, {});

  const scoreBg = score >= 90 ? "from-emerald-500 to-teal-500" : score >= 70 ? "from-amber-500 to-orange-500" : "from-red-500 to-rose-500";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className={`bg-gradient-to-r ${scoreBg} px-6 py-5`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-white font-bold text-lg">🔍 Quality Control Report</h2>
            <p className="text-white text-opacity-80 text-xs mt-1">
              {passed ? "✅ Ready to publish — all critical checks passed" : "⚠️ Review required before publishing"}
            </p>
          </div>
          <div className="text-center">
            <div className={`text-5xl font-black text-white drop-shadow`}>{score}</div>
            <div className="text-white text-xs font-bold opacity-80">/ 100</div>
          </div>
        </div>

        {/* Score bar */}
        <div className="mt-4 bg-white bg-opacity-20 rounded-full h-2.5">
          <div
            className="bg-white rounded-full h-2.5 transition-all duration-1000"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
        {[
          { label: "Passed", count: checks.filter((c) => c.status === "pass").length, color: "text-emerald-600" },
          { label: "Warnings", count: checks.filter((c) => c.status === "warning").length, color: "text-amber-600" },
          { label: "Failed", count: checks.filter((c) => c.status === "fail").length, color: "text-red-600" },
        ].map((stat) => (
          <div key={stat.label} className="py-3 text-center">
            <div className={`text-2xl font-black ${stat.color}`}>{stat.count}</div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Checks by Category */}
      <div className="p-6 space-y-5">
        {Object.entries(grouped).map(([category, categoryChecks]) => {
          const allPassed = categoryChecks.every((c) => c.status === "pass");
          const hasFailed = categoryChecks.some((c) => c.status === "fail");

          return (
            <div key={category}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{categoryIcons[category] || "📌"}</span>
                <h3 className="font-bold text-gray-700 text-sm">{category}</h3>
                <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${
                  hasFailed ? "bg-red-100 text-red-600" : allPassed ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                }`}>
                  {hasFailed ? "❌ Issues" : allPassed ? "✅ All Clear" : "⚠️ Review"}
                </span>
              </div>

              <div className="space-y-2">
                {categoryChecks.map((check, i) => {
                  const config = statusConfig[check.status];
                  return (
                    <div
                      key={i}
                      className={`flex items-start gap-3 p-3 rounded-xl border ${config.bg} ${config.border}`}
                    >
                      <span className="text-base shrink-0 mt-0.5">{config.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={`text-xs font-black ${config.textColor}`}>{config.text}</span>
                          <span className="text-xs text-gray-600 font-medium">{check.item}</span>
                        </div>
                        <p className="text-xs text-gray-500">{check.note}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Improvements section */}
        {improvements.length > 0 && (
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
            <h3 className="font-bold text-amber-800 text-sm mb-3">🔧 Recommended Improvements</h3>
            <ul className="space-y-2">
              {improvements.map((imp, i) => (
                <li key={i} className="text-xs text-amber-700 flex items-start gap-2">
                  <span className="shrink-0 mt-0.5">→</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* YouTube Authenticity Guidelines */}
        <div className="bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
          <h3 className="font-bold text-indigo-800 text-sm mb-3">📖 YouTube Authentic Content Guidelines</h3>
          <div className="space-y-2 text-xs text-indigo-700">
            {[
              "✅ Unique character (Finn the Fox) — consistent brand identity across all videos",
              "✅ Original scripted content — no AI-scraped or repurposed text",
              "✅ Educational disclaimer — clearly not personalized financial advice",
              "✅ Consistent voice and tone — builds audience trust over time",
              "✅ No topic repetition — every video covers new ground",
              "✅ Real data and examples — factual backing for all claims",
              "✅ Engagement elements — CTA, community interaction, watch-time optimization",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

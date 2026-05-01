import { Topic } from "../data/topics";

interface Props {
  topic: Topic;
  isUsed: boolean;
  onGenerate: (id: string) => void;
}

const categoryColors: Record<string, string> = {
  investing: "bg-emerald-100 text-emerald-700 border-emerald-200",
  "personal-finance": "bg-blue-100 text-blue-700 border-blue-200",
  economics: "bg-purple-100 text-purple-700 border-purple-200",
  crypto: "bg-yellow-100 text-yellow-700 border-yellow-200",
  psychology: "bg-pink-100 text-pink-700 border-pink-200",
  history: "bg-red-100 text-red-700 border-red-200",
  systems: "bg-gray-100 text-gray-700 border-gray-200",
};

const viralBadge: Record<string, string> = {
  extreme: "🔥 EXTREME VIRAL",
  "very-high": "⚡ VERY HIGH",
  high: "📈 HIGH",
};

const viralColors: Record<string, string> = {
  extreme: "bg-red-500 text-white",
  "very-high": "bg-orange-500 text-white",
  high: "bg-amber-400 text-white",
};

export default function TopicCard({ topic, isUsed, onGenerate }: Props) {
  return (
    <div
      className={`group relative bg-white rounded-2xl border-2 transition-all duration-300 overflow-hidden
        ${isUsed ? "border-gray-200 opacity-60" : "border-transparent hover:border-orange-300 hover:shadow-xl hover:shadow-orange-100 cursor-pointer"}`}
      onClick={() => !isUsed && onGenerate(topic.id)}
    >
      {/* Top bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-orange-400 to-amber-300" />

      <div className="p-5">
        {/* Badges row */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${categoryColors[topic.category] || "bg-gray-100"}`}>
            {topic.category.replace("-", " ").toUpperCase()}
          </span>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${viralColors[topic.viralPotential]}`}>
            {viralBadge[topic.viralPotential]}
          </span>
          <span className="text-xs text-gray-400 ml-auto">
            {topic.durationRange[0]}–{topic.durationRange[1]} min
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-gray-800 text-sm leading-snug mb-2 group-hover:text-orange-600 transition-colors">
          {topic.title}
        </h3>

        {/* Hook preview */}
        <p className="text-xs text-gray-500 leading-relaxed italic line-clamp-2 mb-3">
          "{topic.hook}"
        </p>

        {/* Visual examples count */}
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>📊 {topic.examples.length} visuals</span>
          <span>🏷️ {topic.keywords.length} keywords</span>
          <span className="capitalize">📚 {topic.difficulty}</span>
        </div>

        {/* Used badge */}
        {isUsed && (
          <div className="absolute inset-0 bg-gray-50 bg-opacity-80 flex items-center justify-center rounded-2xl">
            <span className="bg-gray-600 text-white text-xs font-bold px-4 py-2 rounded-full">
              ✅ Already Generated
            </span>
          </div>
        )}

        {/* Hover CTA */}
        {!isUsed && (
          <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-orange-500 text-white text-xs font-bold text-center py-2 rounded-xl">
              🎬 Generate This Video →
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

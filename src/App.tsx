import { useState } from "react";
import FoxCharacter from "./components/FoxCharacter";
import TopicCard from "./components/TopicCard";
import ScriptViewer from "./components/ScriptViewer";
import MetadataPanel from "./components/MetadataPanel";
import QualityPanel from "./components/QualityPanel";
import { useVideoStore } from "./store/videoStore";
import { CATEGORIES, TOPICS } from "./data/topics";

type Tab = "studio" | "library" | "history";
type VideoTab = "script" | "metadata" | "quality";

export default function App() {
  const {
    generatedVideos,
    usedTopicIds,
    currentVideo,
    isGenerating,
    selectedCategory,
    generateNewVideo,
    generateRandomVideo,
    setSelectedCategory,
    clearHistory,
  } = useVideoStore();

  const [activeTab, setActiveTab] = useState<Tab>("studio");
  const [videoTab, setVideoTab] = useState<VideoTab>("script");

  const filteredTopics = TOPICS.filter(
    (t) => selectedCategory === "all" || t.category === selectedCategory
  );

  const availableCount = TOPICS.filter((t) => !usedTopicIds.has(t.id)).length;

  const foxExpression = isGenerating
    ? "shocked"
    : currentVideo
    ? "confident"
    : "normal";

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* ===== HEADER ===== */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center shadow">
              <span className="text-xl">🦊</span>
            </div>
            <div>
              <h1 className="font-black text-gray-900 text-lg leading-none">FoxFinance</h1>
              <p className="text-xs text-gray-400 leading-none">YouTube Automation Studio</p>
            </div>
          </div>

          {/* Status badges */}
          <div className="flex items-center gap-2 ml-4">
            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">
              ✅ {availableCount} topics available
            </span>
            {usedTopicIds.size > 0 && (
              <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-full">
                🎬 {usedTopicIds.size} generated
              </span>
            )}
          </div>

          {/* Nav */}
          <nav className="flex gap-1 ml-auto">
            {(["studio", "library", "history"] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                  activeTab === tab
                    ? "bg-orange-500 text-white shadow"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {tab === "studio" ? "🎬 Studio" : tab === "library" ? "📚 Library" : "🕒 History"}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* ===== STUDIO TAB ===== */}
        {activeTab === "studio" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT: Fox + Generate Panel */}
            <div className="lg:col-span-4 space-y-5">
              {/* Hero Generate Card */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Orange top gradient */}
                <div className="bg-gradient-to-br from-orange-500 via-amber-400 to-yellow-300 p-8 flex flex-col items-center text-center relative overflow-hidden">
                  {/* BG pattern */}
                  <div className="absolute inset-0 opacity-10">
                    {["$", "%", "📈", "💰"].map((s, i) => (
                      <span
                        key={i}
                        className="absolute text-4xl font-black text-white"
                        style={{ top: `${10 + i * 22}%`, left: `${5 + i * 25}%`, transform: `rotate(${i * 20 - 20}deg)` }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <FoxCharacter expression={foxExpression} size={150} />

                  <div className="mt-4 relative z-10">
                    <h2 className="text-white font-black text-2xl drop-shadow">
                      {isGenerating ? "Generating..." : "Finn the Fox"}
                    </h2>
                    <p className="text-orange-100 text-sm mt-1">
                      {isGenerating
                        ? "Writing your script, subtitles & metadata..."
                        : "Your AI Finance Educator"}
                    </p>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  {/* Generate Random */}
                  <button
                    onClick={generateRandomVideo}
                    disabled={isGenerating || availableCount === 0}
                    className={`w-full py-4 rounded-2xl font-black text-base transition-all shadow-lg flex items-center justify-center gap-3 ${
                      isGenerating || availableCount === 0
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 hover:shadow-orange-200 active:scale-95"
                    }`}
                  >
                    {isGenerating ? (
                      <>
                        <span className="animate-spin text-xl">🦊</span>
                        Generating Video...
                      </>
                    ) : (
                      <>
                        🎲 Generate Random Video
                      </>
                    )}
                  </button>

                  {availableCount === 0 && (
                    <button
                      onClick={clearHistory}
                      className="w-full py-3 rounded-xl font-bold text-sm bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-all"
                    >
                      🔄 Reset — Clear All History
                    </button>
                  )}

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-orange-50 rounded-xl p-3 text-center border border-orange-100">
                      <div className="text-2xl font-black text-orange-500">{TOPICS.length}</div>
                      <div className="text-xs text-gray-500">Total Topics</div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-100">
                      <div className="text-2xl font-black text-blue-500">{availableCount}</div>
                      <div className="text-xs text-gray-500">Available</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Current Video Info */}
              {currentVideo && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center text-xl shrink-0">▶</div>
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase">Now Viewing</p>
                      <p className="font-bold text-gray-800 text-sm leading-snug">{currentVideo.topic.title}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <InfoBadge icon="⏱️" label="Duration" value={`~${currentVideo.totalDuration} min`} />
                    <InfoBadge icon="📝" label="Words" value={currentVideo.wordCount.toLocaleString()} />
                    <InfoBadge icon="🔥" label="Viral Score" value={currentVideo.topic.viralPotential.toUpperCase()} />
                    <InfoBadge icon="✅" label="QC Score" value={`${currentVideo.qualityCheck.score}/100`} />
                  </div>

                  {/* Video tabs */}
                  <div className="flex bg-gray-100 rounded-xl p-1 mt-4">
                    {(["script", "metadata", "quality"] as VideoTab[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => setVideoTab(t)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                          videoTab === t ? "bg-white shadow text-orange-600" : "text-gray-500"
                        }`}
                      >
                        {t === "script" ? "📜 Script" : t === "metadata" ? "🚀 Metadata" : "🔍 QC"}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: Content Panel */}
            <div className="lg:col-span-8">
              {isGenerating && (
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-12 flex flex-col items-center text-center gap-6">
                  <FoxCharacter expression="shocked" size={120} />
                  <div>
                    <h3 className="text-2xl font-black text-gray-800 mb-2">Generating Your Video Package...</h3>
                    <p className="text-gray-500 text-sm max-w-md">Finn is writing the script, creating subtitles, generating metadata, and running quality checks.</p>
                  </div>
                  <div className="space-y-2 w-full max-w-sm">
                    {["Writing viral script...", "Generating subtitle track...", "Creating SEO metadata...", "Running quality control..."].map((step, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center animate-pulse text-white text-xs">
                          {i + 1}
                        </span>
                        <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-orange-400 to-amber-400 h-2 rounded-full animate-pulse"
                            style={{ width: `${Math.random() * 40 + 50}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!isGenerating && !currentVideo && (
                <div className="bg-white rounded-3xl border border-dashed border-gray-200 p-16 flex flex-col items-center text-center gap-4">
                  <div className="text-6xl">🦊</div>
                  <h3 className="text-xl font-black text-gray-800">Ready to Create Your First Video?</h3>
                  <p className="text-gray-500 text-sm max-w-md">
                    Click "Generate Random Video" or browse the topic library to select a specific topic.
                    Every video includes a full script, subtitle track, thumbnail concept, SEO metadata, and quality control report.
                  </p>
                  <button
                    onClick={generateRandomVideo}
                    className="mt-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black px-8 py-4 rounded-2xl shadow-lg hover:shadow-orange-200 transition-all hover:scale-105 active:scale-95"
                  >
                    🎲 Generate My First Video
                  </button>
                </div>
              )}

              {!isGenerating && currentVideo && (
                <>
                  {videoTab === "script" && <ScriptViewer video={currentVideo} />}
                  {videoTab === "metadata" && <MetadataPanel metadata={currentVideo.metadata} />}
                  {videoTab === "quality" && <QualityPanel qualityCheck={currentVideo.qualityCheck} />}
                </>
              )}
            </div>
          </div>
        )}

        {/* ===== LIBRARY TAB ===== */}
        {activeTab === "library" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-black text-gray-800">📚 Topic Library</h2>
                <p className="text-gray-500 text-sm mt-1">
                  {TOPICS.length} unique topics — {usedTopicIds.size} used, {availableCount} remaining
                </p>
              </div>
              {usedTopicIds.size > 0 && (
                <button
                  onClick={clearHistory}
                  className="text-sm font-bold text-red-500 bg-red-50 border border-red-100 px-4 py-2 rounded-xl hover:bg-red-100 transition-all"
                >
                  🔄 Reset History
                </button>
              )}
            </div>

            {/* Category filter */}
            <div className="flex gap-2 flex-wrap mb-6">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    selectedCategory === cat.id
                      ? "bg-orange-500 text-white shadow"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300"
                  }`}
                >
                  {cat.label}
                  <span className="ml-2 text-xs opacity-70">
                    {TOPICS.filter((t) => cat.id === "all" || t.category === cat.id).length}
                  </span>
                </button>
              ))}
            </div>

            {/* Topic grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredTopics.map((topic) => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  isUsed={usedTopicIds.has(topic.id)}
                  onGenerate={(id) => {
                    generateNewVideo(id);
                    setActiveTab("studio");
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* ===== HISTORY TAB ===== */}
        {activeTab === "history" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-black text-gray-800">🕒 Generated Videos History</h2>
                <p className="text-gray-500 text-sm mt-1">
                  {generatedVideos.length} videos generated so far
                </p>
              </div>
              {generatedVideos.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="text-sm font-bold text-red-500 bg-red-50 border border-red-100 px-4 py-2 rounded-xl hover:bg-red-100 transition-all"
                >
                  🗑️ Clear All History
                </button>
              )}
            </div>

            {generatedVideos.length === 0 ? (
              <div className="bg-white rounded-3xl border border-dashed border-gray-200 p-16 text-center">
                <div className="text-5xl mb-4">📭</div>
                <h3 className="text-lg font-bold text-gray-600">No videos generated yet</h3>
                <p className="text-gray-400 text-sm mt-2">Go to Studio and generate your first video!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {generatedVideos.map((video, i) => (
                  <div
                    key={video.uniqueId}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-5"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-300 rounded-2xl flex items-center justify-center text-white font-black text-lg shrink-0">
                      {i + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-800 text-sm truncate">{video.topic.title}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                        <span>⏱️ {video.totalDuration} min</span>
                        <span>📝 {video.wordCount} words</span>
                        <span>✅ QC: {video.qualityCheck.score}/100</span>
                        <span>🕒 {video.generatedAt.toLocaleTimeString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                        video.topic.viralPotential === "extreme" ? "bg-red-100 text-red-600" : "bg-orange-100 text-orange-600"
                      }`}>
                        {video.topic.viralPotential === "extreme" ? "🔥 EXTREME" : "⚡ VERY HIGH"}
                      </span>
                      <span className="text-xs font-bold px-2 py-1 rounded-full bg-purple-100 text-purple-600 capitalize">
                        {video.topic.category.replace("-", " ")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="mt-16 border-t border-gray-100 bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🦊</span>
            <div>
              <p className="font-black text-gray-800">FoxFinance YouTube Studio</p>
              <p className="text-xs text-gray-400">Automated. Authentic. Algorithm-Optimized.</p>
            </div>
          </div>
          <div className="flex gap-6 text-xs text-gray-400">
            <span>📊 {TOPICS.length} unique topics</span>
            <span>🎬 16:9 format optimized</span>
            <span>💬 Auto subtitles</span>
            <span>🚀 SEO ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function InfoBadge({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-2 border border-gray-100">
      <div className="flex items-center gap-1.5">
        <span className="text-base">{icon}</span>
        <span className="text-xs text-gray-400">{label}</span>
      </div>
      <p className="text-xs font-bold text-gray-700 mt-0.5">{value}</p>
    </div>
  );
}

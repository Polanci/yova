import { useState } from "react";
import { GeneratedVideo, ScriptSection } from "../data/scriptGenerator";
import { useVideoStore } from "../store/videoStore";

interface Props {
  video: GeneratedVideo;
}

const sectionIcons: Record<string, string> = {
  hook: "🔥",
  intro: "📋",
  segment: "🎙️",
  example: "📊",
  cta: "💬",
  outro: "🎬",
};

const sectionColors: Record<string, string> = {
  hook: "from-red-500 to-orange-500",
  intro: "from-blue-500 to-indigo-500",
  segment: "from-purple-500 to-violet-500",
  example: "from-emerald-500 to-teal-500",
  cta: "from-pink-500 to-rose-500",
  outro: "from-gray-600 to-slate-700",
};

const subtitleStyleClasses: Record<string, string> = {
  normal: "text-white",
  emphasis: "text-yellow-300 font-bold",
  stat: "text-cyan-300 font-bold",
  question: "text-orange-300 italic",
};

export default function ScriptViewer({ video }: Props) {
  const { activeSection, setActiveSection } = useVideoStore();
  const [subtitleView, setSubtitleView] = useState<"script" | "subtitles">("script");
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const totalWords = video.wordCount;
  const avgWPM = 133;
  const estimatedMinutes = Math.round(totalWords / avgWPM);

  return (
    <div className="flex flex-col gap-6">
      {/* Video Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Duration", value: `~${video.totalDuration} min`, icon: "⏱️" },
          { label: "Word Count", value: totalWords.toLocaleString(), icon: "📝" },
          { label: "Speech Est.", value: `${estimatedMinutes} min`, icon: "🎙️" },
          { label: "Sections", value: video.script.length, icon: "📋" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-3 text-center shadow-sm">
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-lg font-bold text-gray-800">{stat.value}</div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Toggle */}
      <div className="flex bg-gray-100 rounded-xl p-1 w-fit">
        {(["script", "subtitles"] as const).map((view) => (
          <button
            key={view}
            onClick={() => setSubtitleView(view)}
            className={`px-5 py-2 rounded-lg text-sm font-bold transition-all capitalize ${
              subtitleView === view
                ? "bg-white shadow text-orange-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {view === "script" ? "📜 Full Script" : "💬 Subtitle Track"}
          </button>
        ))}
      </div>

      {/* Section Navigation */}
      <div className="flex gap-2 flex-wrap">
        {video.script.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
            className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all border ${
              activeSection === section.id
                ? "bg-orange-500 text-white border-orange-500"
                : "bg-white text-gray-600 border-gray-200 hover:border-orange-300"
            }`}
          >
            {sectionIcons[section.type]} {section.title}
          </button>
        ))}
      </div>

      {/* Script Content */}
      {subtitleView === "script" ? (
        <div className="space-y-4">
          {video.script
            .filter((s) => !activeSection || s.id === activeSection)
            .map((section) => (
              <ScriptSectionCard
                key={section.id}
                section={section}
                onCopy={handleCopy}
                copied={copiedSection === section.id}
              />
            ))}
        </div>
      ) : (
        <SubtitleTrack video={video} activeSection={activeSection} />
      )}
    </div>
  );
}

function ScriptSectionCard({
  section,
  onCopy,
  copied,
}: {
  section: ScriptSection;
  onCopy: (text: string, id: string) => void;
  copied: boolean;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Section header */}
      <div className={`bg-gradient-to-r ${sectionColors[section.type] || "from-gray-500 to-gray-600"} px-5 py-3 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">{sectionIcons[section.type]}</span>
          <span className="text-white font-bold text-sm">{section.title}</span>
        </div>
        <div className="flex items-center gap-2 text-white text-xs opacity-80">
          <span>~{Math.floor(section.durationSeconds / 60)}:{String(section.durationSeconds % 60).padStart(2, "0")}</span>
          <button
            onClick={() => onCopy(section.content, section.id)}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 px-2 py-1 rounded-lg transition-all text-white font-bold"
          >
            {copied ? "✅ Copied" : "📋 Copy"}
          </button>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Voice Direction */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
          <div className="text-xs font-bold text-amber-700 mb-1">🎙️ VOICE DIRECTION</div>
          <p className="text-sm text-amber-800">{section.voiceDirection}</p>
        </div>

        {/* Visual Cue */}
        {section.visualCue && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
            <div className="text-xs font-bold text-blue-700 mb-1">🎥 VISUAL CUE / EDITING NOTE</div>
            <p className="text-sm text-blue-800">{section.visualCue}</p>
          </div>
        )}

        {/* Script Content */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">📜 Script</div>
          <p className="text-gray-800 leading-relaxed text-sm">{section.content}</p>
        </div>

        {/* Subtitle preview */}
        <div>
          <div className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">💬 Subtitle Preview</div>
          <div className="bg-gray-900 rounded-xl p-3 space-y-1 max-h-36 overflow-y-auto">
            {section.subtitles.slice(0, 5).map((sub) => (
              <div key={sub.id} className="flex gap-3 items-start text-xs">
                <span className="text-gray-400 font-mono shrink-0">{sub.startTime} → {sub.endTime}</span>
                <span className={subtitleStyleClasses[sub.style || "normal"]}>{sub.text}</span>
              </div>
            ))}
            {section.subtitles.length > 5 && (
              <p className="text-gray-500 text-xs text-center pt-1">+{section.subtitles.length - 5} more subtitles in this section</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SubtitleTrack({ video, activeSection }: { video: GeneratedVideo; activeSection: string | null }) {
  const allSections = activeSection
    ? video.script.filter((s) => s.id === activeSection)
    : video.script;

  const allSubs = allSections.flatMap((s) =>
    s.subtitles.map((sub) => ({ ...sub, sectionTitle: s.title, sectionType: s.type }))
  );

  return (
    <div className="bg-gray-900 rounded-2xl p-5 max-h-[600px] overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-bold text-sm">📝 Full Subtitle Track ({allSubs.length} entries)</h3>
        <button
          onClick={() => {
            const srtContent = allSubs
              .map((sub, i) => `${i + 1}\n${sub.startTime},000 --> ${sub.endTime},000\n${sub.text}`)
              .join("\n\n");
            navigator.clipboard.writeText(srtContent);
          }}
          className="text-xs bg-orange-500 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-orange-600 transition-colors"
        >
          📋 Copy as SRT
        </button>
      </div>

      <div className="space-y-1">
        {allSubs.map((sub, i) => (
          <div
            key={`${sub.id}-${i}`}
            className="flex gap-3 items-start py-1.5 border-b border-gray-800 last:border-0"
          >
            <span className="text-gray-600 text-xs font-mono w-4 shrink-0">{i + 1}</span>
            <span className="text-gray-400 font-mono text-xs shrink-0 w-28">{sub.startTime} → {sub.endTime}</span>
            <span className={`text-xs leading-relaxed ${subtitleStyleClasses[sub.style || "normal"]}`}>
              {sub.text}
            </span>
            {sub.style !== "normal" && (
              <span className="text-xs text-gray-600 shrink-0 capitalize">[{sub.style}]</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from "react";
import { VideoMetadata } from "../data/scriptGenerator";

interface Props {
  metadata: VideoMetadata;
}

export default function MetadataPanel({ metadata }: Props) {
  const [activeTab, setActiveTab] = useState<"thumbnail" | "description" | "tags">("thumbnail");
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
        <h2 className="text-white font-bold text-lg">🚀 SEO Metadata & Upload Package</h2>
        <p className="text-indigo-200 text-xs mt-1">Everything you need to publish and rank on YouTube</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100">
        {[
          { key: "thumbnail", label: "🎨 Thumbnail" },
          { key: "description", label: "📝 Description" },
          { key: "tags", label: "🏷️ Tags" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`flex-1 py-3 text-sm font-bold transition-all ${
              activeTab === tab.key
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6">
        {/* THUMBNAIL TAB */}
        {activeTab === "thumbnail" && (
          <div className="space-y-5">
            {/* Thumbnail Preview */}
            <div
              className="relative rounded-2xl overflow-hidden aspect-video flex items-center justify-between px-8"
              style={{ background: "linear-gradient(135deg, #1A1A2E 0%, #16213E 40%, #E8650A 100%)" }}
            >
              {/* Text side */}
              <div className="flex-1 space-y-3">
                <div
                  className="text-white font-black leading-tight drop-shadow-lg"
                  style={{ fontSize: "clamp(14px, 3vw, 28px)", textShadow: "3px 3px 6px rgba(0,0,0,0.8)" }}
                >
                  {metadata.thumbnailConcept.mainText}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-black">🦊</div>
                  <span className="text-orange-300 font-bold text-sm">FoxFinance</span>
                </div>
              </div>

              {/* Fox emoji placeholder */}
              <div className="relative">
                <div className="w-24 h-24 md:w-32 md:h-32 bg-white bg-opacity-10 rounded-full flex items-center justify-center"
                  style={{ fontSize: "4rem" }}>
                  🦊
                </div>
                {/* Shock lines */}
                {["top", "right", "bottom-right"].map((pos, i) => (
                  <div
                    key={pos}
                    className="absolute w-1 bg-yellow-400 rounded-full"
                    style={{
                      height: "20px",
                      top: i === 0 ? "-20px" : i === 1 ? "40%" : "auto",
                      right: i === 1 ? "-20px" : "auto",
                      bottom: i === 2 ? "-15px" : "auto",
                      left: "50%",
                      transform: `rotate(${i * 45}deg)`,
                    }}
                  />
                ))}
              </div>

              {/* Money symbols floating */}
              {["$", "💰", "📈", "%"].map((sym, i) => (
                <div
                  key={i}
                  className="absolute text-yellow-400 font-black opacity-30"
                  style={{
                    fontSize: "1.5rem",
                    top: `${10 + i * 20}%`,
                    left: `${5 + i * 22}%`,
                    transform: `rotate(${i * 15 - 15}deg)`,
                  }}
                >
                  {sym}
                </div>
              ))}

              {/* Quality badge */}
              <div className="absolute bottom-3 right-3 bg-red-600 text-white text-xs font-black px-2 py-1 rounded">
                ▶ WATCH NOW
              </div>
            </div>

            {/* Thumbnail Spec Sheet */}
            <div className="grid grid-cols-1 gap-3">
              <SpecRow label="Fox Expression" value={metadata.thumbnailConcept.foxExpression} />
              <SpecRow label="Main Text" value={metadata.thumbnailConcept.mainText} />
              <SpecRow label="Sub Text" value={metadata.thumbnailConcept.subText} />
              <SpecRow label="Psychology Trigger" value={metadata.thumbnailConcept.psychologyTrigger} />
              <SpecRow label="Background" value={metadata.thumbnailConcept.background} />
            </div>

            {/* Colors */}
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase mb-2">Brand Colors</p>
              <div className="flex gap-2">
                {metadata.thumbnailConcept.colors.map((color) => (
                  <div key={color} className="flex flex-col items-center gap-1">
                    <div
                      className="w-10 h-10 rounded-lg shadow border border-gray-200"
                      style={{ background: color }}
                    />
                    <span className="text-xs text-gray-500 font-mono">{color}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Elements checklist */}
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase mb-2">Thumbnail Elements</p>
              <div className="space-y-1">
                {metadata.thumbnailConcept.elements.map((el) => (
                  <div key={el} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-green-500">✓</span> {el}
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended specs */}
            <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-800 border border-blue-100">
              <p className="font-bold mb-2">📐 YouTube Thumbnail Specs</p>
              <p>• Resolution: <strong>1280 × 720px</strong> (min 640px wide)</p>
              <p>• Format: <strong>JPG, GIF, PNG, BMP, or WEBP</strong></p>
              <p>• Max size: <strong>2MB</strong></p>
              <p>• Aspect ratio: <strong>16:9</strong></p>
            </div>
          </div>
        )}

        {/* DESCRIPTION TAB */}
        {activeTab === "description" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-800">📝 Video Title</h3>
                <p className="text-xs text-gray-400">{metadata.title.length}/100 characters</p>
              </div>
              <button
                onClick={() => handleCopy(metadata.title, "title")}
                className="text-xs bg-indigo-500 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-600 transition-colors"
              >
                {copied === "title" ? "✅ Copied!" : "📋 Copy Title"}
              </button>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 font-semibold text-gray-800 text-sm border border-gray-200">
              {metadata.title}
            </div>

            <div className="flex items-center justify-between mt-4">
              <h3 className="font-bold text-gray-800">📋 Full Description</h3>
              <button
                onClick={() => handleCopy(metadata.description, "desc")}
                className="text-xs bg-indigo-500 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-600 transition-colors"
              >
                {copied === "desc" ? "✅ Copied!" : "📋 Copy Description"}
              </button>
            </div>
            <div className="bg-gray-900 rounded-xl p-4 text-xs text-gray-300 whitespace-pre-wrap font-mono max-h-80 overflow-y-auto leading-relaxed">
              {metadata.description}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <SpecRow label="Category" value={metadata.category} />
              <SpecRow label="Target Audience" value={metadata.audience} />
              <SpecRow label="CTA" value={metadata.callToAction} />
              <SpecRow label="Language" value="English (US)" />
            </div>
          </div>
        )}

        {/* TAGS TAB */}
        {activeTab === "tags" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-800">🏷️ YouTube Tags</h3>
                <p className="text-xs text-gray-400">{metadata.tags.length} tags generated</p>
              </div>
              <button
                onClick={() => handleCopy(metadata.tags.join(", "), "tags")}
                className="text-xs bg-indigo-500 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-600 transition-colors"
              >
                {copied === "tags" ? "✅ Copied!" : "📋 Copy All Tags"}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {metadata.tags.map((tag, i) => (
                <span
                  key={tag}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium cursor-pointer hover:opacity-80 transition-opacity ${
                    i < 10 ? "bg-orange-100 text-orange-700 border border-orange-200" : "bg-gray-100 text-gray-600"
                  }`}
                  onClick={() => handleCopy(tag, `tag-${i}`)}
                  title="Click to copy tag"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
              <p className="text-xs font-bold text-orange-700 mb-2">🦊 Algorithm Tips</p>
              <ul className="text-xs text-orange-800 space-y-1">
                <li>• Orange tags are <strong>primary keywords</strong> — most important for discovery</li>
                <li>• Use all tags in YouTube Studio (max 500 chars total)</li>
                <li>• First 3 tags should be your most searched terms</li>
                <li>• Mix broad terms with specific long-tail keywords</li>
                <li>• Include your channel name as a tag: <strong>foxfinance</strong></li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
      <p className="text-xs font-bold text-gray-400 uppercase mb-1">{label}</p>
      <p className="text-sm text-gray-700">{value}</p>
    </div>
  );
}

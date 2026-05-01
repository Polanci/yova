// ============================================================
// VIDEO STORE — Tracks generated videos and used topic IDs
// Ensures no topic is ever repeated
// ============================================================

import { create } from "zustand";
import { GeneratedVideo, generateScript } from "../data/scriptGenerator";
import { Topic, TOPICS } from "../data/topics";

interface VideoStore {
  generatedVideos: GeneratedVideo[];
  usedTopicIds: Set<string>;
  currentVideo: GeneratedVideo | null;
  isGenerating: boolean;
  availableTopics: Topic[];
  selectedCategory: string;
  activeSection: string | null;

  generateNewVideo: (topicId?: string) => void;
  generateRandomVideo: () => void;
  setSelectedCategory: (cat: string) => void;
  setActiveSection: (id: string | null) => void;
  clearHistory: () => void;
}

export const useVideoStore = create<VideoStore>((set, get) => ({
  generatedVideos: [],
  usedTopicIds: new Set<string>(),
  currentVideo: null,
  isGenerating: false,
  availableTopics: TOPICS,
  selectedCategory: "all",
  activeSection: null,

  generateNewVideo: (topicId?: string) => {
    const { usedTopicIds, generatedVideos } = get();

    let topic: Topic | undefined;

    if (topicId) {
      topic = TOPICS.find((t) => t.id === topicId);
    }

    if (!topic) {
      // Find unused topics
      const unused = TOPICS.filter((t) => !usedTopicIds.has(t.id));
      if (unused.length === 0) {
        alert("🦊 All topics have been used! Clear history to start fresh.");
        return;
      }
      topic = unused[Math.floor(Math.random() * unused.length)];
    }

    set({ isGenerating: true, activeSection: null });

    // Simulate generation time
    setTimeout(() => {
      const video = generateScript(topic!, usedTopicIds);
      const newUsed = new Set(usedTopicIds);
      newUsed.add(topic!.id);

      set({
        currentVideo: video,
        generatedVideos: [video, ...generatedVideos],
        usedTopicIds: newUsed,
        isGenerating: false,
        activeSection: "hook",
      });
    }, 1800);
  },

  generateRandomVideo: () => {
    get().generateNewVideo();
  },

  setSelectedCategory: (cat: string) => {
    set({ selectedCategory: cat });
  },

  setActiveSection: (id: string | null) => {
    set({ activeSection: id });
  },

  clearHistory: () => {
    set({
      usedTopicIds: new Set<string>(),
      generatedVideos: [],
      currentVideo: null,
      activeSection: null,
    });
  },
}));

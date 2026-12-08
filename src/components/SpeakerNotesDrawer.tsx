"use client";

import { SPEAKER_NOTES } from "@/data/deckData";

interface SpeakerNotesDrawerProps {
  currentSlide: number;
  isOpen: boolean;
  onClose: () => void;
}

export function SpeakerNotesDrawer({
  currentSlide,
  isOpen,
  onClose,
}: SpeakerNotesDrawerProps) {
  const noteHtml = SPEAKER_NOTES[currentSlide] ?? "";

  return (
    <aside
      id="notes-drawer"
      className={isOpen ? "open" : undefined}
      aria-live="polite"
      aria-hidden={!isOpen}
    >
      <div className="notes-header">
        <span className="notes-title" id="notes-title">
          Facilitator Notes · Slide {currentSlide}
        </span>
        <button
          type="button"
          className="ctrl-btn"
          id="close-notes-btn"
          onClick={onClose}
          style={{
            background: "#1e3550",
            color: "#fff",
            borderColor: "#35567c",
          }}
        >
          Close (N / Esc)
        </button>
      </div>
      <div
        className="notes-body"
        id="notes-body"
        dangerouslySetInnerHTML={{ __html: noteHtml }}
      />
    </aside>
  );
}

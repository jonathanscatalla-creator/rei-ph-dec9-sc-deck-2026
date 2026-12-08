"use client";

import { MODAL_DATA } from "@/data/deckData";

interface SlideDetailModalProps {
  activeModalKey: string | null;
  slideModalKeys: string[];
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function SlideDetailModal({
  activeModalKey,
  slideModalKeys,
  onClose,
  onStep,
}: SlideDetailModalProps) {
  const data = activeModalKey ? MODAL_DATA[activeModalKey] : null;
  const idx = activeModalKey ? slideModalKeys.indexOf(activeModalKey) : -1;
  const isOpen = Boolean(data);
  const prevDisabled = idx <= 0;
  const nextDisabled = idx < 0 || idx >= slideModalKeys.length - 1;

  return (
    <div
      id="detail-modal-backdrop"
      className={isOpen ? "open" : undefined}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="detail-modal">
        <div className="modal-header">
          <div>
            <div className="kicker" id="modal-kicker" style={{ marginBottom: 4 }}>
              {data?.kicker ?? "Details"}
            </div>
            <h3
              id="modal-title"
              style={{ fontSize: 30, fontWeight: 800, color: "var(--navy)" }}
            >
              {data?.title ?? "Card Title"}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            id="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="modal-body" id="modal-body">
          {data && (
            <>
              <div className="modal-section">
                <div className="modal-section-label">Strategic Context</div>
                <p>{data.context}</p>
              </div>
              <div className="modal-section">
                <div className="modal-section-label">
                  Facilitation &amp; Engagement Cues
                </div>
                <ul>
                  {data.cues.map((cue, i) => (
                    <li key={i}>{cue}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="modal-footer">
          <span
            id="modal-counter"
            style={{
              fontFamily: "var(--font-barlow), Barlow, sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: "var(--slate)",
            }}
          >
            {idx >= 0 ? `Card ${idx + 1} of ${slideModalKeys.length}` : ""}
          </span>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="button"
              className="ctrl-btn"
              id="modal-prev-btn"
              onClick={() => onStep(-1)}
              disabled={prevDisabled}
              style={{ opacity: prevDisabled ? 0.45 : 1 }}
            >
              <i className="fa-solid fa-arrow-left" /> Prev Card
            </button>
            <button
              type="button"
              className="ctrl-btn"
              id="modal-next-btn"
              onClick={() => onStep(1)}
              disabled={nextDisabled}
              style={{ opacity: nextDisabled ? 0.45 : 1 }}
            >
              Next Card <i className="fa-solid fa-arrow-right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { MODAL_DATA, REFLECTION_CARD_KEYS } from "@/data/deckData";
import {
  fetchReflectionsForCard,
  ReflectionEntry,
  submitReflection,
} from "@/lib/reflectionsStore";
import { ParticipantProfile } from "./ParticipantLoginModal";

interface SlideDetailModalProps {
  activeModalKey: string | null;
  slideModalKeys: string[];
  participant: ParticipantProfile | null;
  isFacilitator: boolean;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function SlideDetailModal({
  activeModalKey,
  slideModalKeys,
  participant,
  isFacilitator,
  onClose,
  onStep,
}: SlideDetailModalProps) {
  const data = activeModalKey ? MODAL_DATA[activeModalKey] : null;
  const idx = activeModalKey ? slideModalKeys.indexOf(activeModalKey) : -1;
  const isOpen = Boolean(data);
  const isReflectionCard = Boolean(
    activeModalKey && REFLECTION_CARD_KEYS.has(activeModalKey)
  );
  const prevDisabled = idx <= 0;
  const nextDisabled = idx < 0 || idx >= slideModalKeys.length - 1;

  const [reflections, setReflections] = useState<ReflectionEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadReflections = useCallback(async (cardKey: string) => {
    const items = await fetchReflectionsForCard(cardKey);
    setReflections(items);
  }, []);

  useEffect(() => {
    if (!activeModalKey || !isReflectionCard) {
      setReflections([]);
      setDraft("");
      return;
    }

    let cancelled = false;
    setLoading(true);
    fetchReflectionsForCard(activeModalKey).then((items) => {
      if (!cancelled) {
        setReflections(items);
        setLoading(false);
      }
    });

    const poll = setInterval(() => {
      if (!cancelled) {
        loadReflections(activeModalKey);
      }
    }, 4000);

    return () => {
      cancelled = true;
      clearInterval(poll);
    };
  }, [activeModalKey, isReflectionCard, loadReflections]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalKey || !draft.trim() || submitting) return;

    const nickname =
      participant?.nickname || (isFacilitator ? "Facilitator" : "Participant");
    const organization =
      participant?.organization ||
      (isFacilitator ? "REI PH Secretariat" : "Observer / Guest");

    setSubmitting(true);
    try {
      const saved = await submitReflection({
        cardKey: activeModalKey,
        nickname,
        organization,
        content: draft,
      });
      setReflections((prev) => [saved, ...prev]);
      setDraft("");
    } finally {
      setSubmitting(false);
    }
  };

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

              {isReflectionCard && (
                <>
                  {/* Interactive Reflection Composer */}
                  <form
                    onSubmit={handleSubmit}
                    className="modal-section"
                    style={{
                      background: "var(--cream)",
                      borderColor: "rgba(0, 79, 255, 0.25)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <div
                        className="modal-section-label"
                        style={{ marginBottom: 0, color: "var(--blue)" }}
                      >
                        <i
                          className="fa-solid fa-pen-to-square"
                          style={{ marginRight: 6 }}
                        />
                        Add Your Reflection
                      </div>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "var(--slate)",
                        }}
                      >
                        Posting as{" "}
                        <strong style={{ color: "var(--navy)" }}>
                          {participant?.nickname ||
                            (isFacilitator ? "Facilitator" : "Participant")}
                        </strong>{" "}
                        (
                        {participant?.organization ||
                          (isFacilitator
                            ? "REI PH Secretariat"
                            : "Observer / Guest")}
                        )
                      </span>
                    </div>

                    <textarea
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Write your reflection here..."
                      rows={3}
                      style={{
                        width: "100%",
                        padding: "12px 14px",
                        borderRadius: 10,
                        border: "1.5px solid var(--border)",
                        background: "#FFFFFF",
                        color: "var(--navy)",
                        fontSize: 16,
                        lineHeight: 1.45,
                        resize: "vertical",
                        outline: "none",
                      }}
                    />

                    <div
                      style={{
                        marginTop: 10,
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <button
                        type="submit"
                        className="ctrl-btn active-btn"
                        disabled={!draft.trim() || submitting}
                        style={{
                          opacity: !draft.trim() || submitting ? 0.5 : 1,
                          padding: "8px 16px",
                        }}
                      >
                        <i className="fa-solid fa-paper-plane" />{" "}
                        {submitting ? "Posting..." : "Post Reflection"}
                      </button>
                    </div>
                  </form>

                  {/* Shared Reflections Feed */}
                  <div className="modal-section">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 12,
                      }}
                    >
                      <div
                        className="modal-section-label"
                        style={{ marginBottom: 0 }}
                      >
                        <i
                          className="fa-solid fa-comments"
                          style={{ marginRight: 6 }}
                        />
                        What Others Have Written ({reflections.length})
                      </div>
                    </div>

                    {loading ? (
                      <p style={{ fontSize: 15, color: "var(--slate)" }}>
                        Loading reflections...
                      </p>
                    ) : reflections.length === 0 ? (
                      <p
                        style={{
                          fontSize: 15,
                          color: "var(--slate)",
                          fontStyle: "italic",
                        }}
                      >
                        No reflections yet. Be the first to share your thoughts
                        above!
                      </p>
                    ) : (
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 10,
                        }}
                      >
                        {reflections.map((item) => (
                          <div
                            key={item.id}
                            style={{
                              background: "#FFFFFF",
                              border: "1px solid var(--border)",
                              borderRadius: 10,
                              padding: "12px 16px",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 10,
                                marginBottom: 6,
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 8,
                                }}
                              >
                                <strong
                                  style={{
                                    fontFamily:
                                      "var(--font-barlow), Barlow, sans-serif",
                                    fontSize: 15,
                                    color: "var(--navy)",
                                  }}
                                >
                                  {item.nickname}
                                </strong>
                                <span
                                  className="card-badge badge-teal"
                                  style={{
                                    fontSize: 11.5,
                                    padding: "2px 8px",
                                  }}
                                >
                                  {item.organization}
                                </span>
                              </div>
                            </div>
                            <p
                              style={{
                                fontSize: 15.5,
                                color: "var(--navy)",
                                lineHeight: 1.5,
                                whiteSpace: "pre-wrap",
                              }}
                            >
                              {item.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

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

"use client";

import { ReiLogoPill } from "../ReiLogoPill";

interface Slide04AgendaProps {
  isActive: boolean;
  onOpenModal: (key: string) => void;
}

export function Slide04Agenda({ isActive, onOpenModal }: Slide04AgendaProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      data-slide="4"
      id="slide-4"
    >
      <div className="consortium-strip" />
      <div className="slide-inner">
        <div className="slide-header">
          <div className="header-text">
            <div className="kicker">
              Session Roadmap{" "}
              <span className="kicker-pill">Dec 9, 2026 · Online</span>
            </div>
            <h2 className="slide-title">Objectives &amp; Agenda for Today</h2>
          </div>
          <ReiLogoPill />
        </div>

        <div className="bento-grid" style={{ gridTemplateColumns: "420px 1fr" }}>
          {/* Left Hub: 2 Objectives */}
          <button
            type="button"
            className="bento-card bento-hub"
            onClick={() => onOpenModal("s4-objectives")}
            data-modal="s4-objectives"
            style={{ borderLeftColor: "var(--blue)" }}
          >
            <div>
              <div className="card-top">
                <span className="card-badge badge-blue">
                  Objectives for Today
                </span>
                <span
                  className="card-icon"
                  style={{
                    background: "rgba(0,79,255,0.1)",
                    color: "var(--blue)",
                  }}
                >
                  <i className="fa-solid fa-bullseye" />
                </span>
              </div>
              <h3
                className="card-title"
                style={{ fontSize: 30, marginBottom: 20 }}
              >
                Two Core Aims
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div
                  style={{
                    padding: 18,
                    borderRadius: 12,
                    background: "var(--cream)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-barlow), Barlow, sans-serif",
                      fontSize: 13.5,
                      fontWeight: 800,
                      color: "var(--ochre)",
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    Objective 01 · H1
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-barlow), Barlow, sans-serif",
                      fontSize: 21,
                      fontWeight: 700,
                      color: "var(--navy)",
                    }}
                  >
                    Reflect on the past year as a Steering Committee
                  </div>
                </div>
                <div
                  style={{
                    padding: 18,
                    borderRadius: 12,
                    background: "var(--cream)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-barlow), Barlow, sans-serif",
                      fontSize: 13.5,
                      fontWeight: 800,
                      color: "var(--teal)",
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    Objective 02 · H3
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-barlow), Barlow, sans-serif",
                      fontSize: 21,
                      fontWeight: 700,
                      color: "var(--navy)",
                    }}
                  >
                    Envision 2027 &amp; 2030 for REI PH
                  </div>
                  <div
                    style={{
                      fontSize: 14.5,
                      color: "var(--slate)",
                      marginTop: 4,
                    }}
                  >
                    Staying out of tactical &amp; budget debates.
                  </div>
                </div>
              </div>
            </div>
            <div className="card-footer-hint">
              <span>How Today Connects to Jan 26–27</span>
              <i className="fa-solid fa-chevron-right" />
            </div>
          </button>

          {/* Right Spokes: 6 Agenda Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gridTemplateRows: "repeat(3, 1fr)",
              gap: 16,
              minWidth: 0,
              minHeight: 0,
            }}
          >
            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s4-ag1")}
              data-modal="s4-ag1"
              style={{ background: "#F8FAFC", borderColor: "#CBD5E1" }}
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-green">
                    <i className="fa-solid fa-check" /> 01 · 10 min · Done
                  </span>
                  <i
                    className="fa-solid fa-circle-check"
                    style={{ color: "#3F7A00", fontSize: 18 }}
                  />
                </div>
                <h3 className="card-title">
                  Check-In: What is your strategic voice?
                </h3>
                <p className="card-body">
                  Completed via <em>Congratulations, Secretary!</em> &amp; Three
                  Horizons reveal.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Completed</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s4-ag2")}
              data-modal="s4-ag2"
              style={{ borderLeft: "4px solid var(--ochre)" }}
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-ochre">
                    02 · 10 min · Up Next
                  </span>
                  <i
                    className="fa-solid fa-clock-rotate-left"
                    style={{ color: "var(--ochre)", fontSize: 18 }}
                  />
                </div>
                <h3 className="card-title">
                  Looking back at 2026 — H1 Baseline
                </h3>
                <p className="card-body">
                  Rapid H1 Pre-Read pulse check on our 2024–2026 foundation.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Segment Details</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s4-ag3")}
              data-modal="s4-ag3"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-teal">03 · 30 min</span>
                  <i
                    className="fa-solid fa-newspaper"
                    style={{ color: "var(--teal)", fontSize: 18 }}
                  />
                </div>
                <h3 className="card-title">
                  Imagine REI PH&apos;s future in 2030 — REI NEWS!
                </h3>
                <p className="card-body">
                  Cross-org, cross-voice pairs draft 2030 headlines &amp;
                  broadcast live.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Segment Details</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s4-ag4")}
              data-modal="s4-ag4"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-blue">04 · 30 min</span>
                  <i
                    className="fa-solid fa-puzzle-piece"
                    style={{ color: "var(--blue)", fontSize: 18 }}
                  />
                </div>
                <h3 className="card-title">
                  Organisational impact — 7-Org Role Puzzle
                </h3>
                <p className="card-body">
                  Aspirational 2030 roles and live bilateral collaboration
                  links.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Segment Details</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s4-ag5")}
              data-modal="s4-ag5"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-ochre">
                    05 · 15 min (5–7m tight stop)
                  </span>
                  <i
                    className="fa-solid fa-bullhorn"
                    style={{ color: "var(--ochre)", fontSize: 18 }}
                  />
                </div>
                <h3 className="card-title">Announcements</h3>
                <p className="card-body">
                  Jan 26–27 retreat logistics, pre-retreat inputs, and urgent
                  partner updates.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Segment Details</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s4-ag6")}
              data-modal="s4-ag6"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-navy">06 · 10 min</span>
                  <i
                    className="fa-solid fa-flag-checkered"
                    style={{ color: "var(--navy)", fontSize: 18 }}
                  />
                </div>
                <h3 className="card-title">
                  Conclusion &amp; January Handoff
                </h3>
                <p className="card-body">
                  Play back emerging H3 themes and hand off inputs to January.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Segment Details</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

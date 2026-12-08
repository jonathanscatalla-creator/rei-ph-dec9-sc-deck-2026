"use client";

import { ReiLogoPill } from "../ReiLogoPill";

interface Slide05H1BaselineProps {
  isActive: boolean;
  onOpenModal: (key: string) => void;
}

export function Slide05H1Baseline({
  isActive,
  onOpenModal,
}: Slide05H1BaselineProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      data-slide="5"
      id="slide-5"
    >
      <div className="consortium-strip" />
      <div className="slide-inner">
        <div className="slide-header">
          <div className="header-text">
            <div className="kicker">
              Segment 2 · 10 Minutes{" "}
              <span
                className="kicker-pill"
                style={{
                  background: "rgba(166,122,65,0.14)",
                  color: "#8A612B",
                }}
              >
                Horizon 1 Baseline
              </span>
            </div>
            <h2 className="slide-title">
              Looking Back at 2026 — H1 Baseline Pulse Check
            </h2>
            <p className="slide-subtitle">
              2–3 min silent scan of the H1 Pre-Read (link in chat) + brief
              plenary reflections.
            </p>
          </div>
          <ReiLogoPill />
        </div>

        <div className="bento-grid" style={{ gridTemplateRows: "215px 1fr" }}>
          {/* Top Hub: H1 Baseline Recap */}
          <button
            type="button"
            className="bento-card bento-hub"
            onClick={() => onOpenModal("s5-hub")}
            data-modal="s5-hub"
            style={{
              borderLeftColor: "var(--ochre)",
              flexDirection: "row",
              alignItems: "center",
              gap: 36,
            }}
          >
            <div style={{ flex: 1.1, minWidth: 0 }}>
              <span
                className="card-badge badge-ochre"
                style={{ marginBottom: 10 }}
              >
                Horizon 1 · 2024–2026 Foundation
              </span>
              <h3 className="card-title" style={{ fontSize: 27 }}>
                Where REI PH Stands Today
              </h3>
              <p className="card-body">
                Anchored in our H1 Pre-Read so our 2030 visioning starts from
                honest 2026 MEL evidence.
              </p>
            </div>
            <div
              style={{
                flex: 1.45,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 14,
                minWidth: 0,
              }}
            >
              <div
                style={{
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 15,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 13,
                    fontWeight: 800,
                    color: "var(--blue)",
                    textTransform: "uppercase",
                  }}
                >
                  March 2026
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 19,
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginTop: 4,
                  }}
                >
                  Prototype Launch
                </div>
                <div
                  style={{
                    fontSize: 14.5,
                    color: "var(--slate)",
                    marginTop: 4,
                  }}
                >
                  Six systemic prototypes unveiled publicly.
                </div>
              </div>
              <div
                style={{
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 15,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 13,
                    fontWeight: 800,
                    color: "var(--teal)",
                    textTransform: "uppercase",
                  }}
                >
                  June 2026
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 19,
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginTop: 4,
                  }}
                >
                  MEL Workshop
                </div>
                <div
                  style={{
                    fontSize: 14.5,
                    color: "var(--slate)",
                    marginTop: 4,
                  }}
                >
                  Honest baseline on momentum &amp; gaps.
                </div>
              </div>
              <div
                style={{
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 15,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 13,
                    fontWeight: 800,
                    color: "var(--ochre)",
                    textTransform: "uppercase",
                  }}
                >
                  Nov 4, 2026
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 19,
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginTop: 4,
                  }}
                >
                  Policy Meets Practice
                </div>
                <div
                  style={{
                    fontSize: 14.5,
                    color: "var(--slate)",
                    marginTop: 4,
                  }}
                >
                  Developer &amp; agency coalition signals.
                </div>
              </div>
            </div>
          </button>

          {/* Bottom 4 Reflection Prompt Spokes */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gridTemplateRows: "repeat(2, 1fr)",
              gap: 18,
              minWidth: 0,
              minHeight: 0,
            }}
          >
            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s5-q1")}
              data-modal="s5-q1"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-teal">H1 Prompt 01</span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,109,119,0.1)",
                      color: "var(--teal)",
                    }}
                  >
                    <i className="fa-solid fa-wave-square" />
                  </span>
                </div>
                <h3 className="card-title">
                  What has been changing about REI PH in 2026?
                </h3>
                <p className="card-body">
                  Notice shifts in how partners, regulators, and developers
                  engage with the platform.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Deeper SteerComm Prompt</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s5-q2")}
              data-modal="s5-q2"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-green">H1 Prompt 02</span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(114,214,0,0.15)",
                      color: "#3F7A00",
                    }}
                  >
                    <i className="fa-solid fa-arrow-trend-up" />
                  </span>
                </div>
                <h3 className="card-title">
                  What would you like to see more of?
                </h3>
                <p className="card-body">
                  Identify H1 Elements to Keep—bright spots and collaborative
                  habits worth amplifying.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Deeper SteerComm Prompt</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s5-q3")}
              data-modal="s5-q3"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-ochre">H1 Prompt 03</span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(166,122,65,0.14)",
                      color: "var(--ochre)",
                    }}
                  >
                    <i className="fa-solid fa-sliders" />
                  </span>
                </div>
                <h3 className="card-title">
                  What would you like to see done differently?
                </h3>
                <p className="card-body">
                  Name energy leaks, overextended habits, or coordination
                  bottlenecks honestly.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Deeper SteerComm Prompt</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s5-q4")}
              data-modal="s5-q4"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-blue">H1 Prompt 04</span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,79,255,0.1)",
                      color: "var(--blue)",
                    }}
                  >
                    <i className="fa-solid fa-magnifying-glass" />
                  </span>
                </div>
                <h3 className="card-title">What are we missing?</h3>
                <p className="card-body">
                  Surface emerging blind spots: dual-track DRE, deeper
                  gov/developer coalitions, and post-2026 resource realities.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Deeper SteerComm Prompt</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

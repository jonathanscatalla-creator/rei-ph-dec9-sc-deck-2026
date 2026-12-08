"use client";

import { ReiLogoPill } from "../ReiLogoPill";

interface Slide09HandoffProps {
  isActive: boolean;
  onOpenModal: (key: string) => void;
}

export function Slide09Handoff({
  isActive,
  onOpenModal,
}: Slide09HandoffProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      data-slide="9"
      id="slide-9"
    >
      <div className="consortium-strip" />
      <div className="slide-inner">
        <div className="slide-header">
          <div className="header-text">
            <div className="kicker">
              Segment 6 · 10 Minutes{" "}
              <span className="kicker-pill">Closing &amp; Handoff</span>
            </div>
            <h2 className="slide-title">Conclusion &amp; January 2027 Handoff</h2>
          </div>
          <ReiLogoPill />
        </div>

        <div className="bento-grid" style={{ gridTemplateRows: "1.15fr 1fr" }}>
          {/* Top Hub: Synthesizing H3 into H2 */}
          <button
            type="button"
            className="bento-card bento-hub"
            onClick={() => onOpenModal("s9-hub")}
            data-modal="s9-hub"
            style={{
              borderLeftColor: "var(--green)",
              padding: "30px 36px",
              justifyContent: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span className="card-badge badge-green">
                From Vision to Stewardship
              </span>
              <span
                style={{
                  fontFamily: "var(--font-barlow), Barlow, sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: "var(--slate)",
                }}
              >
                DEC 9, 2026 &nbsp;&rarr;&nbsp; JAN 26–27, 2027
              </span>
            </div>
            <h3
              style={{
                fontSize: 35,
                fontWeight: 800,
                color: "var(--navy)",
                lineHeight: 1.18,
              }}
            >
              From H3 Ambition Today to H2 Pathways in January
            </h3>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  flex: 1,
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: "13px 16px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 13,
                    fontWeight: 800,
                    color: "var(--blue)",
                  }}
                >
                  VOICE PROFILE
                </div>
                <div
                  style={{
                    fontSize: 15.5,
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginTop: 2,
                  }}
                >
                  Cabinet Scoreboard
                </div>
              </div>
              <i
                className="fa-solid fa-plus"
                style={{ color: "var(--slate)", fontSize: 14 }}
              />
              <div
                style={{
                  flex: 1,
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: "13px 16px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 13,
                    fontWeight: 800,
                    color: "var(--ochre)",
                  }}
                >
                  H1 PULSE
                </div>
                <div
                  style={{
                    fontSize: 15.5,
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginTop: 2,
                  }}
                >
                  2026 MEL Baseline
                </div>
              </div>
              <i
                className="fa-solid fa-plus"
                style={{ color: "var(--slate)", fontSize: 14 }}
              />
              <div
                style={{
                  flex: 1,
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: "13px 16px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 13,
                    fontWeight: 800,
                    color: "var(--teal)",
                  }}
                >
                  H3 VISION
                </div>
                <div
                  style={{
                    fontSize: 15.5,
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginTop: 2,
                  }}
                >
                  Headlines &amp; Puzzle
                </div>
              </div>
              <i
                className="fa-solid fa-arrow-right"
                style={{ color: "var(--blue)", fontSize: 18 }}
              />
              <div
                style={{
                  flex: 1.25,
                  background: "var(--navy)",
                  borderRadius: 10,
                  padding: "13px 16px",
                  color: "#FFFFFF",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 13,
                    fontWeight: 800,
                    color: "#9EF03C",
                  }}
                >
                  JAN DIAGNOSTIC PACK
                </div>
                <div
                  style={{
                    fontSize: 15.5,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginTop: 2,
                  }}
                >
                  H2 Pathways &amp; Tripwires
                </div>
              </div>
            </div>
          </button>

          {/* Bottom 3 Spoke Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 18,
              minWidth: 0,
              minHeight: 0,
            }}
          >
            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s9-s1")}
              data-modal="s9-s1"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-blue">
                    Closing Voices Check
                  </span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,79,255,0.1)",
                      color: "var(--blue)",
                    }}
                  >
                    <i className="fa-solid fa-comments" />
                  </span>
                </div>
                <h3 className="card-title">Final Reflections</h3>
                <p className="card-body">
                  1 reflection from online + 1 from in-room + final 60s aloud or
                  in chat for any missing pieces.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Closing Prompt</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s9-s2")}
              data-modal="s9-s2"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-teal">January Preview</span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,109,119,0.12)",
                      color: "var(--teal)",
                    }}
                  >
                    <i className="fa-solid fa-layer-group" />
                  </span>
                </div>
                <h3 className="card-title">S.A.I.L. Portfolio Matrix</h3>
                <p className="card-body">
                  Scale, Adapt, Institutionalize, or Link across all 6 existing
                  prototypes (no prototypes left behind).
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Explore S.A.I.L.</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s9-s3")}
              data-modal="s9-s3"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-ochre">Next Steps</span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(166,122,65,0.14)",
                      color: "var(--ochre)",
                    }}
                  >
                    <i className="fa-solid fa-shield-halved" />
                  </span>
                </div>
                <h3 className="card-title">Governance &amp; Co-Leads</h3>
                <p className="card-body">
                  Turning today&apos;s aspirational puzzle into 2027 decision
                  rights, shared fundraising co-leads, and Governance Tripwires.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Handoff Plan</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ReiLogoPill } from "../ReiLogoPill";

interface Slide06ReiNewsProps {
  isActive: boolean;
  onOpenModal: (key: string) => void;
}

export function Slide06ReiNews({ isActive, onOpenModal }: Slide06ReiNewsProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      data-slide="6"
      id="slide-6"
    >
      <div className="consortium-strip" />
      <div className="slide-inner">
        <div className="slide-header">
          <div className="header-text">
            <div className="kicker">
              Segment 3 · 30 Minutes{" "}
              <span className="kicker-pill">Horizon 3 Visioning</span>
            </div>
            <h2 className="slide-title">
              Imagine REI PH&apos;s Future in 2030: REI NEWS!
            </h2>
          </div>
          <ReiLogoPill />
        </div>

        <div className="bento-grid" style={{ gridTemplateColumns: "470px 1fr" }}>
          {/* Left Hub: Newsroom Prompt */}
          <button
            type="button"
            className="bento-card bento-hub-dark"
            onClick={() => onOpenModal("s6-hub")}
            data-modal="s6-hub"
            style={{ padding: "32px 34px" }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "2px solid rgba(255,255,255,0.2)",
                  paddingBottom: 14,
                  marginBottom: 20,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 32,
                    fontWeight: 800,
                    letterSpacing: "0.04em",
                    color: "#FFFFFF",
                  }}
                >
                  REI NEWS!
                </span>
                <span className="card-badge badge-dark-accent">
                  ISSUE 1 · 2030
                </span>
              </div>
              <h3
                style={{
                  fontSize: 27,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  marginBottom: 14,
                }}
              >
                Live Newsroom Broadcast
              </h3>
              <p
                className="muted-on-dark"
                style={{
                  fontSize: 16.5,
                  lineHeight: 1.55,
                  marginBottom: 18,
                }}
              >
                &ldquo;Imagine it is 2030. REI PH is choosing front-page
                headlines for its website telling the story of a{" "}
                <strong>socially just and ecologically safe</strong> energy
                transition in the Philippines.&rdquo;
              </p>
              <div
                style={{
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 10,
                  padding: "14px 16px",
                  fontSize: 15,
                  color: "#E2E8F0",
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: "#9EF03C" }}>
                  Ambition Invitation:
                </strong>{" "}
                Envision parallel{" "}
                <em>utility-scale safeguards + distributed RE (DRE)</em> tracks
                alongside deeper government &amp; developer coalitions.
              </div>
            </div>
            <div className="card-footer-hint">
              <span>Full Pair Prompt</span>
              <i className="fa-solid fa-chevron-right" />
            </div>
          </button>

          {/* Right 4 Spoke Cards */}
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
              onClick={() => onOpenModal("s6-s1")}
              data-modal="s6-s1"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-blue">
                    Timing &amp; Pairing
                  </span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,79,255,0.1)",
                      color: "var(--blue)",
                    }}
                  >
                    <i className="fa-solid fa-user-group" />
                  </span>
                </div>
                <h3 className="card-title">
                  3m Brief · 17m Pairs · 10m Plenary
                </h3>
                <p className="card-body">
                  Work in balanced cross-org, cross-voice pairs matched from the
                  check-in, then deliver a 10m live news broadcast.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Pairing Details</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s6-s2")}
              data-modal="s6-s2"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-teal">
                    3 Template Elements
                  </span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,109,119,0.12)",
                      color: "var(--teal)",
                    }}
                  >
                    <i className="fa-solid fa-newspaper" />
                  </span>
                </div>
                <h3 className="card-title">
                  Headline, Enablers &amp; REI Role
                </h3>
                <p className="card-body">
                  (1) News Headline (ENG or Tagalog), (2) What had to happen for
                  this to be true?, (3) Sketch or describe REI PH&apos;s role in
                  2030.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Template Guide</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s6-s3")}
              data-modal="s6-s3"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-green">
                    Online Broadcast
                  </span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(114,214,0,0.15)",
                      color: "#3F7A00",
                    }}
                  >
                    <i className="fa-solid fa-microphone-lines" />
                  </span>
                </div>
                <h3 className="card-title">Live News Anchors</h3>
                <p className="card-body">
                  Pairs collaborate in online breakout rooms on the shared
                  template, then read headlines live as news anchors in plenary.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Broadcast Format</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s6-s4")}
              data-modal="s6-s4"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-ochre">
                    Non-Tactical Guardrail
                  </span>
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
                <h3 className="card-title">Stay in H3 Ambition!</h3>
                <p className="card-body">
                  Do not sort the 6 prototypes into horizons or debate budgets
                  today—focus purely on the 2030 breakthrough.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Guardrail Note</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

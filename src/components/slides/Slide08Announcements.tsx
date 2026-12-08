"use client";

import { ReiLogoPill } from "../ReiLogoPill";

interface Slide08AnnouncementsProps {
  isActive: boolean;
  onOpenModal: (key: string) => void;
}

export function Slide08Announcements({
  isActive,
  onOpenModal,
}: Slide08AnnouncementsProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      data-slide="8"
      id="slide-8"
    >
      <div className="consortium-strip" />
      <div className="slide-inner">
        <div className="slide-header">
          <div className="header-text">
            <div className="kicker">
              Segment 5 · 15 Minutes (5–7m Tight Stop){" "}
              <span className="kicker-pill">Consortium Housekeeping</span>
            </div>
            <h2 className="slide-title">Announcements</h2>
          </div>
          <ReiLogoPill />
        </div>

        <div className="bento-grid" style={{ gridTemplateRows: "1.1fr 1fr" }}>
          {/* Top Hub: Jan 26–27 Retreat */}
          <button
            type="button"
            className="bento-card bento-hub-dark"
            onClick={() => onOpenModal("s8-hub")}
            data-modal="s8-hub"
            style={{
              padding: "32px 38px",
              flexDirection: "row",
              alignItems: "center",
              gap: 36,
            }}
          >
            <div style={{ flex: 1.2, minWidth: 0 }}>
              <span
                className="card-badge badge-dark-accent"
                style={{ marginBottom: 12 }}
              >
                Part 2 · In-Person Strategy Retreat
              </span>
              <h3
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  marginBottom: 10,
                }}
              >
                January 26–27, 2027 · Metro Manila
              </h3>
              <p
                className="muted-on-dark"
                style={{ fontSize: 18.5, lineHeight: 1.45 }}
              >
                Confirm attendance and organizational leads for our 1.5-day
                in-person Strategy Planning Retreat.
              </p>
            </div>
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                minWidth: 0,
              }}
            >
              <div
                style={{
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: "16px 20px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#9EF03C",
                    textTransform: "uppercase",
                  }}
                >
                  Day 1 · Tuesday, Jan 26, 2027
                </div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginTop: 4,
                  }}
                >
                  9:00 AM – 4:00 PM
                </div>
                <div style={{ fontSize: 15, color: "#CBD5E1", marginTop: 2 }}>
                  H1 Audit, H3 Direction &amp; S.A.I.L. Portfolio Evolution
                </div>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: "16px 20px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#38BDF8",
                    textTransform: "uppercase",
                  }}
                >
                  Day 2 · Wednesday, Jan 27, 2027
                </div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginTop: 4,
                  }}
                >
                  9:00 AM – 2:00 PM
                </div>
                <div style={{ fontSize: 15, color: "#CBD5E1", marginTop: 2 }}>
                  Governance, 2027–2028 Funding &amp; Tripwires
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
              onClick={() => onOpenModal("s8-prep")}
              data-modal="s8-prep"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-ochre">
                    Pre-Retreat Inputs
                  </span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(166,122,65,0.14)",
                      color: "var(--ochre)",
                    }}
                  >
                    <i className="fa-solid fa-file-invoice-dollar" />
                  </span>
                </div>
                <h3 className="card-title">Inputs &amp; Deadlines</h3>
                <p className="card-body">
                  Dec 9 synthesis pack circulation + Consolidated Hard Costs
                  &amp; Fundraising Tracker prep with Secretariat.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Prep Milestones</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s8-jan")}
              data-modal="s8-jan"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-teal">January Focus</span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,109,119,0.12)",
                      color: "var(--teal)",
                    }}
                  >
                    <i className="fa-solid fa-compass-drafting" />
                  </span>
                </div>
                <h3 className="card-title">What We Tackle in January</h3>
                <p className="card-body">
                  H1 Audit (&ldquo;Keeping &amp; Composting&rdquo;), S.A.I.L.
                  portfolio evolution, 2027–2028 funding strategy, Governance
                  Tripwires.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Retreat Modules</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onClick={() => onOpenModal("s8-updates")}
              data-modal="s8-updates"
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-blue">Partner Floor</span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,79,255,0.1)",
                      color: "var(--blue)",
                    }}
                  >
                    <i className="fa-solid fa-calendar-check" />
                  </span>
                </div>
                <h3 className="card-title">Consortium Partner Updates</h3>
                <p className="card-body">
                  Time-boxed 2–3 min open floor for urgent 2026 year-end
                  milestones (non-urgent items to email/Slack).
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Housekeeping Notes</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

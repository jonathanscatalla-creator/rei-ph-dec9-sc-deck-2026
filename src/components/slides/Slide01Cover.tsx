"use client";

interface Slide01CoverProps {
  isActive: boolean;
  onOpenModal: (key: string) => void;
}

export function Slide01Cover({ isActive, onOpenModal }: Slide01CoverProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      data-slide="1"
      id="slide-1"
    >
      <div className="consortium-strip" />
      <div className="slide-inner" style={{ justifyContent: "space-between" }}>
        {/* Hero Bento Hub */}
        <div
          className="bento-card bento-hub-dark"
          role="button"
          tabIndex={0}
          onClick={() => onOpenModal("s1-hub")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenModal("s1-hub");
            }
          }}
          data-modal="s1-hub"
          style={{
            flex: 1.55,
            padding: "44px 48px",
            justifyContent: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span className="card-badge badge-dark-accent">
              <i className="fa-solid fa-bolt" /> Responsible Energy Initiative
              Philippines
            </span>
            <span
              style={{
                fontFamily: "var(--font-barlow), Barlow, sans-serif",
                fontSize: 15,
                fontWeight: 700,
                color: "#94A3B8",
                letterSpacing: "0.08em",
              }}
            >
              WEDNESDAY, DECEMBER 9, 2026
            </span>
          </div>
          <div>
            <h1
              style={{
                fontSize: 62,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                maxWidth: 1020,
              }}
            >
              REI Philippines Steering Committee Meeting
            </h1>
            <p
              className="muted-on-dark"
              style={{
                fontSize: 25,
                marginTop: 14,
                maxWidth: 920,
                lineHeight: 1.38,
              }}
            >
              Online Pre-Strategy Planning Session · December 9, 2026 · 1.5
              Hours
            </p>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 12,
              padding: "14px 20px",
              fontSize: 16.5,
              color: "#E2E8F0",
              lineHeight: 1.45,
            }}
          >
            <strong style={{ color: "#9EF03C" }}>
              Welcome, 7-Member Steering Committee:
            </strong>{" "}
            Forum for the Future · The CentRE · ICSC · Oxfam Pilipinas · FES
            Philippines · BHRC · Ocean Energy Pathway
          </div>
        </div>

        {/* 3 Metadata Spoke Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 18,
            flex: 0.78,
            minWidth: 0,
          }}
        >
          <button
            type="button"
            className="bento-card"
            onClick={() => onOpenModal("s1-format")}
            data-modal="s1-format"
          >
            <div>
              <div className="card-top">
                <span className="card-badge badge-teal">
                  Online Format &amp; Roles
                </span>
                <span
                  className="card-icon"
                  style={{
                    background: "rgba(0,109,119,0.1)",
                    color: "var(--teal)",
                  }}
                >
                  <i className="fa-solid fa-video" />
                </span>
              </div>
              <h3 className="card-title">All-Online Facilitation Team</h3>
              <p className="card-body">
                Everyone joins online. Jonathan leads plenary, Mia hosts chat,
                breakouts &amp; board, and Kristina joins as observer.
              </p>
            </div>
            <div className="card-footer-hint">
              <span>Online Roles</span>
              <i className="fa-solid fa-chevron-right" />
            </div>
          </button>

          <button
            type="button"
            className="bento-card"
            onClick={() => onOpenModal("s1-tease")}
            data-modal="s1-tease"
            style={{ borderTop: "4px solid var(--blue)" }}
          >
            <div>
              <div className="card-top">
                <span className="card-badge badge-blue">Cold-Open Tease</span>
                <span
                  className="card-icon"
                  style={{
                    background: "rgba(0,79,255,0.1)",
                    color: "var(--blue)",
                  }}
                >
                  <i className="fa-solid fa-mobile-screen-button" />
                </span>
              </div>
              <h3 className="card-title">Starting in the Deep End</h3>
              <p className="card-body">
                Grab your devices—we are starting in the deep end before we look
                at the agenda. Trust the process!
              </p>
            </div>
            <div className="card-footer-hint">
              <span>What&apos;s Next</span>
              <i className="fa-solid fa-chevron-right" />
            </div>
          </button>

          <button
            type="button"
            className="bento-card"
            onClick={() => onOpenModal("s1-journey")}
            data-modal="s1-journey"
          >
            <div>
              <div className="card-top">
                <span className="card-badge badge-green">Two-Part Journey</span>
                <span
                  className="card-icon"
                  style={{
                    background: "rgba(114,214,0,0.15)",
                    color: "#3F7A00",
                  }}
                >
                  <i className="fa-solid fa-route" />
                </span>
              </div>
              <h3 className="card-title">Dec 9 &rarr; Jan 26–27, 2027</h3>
              <p className="card-body">
                Dec 9 Online Visioning sets up our 1.5-day In-Person Strategy
                Retreat in Metro Manila next month.
              </p>
            </div>
            <div className="card-footer-hint">
              <span>Two-Part Arc</span>
              <i className="fa-solid fa-chevron-right" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

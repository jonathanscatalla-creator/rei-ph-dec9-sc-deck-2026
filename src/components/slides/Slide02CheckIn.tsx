"use client";

import { ReiLogoPill } from "../ReiLogoPill";

interface Slide02CheckInProps {
  isActive: boolean;
}

export function Slide02CheckIn({ isActive }: Slide02CheckInProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      data-slide="2"
      id="slide-2"
    >
      <div className="consortium-strip" />
      <div className="slide-inner">
        <div className="slide-header">
          <div className="header-text">
            <div className="kicker">
              Segment 1 <span className="kicker-pill">Check-In</span>
            </div>
            <h2 className="slide-title">Check-In</h2>
          </div>
          <ReiLogoPill />
        </div>

        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px 0",
          }}
        >
          <div
            className="bento-card bento-hub-dark"
            style={{
              width: "100%",
              maxWidth: 1020,
              minHeight: 540,
              border: "2px dashed rgba(56, 189, 248, 0.55)",
              borderRadius: 22,
              padding: "64px 72px",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 26,
              cursor: "default",
            }}
          >
            <span
              className="card-badge badge-dark-accent"
              style={{
                padding: "8px 16px",
                fontSize: 14,
                letterSpacing: "0.12em",
              }}
            >
              <i className="fa-solid fa-display" /> CHECK-IN · LIVE SCREEN
              SWITCH
            </span>
            <h3
              style={{
                fontSize: 64,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                lineHeight: 1.08,
              }}
            >
              Congratulations, Secretary!
            </h3>
            <p
              className="muted-on-dark"
              style={{ fontSize: 24, lineHeight: 1.4, maxWidth: 720 }}
            >
              Switching screens to the live interactive check-in app.
            </p>
            <span
              style={{
                marginTop: 14,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 18px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                fontFamily: "var(--font-barlow), Barlow, sans-serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#CBD5E1",
                textTransform: "uppercase",
              }}
            >
              10 MIN · ONLINE CHECK-IN
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

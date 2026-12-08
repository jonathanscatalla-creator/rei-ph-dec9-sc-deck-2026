"use client";

import { HorizonKey } from "@/data/deckData";
import { ReiLogoPill } from "../ReiLogoPill";

interface Slide03ThreeHorizonsProps {
  isActive: boolean;
  highlightedHorizon: HorizonKey | null;
  onHighlightHorizon: (hKey: HorizonKey | null) => void;
  onSelectHorizon: (hKey: HorizonKey) => void;
}

export function Slide03ThreeHorizons({
  isActive,
  highlightedHorizon,
  onHighlightHorizon,
  onSelectHorizon,
}: Slide03ThreeHorizonsProps) {
  const curveClass = (hKey: HorizonKey) => {
    if (!highlightedHorizon) return "h-curve";
    return highlightedHorizon === hKey
      ? "h-curve highlighted"
      : "h-curve dimmed";
  };

  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      data-slide="3"
      id="slide-3"
    >
      <div className="consortium-strip" />
      <div className="slide-inner">
        <div className="slide-header">
          <div className="header-text">
            <div className="kicker">
              The Framework Behind Your Moves{" "}
              <span className="kicker-pill">The Reveal</span>
            </div>
            <h2 className="slide-title">The Three Horizons Model</h2>
          </div>
          <ReiLogoPill />
        </div>

        <div className="bento-grid" style={{ gridTemplateRows: "1.2fr 1fr auto" }}>
          {/* Top Hub: Interactive SVG Curve */}
          <div
            className="bento-card bento-hub"
            style={{
              borderLeftColor: "var(--teal)",
              padding: "16px 26px",
              cursor: "default",
            }}
            data-no-modal="true"
            onMouseLeave={() => onHighlightHorizon(null)}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span className="card-badge badge-teal">
                Three Horizons Trajectory
              </span>
              <span
                style={{
                  fontFamily: "var(--font-barlow), Barlow, sans-serif",
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "var(--slate)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                Y-Axis: Prevalence &nbsp;|&nbsp; X-Axis: Time
              </span>
            </div>

            <svg
              id="three-horizons-svg"
              viewBox="0 0 1240 265"
              style={{ width: "100%", height: 225, display: "block" }}
            >
              {/* Axes */}
              <line
                x1="48"
                y1="230"
                x2="1200"
                y2="230"
                stroke="#CBD5E1"
                strokeWidth="2"
              />
              <line
                x1="48"
                y1="18"
                x2="48"
                y2="230"
                stroke="#CBD5E1"
                strokeWidth="2"
              />
              {/* Dividers */}
              <line
                x1="435"
                y1="20"
                x2="435"
                y2="230"
                stroke="#E2E8F0"
                strokeWidth="2"
                strokeDasharray="6,6"
              />
              <line
                x1="825"
                y1="20"
                x2="825"
                y2="230"
                stroke="#E2E8F0"
                strokeWidth="2"
                strokeDasharray="6,6"
              />
              {/* Phase Labels */}
              <text
                x="240"
                y="255"
                textAnchor="middle"
                fontFamily="Barlow, sans-serif"
                fontSize="15"
                fontWeight="700"
                fill="#64748B"
              >
                NOW (2024–2026)
              </text>
              <text
                x="630"
                y="255"
                textAnchor="middle"
                fontFamily="Barlow, sans-serif"
                fontSize="15"
                fontWeight="700"
                fill="#64748B"
              >
                NEAR FUTURE (2027–2028)
              </text>
              <text
                x="1015"
                y="255"
                textAnchor="middle"
                fontFamily="Barlow, sans-serif"
                fontSize="15"
                fontWeight="700"
                fill="#64748B"
              >
                FAR FUTURE (2030)
              </text>

              {/* H1 Curve (Hillside Ochre #A67A41) */}
              <path
                className={curveClass("h1")}
                data-horizon="h1"
                onMouseEnter={() => onHighlightHorizon("h1")}
                onClick={() => onSelectHorizon("h1")}
                d="M 70 65 C 260 42, 420 120, 620 182 C 780 218, 980 214, 1170 216"
                fill="none"
                stroke="#A67A41"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle
                className={curveClass("h1")}
                data-horizon="h1"
                onMouseEnter={() => onHighlightHorizon("h1")}
                onClick={() => onSelectHorizon("h1")}
                cx="1170"
                cy="216"
                r="7"
                fill="#A67A41"
              />
              <text
                x="100"
                y="48"
                fontFamily="Barlow, sans-serif"
                fontSize="14.5"
                fontWeight="800"
                fill="#A67A41"
              >
                H1 · BUSINESS AS USUAL &rarr; ELEMENTS TO KEEP
              </text>

              {/* H2 Curve (Global Blue #004FFF) */}
              <path
                className={curveClass("h2")}
                data-horizon="h2"
                onMouseEnter={() => onHighlightHorizon("h2")}
                onClick={() => onSelectHorizon("h2")}
                d="M 205 202 C 365 198, 468 50, 628 50 C 788 50, 882 192, 1060 192"
                fill="none"
                stroke="#004FFF"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="14,9"
              />
              <circle
                className={curveClass("h2")}
                data-horizon="h2"
                onMouseEnter={() => onHighlightHorizon("h2")}
                onClick={() => onSelectHorizon("h2")}
                cx="1060"
                cy="192"
                r="7"
                fill="#004FFF"
              />
              <text
                x="628"
                y="34"
                textAnchor="middle"
                fontFamily="Barlow, sans-serif"
                fontSize="14.5"
                fontWeight="800"
                fill="#004FFF"
              >
                H2 · EMERGING INNOVATIONS &amp; BRIDGES (JAN 26–27)
              </text>

              {/* H3 Curve (Ecological Teal #006D77) */}
              <path
                className={curveClass("h3")}
                data-horizon="h3"
                onMouseEnter={() => onHighlightHorizon("h3")}
                onClick={() => onSelectHorizon("h3")}
                d="M 90 216 C 335 218, 520 205, 680 132 C 835 62, 990 52, 1170 52"
                fill="none"
                stroke="#006D77"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle
                className={curveClass("h3")}
                data-horizon="h3"
                onMouseEnter={() => onHighlightHorizon("h3")}
                onClick={() => onSelectHorizon("h3")}
                cx="1170"
                cy="52"
                r="7"
                fill="#006D77"
              />
              <text
                x="1005"
                y="38"
                textAnchor="middle"
                fontFamily="Barlow, sans-serif"
                fontSize="14.5"
                fontWeight="800"
                fill="#006D77"
              >
                H3 · SEEDS OF CHANGE &rarr; NEW PARADIGMS
              </text>
            </svg>
          </div>

          {/* 3 Horizon Spoke Cards */}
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
              onMouseEnter={() => onHighlightHorizon("h1")}
              onMouseLeave={() => onHighlightHorizon(null)}
              onClick={() => onSelectHorizon("h1")}
              data-modal="s3-h1"
              data-horizon-card="h1"
              style={{ borderTop: "5px solid var(--ochre)" }}
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-ochre">Horizon 1 · Now</span>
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
                <h3 className="card-title">H1 · Voice of Stability (Now)</h3>
                <p className="card-body">
                  Keeps the lights on, protects credibility, manages operational
                  risk, and identifies Elements to Keep.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Explore H1 in REI PH</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onMouseEnter={() => onHighlightHorizon("h2")}
              onMouseLeave={() => onHighlightHorizon(null)}
              onClick={() => onSelectHorizon("h2")}
              data-modal="s3-h2"
              data-horizon-card="h2"
              style={{ borderTop: "5px solid var(--blue)" }}
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-blue">
                    Horizon 2 · Near Future
                  </span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,79,255,0.1)",
                      color: "var(--blue)",
                    }}
                  >
                    <i className="fa-solid fa-bridge" />
                  </span>
                </div>
                <h3 className="card-title">H2 · Voice of Transition</h3>
                <p className="card-body">
                  Builds practical bridges, pilots, policy reforms, and bankable
                  pathways. <em>(Primary focus for Jan 26–27, 2027.)</em>
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Explore H2 in REI PH</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>

            <button
              type="button"
              className="bento-card"
              onMouseEnter={() => onHighlightHorizon("h3")}
              onMouseLeave={() => onHighlightHorizon(null)}
              onClick={() => onSelectHorizon("h3")}
              data-modal="s3-h3"
              data-horizon-card="h3"
              style={{ borderTop: "5px solid var(--teal)" }}
            >
              <div>
                <div className="card-top">
                  <span className="card-badge badge-teal">
                    Horizon 3 · Far Future
                  </span>
                  <span
                    className="card-icon"
                    style={{
                      background: "rgba(0,109,119,0.12)",
                      color: "var(--teal)",
                    }}
                  >
                    <i className="fa-solid fa-seedling" />
                  </span>
                </div>
                <h3 className="card-title">H3 · Voice of Transformation</h3>
                <p className="card-body">
                  Spots Seeds of Change and imagines regenerative 2030 paradigms
                  beyond incrementalism.
                </p>
              </div>
              <div className="card-footer-hint">
                <span>Explore H3 in REI PH</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>
          </div>

          {/* Bottom Framing Strip */}
          <div
            style={{
              background: "var(--navy)",
              color: "#FFFFFF",
              borderRadius: 12,
              padding: "13px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              fontSize: 16.5,
              fontWeight: 600,
            }}
          >
            <i className="fa-solid fa-compass" style={{ color: "#9EF03C" }} />
            <span>
              Today stays in <strong>H1 (2026 Reality)</strong> and{" "}
              <strong>H3 (2030 Ambition)</strong>.{" "}
              <strong>
                H2 pathways, portfolio evolution, and budgets
              </strong>{" "}
              wait for January.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

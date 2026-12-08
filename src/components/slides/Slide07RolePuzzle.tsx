"use client";

import { ORG_PUZZLE_TILES } from "@/data/deckData";
import { ReiLogoPill } from "../ReiLogoPill";

interface Slide07RolePuzzleProps {
  isActive: boolean;
  onOpenModal: (key: string) => void;
}

export function Slide07RolePuzzle({
  isActive,
  onOpenModal,
}: Slide07RolePuzzleProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      data-slide="7"
      id="slide-7"
    >
      <div className="consortium-strip" />
      <div className="slide-inner">
        <div className="slide-header">
          <div className="header-text">
            <div className="kicker">
              Segment 4 · 30 Minutes{" "}
              <span className="kicker-pill">
                15m Org Regroup + 15m Live Links
              </span>
            </div>
            <h2 className="slide-title">
              Organisational Impact: 7-Org 2030 Role Puzzle
            </h2>
          </div>
          <ReiLogoPill />
        </div>

        <div className="bento-grid" style={{ gridTemplateRows: "155px 1fr" }}>
          {/* Top Hub: Aspirational Framing */}
          <button
            type="button"
            className="bento-card bento-hub"
            onClick={() => onOpenModal("s7-hub")}
            data-modal="s7-hub"
            style={{
              borderLeftColor: "var(--blue)",
              flexDirection: "row",
              alignItems: "center",
              gap: 32,
              padding: "20px 26px",
            }}
          >
            <div style={{ flex: 1.65, minWidth: 0 }}>
              <span
                className="card-badge badge-blue"
                style={{ marginBottom: 6 }}
              >
                Aspirational 2030 Framing
              </span>
              <h3
                className="card-title"
                style={{ fontSize: 24, marginBottom: 0 }}
              >
                Not what your org currently has capacity to do—what do you HOPE
                your org&apos;s role in REI PH will be in 2030?
              </h3>
            </div>
            <div
              style={{
                flex: 1,
                background: "var(--cream)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "13px 16px",
                fontSize: 15,
                color: "var(--navy)",
                lineHeight: 1.4,
              }}
            >
              <strong>Timing:</strong> 15m org regroup on your digital tile +
              15m live plenary collaboration link mapping.
            </div>
          </button>

          {/* 7 Clickable Org Puzzle Tiles + 1 Spark Examples Card (4x2 Grid) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gridTemplateRows: "repeat(2, 1fr)",
              gap: 16,
              minHeight: 0,
              minWidth: 0,
            }}
          >
            {ORG_PUZZLE_TILES.map((tile) => (
              <button
                key={tile.modalKey}
                type="button"
                className="bento-card"
                onClick={() => onOpenModal(tile.modalKey)}
                data-modal={tile.modalKey}
                style={{ padding: "20px 22px" }}
              >
                <div>
                  <div className="card-top" style={{ marginBottom: 8 }}>
                    <span className={`card-badge ${tile.badgeClass}`}>
                      {tile.tileLabel}
                    </span>
                    <i
                      className="fa-solid fa-puzzle-piece"
                      style={{ color: tile.iconColor, fontSize: 19 }}
                    />
                  </div>
                  <h3 className="card-title" style={{ fontSize: 21 }}>
                    {tile.name}
                  </h3>
                  <p className="card-body" style={{ fontSize: 15 }}>
                    {tile.summary}
                  </p>
                </div>
                <div
                  className="card-footer-hint"
                  style={{ marginTop: 10, paddingTop: 8 }}
                >
                  <span>2030 Role Prompt</span>
                  <i className="fa-solid fa-chevron-right" />
                </div>
              </button>
            ))}

            <button
              type="button"
              className="bento-card bento-hub-dark"
              onClick={() => onOpenModal("s7-spark")}
              data-modal="s7-spark"
              style={{ padding: "20px 22px" }}
            >
              <div>
                <div className="card-top" style={{ marginBottom: 8 }}>
                  <span className="card-badge badge-dark-accent">
                    <i className="fa-solid fa-sparkles" /> Spark Examples
                  </span>
                </div>
                <h3
                  className="card-title"
                  style={{ fontSize: 19, color: "#FFFFFF" }}
                >
                  Sample 2030 Links
                </h3>
                <p
                  className="muted-on-dark"
                  style={{ fontSize: 14.5, lineHeight: 1.42 }}
                >
                  CentRE &amp; Oxfam lead co-ownership research; FES, OEP &amp;
                  Forum launch Responsible Data Forum.
                </p>
              </div>
              <div
                className="card-footer-hint"
                style={{ marginTop: 10, paddingTop: 8 }}
              >
                <span>More Ideas</span>
                <i className="fa-solid fa-chevron-right" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

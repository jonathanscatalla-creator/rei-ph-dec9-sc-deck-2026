"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SLIDE_PILLS, TOTAL_SLIDES } from "@/data/deckData";

import { ParticipantProfile } from "./ParticipantLoginModal";

interface StageShellProps {
  currentSlide: number;
  notesOpen: boolean;
  isFacilitator: boolean;
  participant: ParticipantProfile | null;
  onGoToSlide: (slideNum: number) => void;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onToggleNotes: () => void;
  rosterOpen: boolean;
  participantCount: number;
  onToggleRoster: () => void;
  onPrint: () => void;
  onExportCsv: () => void;
  exportingCsv: boolean;
  onOpenFacilitatorLogin: () => void;
  onLogoutFacilitator: () => void;
  onEditParticipant: () => void;
  children: React.ReactNode;
}

export function StageShell({
  currentSlide,
  notesOpen,
  isFacilitator,
  participant,
  onGoToSlide,
  onPrevSlide,
  onNextSlide,
  onToggleNotes,
  rosterOpen,
  participantCount,
  onToggleRoster,
  onPrint,
  onExportCsv,
  exportingCsv,
  onOpenFacilitatorLogin,
  onLogoutFacilitator,
  onEditParticipant,
  children,
}: StageShellProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const resizeStage = useCallback(() => {
    if (document.body.classList.contains("print-mode")) return;
    const vp = viewportRef.current;
    const vw = vp ? vp.clientWidth : window.innerWidth;
    const vh = vp ? vp.clientHeight : window.innerHeight;
    const scale = Math.min(vw / 1440, vh / 1080);
    document.documentElement.style.setProperty("--stage-scale", String(scale));
  }, []);

  const scheduleFullscreenResize = useCallback(() => {
    resizeStage();
    requestAnimationFrame(resizeStage);
    setTimeout(resizeStage, 100);
    setTimeout(resizeStage, 300);
  }, [resizeStage]);

  const checkFullscreen = useCallback(() => {
    const doc = document as Document & { webkitFullscreenElement?: Element };
    return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const doc = document as Document & {
      webkitFullscreenElement?: Element;
      webkitExitFullscreen?: () => Promise<void>;
    };
    const el = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };
    if (!checkFullscreen()) {
      const req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (req) Promise.resolve(req.call(el)).catch(() => {});
    } else {
      const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (exit) Promise.resolve(exit.call(doc)).catch(() => {});
    }
  }, [checkFullscreen]);

  useEffect(() => {
    const vpEl = viewportRef.current;
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(resizeStage);
      ro.observe(document.documentElement);
      if (vpEl) ro.observe(vpEl);
    }

    const handleFullscreenChange = () => {
      setIsFullscreen(checkFullscreen());
      scheduleFullscreenResize();
    };

    window.addEventListener("resize", resizeStage);
    window.addEventListener("orientationchange", scheduleFullscreenResize);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);

    setIsFullscreen(checkFullscreen());
    resizeStage();
    const timer = setTimeout(resizeStage, 50);

    return () => {
      clearTimeout(timer);
      ro?.disconnect();
      window.removeEventListener("resize", resizeStage);
      window.removeEventListener("orientationchange", scheduleFullscreenResize);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
    };
  }, [checkFullscreen, resizeStage, scheduleFullscreenResize]);

  return (
    <div id="viewport" ref={viewportRef}>
      <div
        id="stage"
        role="application"
        aria-label="REI Philippines Steering Committee Interactive Presentation"
      >
        {children}

        {/* Subtle Participant Identity Pill (lower-left when not facilitator) */}
        {!isFacilitator && participant && (
          <button
            type="button"
            id="btn-participant-badge"
            onClick={onEditParticipant}
            title="Edit Nickname or Organization"
            style={{
              position: "absolute",
              left: 24,
              bottom: 18,
              zIndex: 40,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 12px",
              borderRadius: 8,
              border: "1px solid rgba(25, 43, 65, 0.14)",
              background: "rgba(255, 255, 255, 0.78)",
              color: "var(--navy)",
              fontFamily: "var(--font-barlow), Barlow, sans-serif",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <i
              className="fa-solid fa-user-check"
              style={{ color: "var(--teal)", fontSize: 12 }}
            />
            <span>{participant.nickname}</span>
            <span style={{ color: "var(--slate)", fontWeight: 600 }}>
              · {participant.organization}
            </span>
          </button>
        )}

        {/* Subtle Facilitator Login Trigger (lower-right corner of Slide 1 only) */}
        {!isFacilitator && currentSlide === 1 && (
          <button
            type="button"
            id="btn-facilitator-login"
            onClick={onOpenFacilitatorLogin}
            title="Facilitator Login"
            aria-label="Facilitator Login"
            style={{
              position: "absolute",
              right: 24,
              bottom: 18,
              zIndex: 40,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              borderRadius: 8,
              border: "1px solid rgba(25, 43, 65, 0.14)",
              background: "rgba(255, 255, 255, 0.65)",
              color: "rgba(71, 85, 105, 0.72)",
              fontFamily: "var(--font-barlow), Barlow, sans-serif",
              fontSize: 12.5,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
          >
            <i className="fa-solid fa-lock" style={{ fontSize: 11 }} />
            <span>Facilitator</span>
          </button>
        )}

        {/* Stage-embedded Bottom Control Bar (Facilitator Only) */}
        {isFacilitator && (
          <nav id="stage-controls" aria-label="Presentation Navigation">
            <div className="ctrl-group">
              <button
                type="button"
                className="ctrl-btn"
                id="btn-prev"
                onClick={onPrevSlide}
                title="Previous Slide (Left Arrow)"
              >
                <i className="fa-solid fa-arrow-left" /> Prev
              </button>
              <span className="slide-counter" id="slide-counter">
                Slide {currentSlide} / {TOTAL_SLIDES}
              </span>
              <button
                type="button"
                className="ctrl-btn"
                id="btn-next"
                onClick={onNextSlide}
                title="Next Slide (Right Arrow / Space)"
              >
                Next <i className="fa-solid fa-arrow-right" />
              </button>
            </div>

            <div className="slide-pills" id="slide-pills">
              {SLIDE_PILLS.map((pill) => (
                <button
                  key={pill.num}
                  type="button"
                  className={`slide-pill${currentSlide === pill.num ? " active" : ""}`}
                  data-goto={pill.num}
                  onClick={() => onGoToSlide(pill.num)}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="ctrl-group">
              <button
                type="button"
                className={`ctrl-btn${notesOpen ? " active-btn" : ""}`}
                id="btn-notes"
                onClick={onToggleNotes}
                title="Speaker Notes (N)"
              >
                <i className="fa-solid fa-note-sticky" /> Notes (N)
              </button>
              <button
                type="button"
                className={`ctrl-btn${rosterOpen ? " active-btn" : ""}`}
                id="btn-roster"
                onClick={onToggleRoster}
                title="View Logged-In Participants"
              >
                <i className="fa-solid fa-users" /> {participantCount}
              </button>
              <button
                type="button"
                className="ctrl-btn"
                id="btn-print"
                onClick={onPrint}
                title="Print / PDF Mode (P)"
              >
                <i className="fa-solid fa-file-pdf" /> PDF (P)
              </button>
              <button
                type="button"
                className="ctrl-btn"
                id="btn-export-csv"
                onClick={onExportCsv}
                disabled={exportingCsv}
                title="Download all Slide 5 & Slide 7 reflections as CSV"
              >
                <i className="fa-solid fa-file-csv" />{" "}
                {exportingCsv ? "Exporting..." : "CSV"}
              </button>
              <button
                type="button"
                className={`ctrl-btn${isFullscreen ? " active-btn" : ""}`}
                id="btn-fullscreen"
                onClick={toggleFullscreen}
                title="Fullscreen (F)"
              >
                <i
                  className={`fa-solid ${isFullscreen ? "fa-compress" : "fa-expand"}`}
                />{" "}
                {isFullscreen ? "Exit Fullscreen (F)" : "Fullscreen (F)"}
              </button>
              <button
                type="button"
                className="ctrl-btn"
                id="btn-facilitator-logout"
                onClick={onLogoutFacilitator}
                title="Exit Facilitator Mode"
                aria-label="Exit Facilitator Mode"
              >
                <i className="fa-solid fa-lock" />
              </button>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}

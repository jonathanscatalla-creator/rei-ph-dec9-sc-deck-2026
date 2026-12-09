"use client";

import { ActiveParticipant } from "@/lib/participantsStore";

interface ParticipantsRosterDrawerProps {
  isOpen: boolean;
  participants: ActiveParticipant[];
  onClose: () => void;
}

export function ParticipantsRosterDrawer({
  isOpen,
  participants,
  onClose,
}: ParticipantsRosterDrawerProps) {
  if (!isOpen) return null;

  return (
    <aside
      id="roster-drawer"
      aria-live="polite"
      style={{
        position: "absolute",
        right: 52,
        bottom: 78,
        width: 440,
        maxHeight: 520,
        background: "#132234",
        color: "#F8FAFC",
        border: "1px solid #2b4563",
        borderRadius: 14,
        padding: "18px 22px",
        zIndex: 55,
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "var(--font-barlow), Barlow, sans-serif",
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#9EF03C",
          }}
        >
          <i className="fa-solid fa-users" />
          <span>Logged In ({participants.length})</span>
        </div>
        <button
          type="button"
          className="ctrl-btn"
          onClick={onClose}
          style={{
            background: "#1e3550",
            color: "#fff",
            borderColor: "#35567c",
            padding: "4px 10px",
            fontSize: 13,
          }}
        >
          Close
        </button>
      </div>

      <div
        style={{
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          maxHeight: 420,
        }}
      >
        {participants.length === 0 ? (
          <p
            style={{
              fontSize: 14.5,
              color: "#CBD5E1",
              fontStyle: "italic",
              padding: "6px 0",
            }}
          >
            No participants logged in yet.
          </p>
        ) : (
          participants.map((p) => (
            <div
              key={p.session_id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                padding: "9px 12px",
                borderRadius: 10,
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#72D600",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-barlow), Barlow, sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#FFFFFF",
                  }}
                >
                  {p.nickname}
                </span>
              </div>
              <span
                style={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: "#93C5FD",
                  background: "rgba(56, 189, 248, 0.14)",
                  padding: "3px 9px",
                  borderRadius: 6,
                  whiteSpace: "nowrap",
                }}
              >
                {p.organization}
              </span>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}

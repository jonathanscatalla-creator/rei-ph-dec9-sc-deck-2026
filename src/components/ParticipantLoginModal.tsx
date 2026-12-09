"use client";

import { useEffect, useRef, useState } from "react";
import { PARTICIPANT_ORGANIZATIONS } from "@/data/deckData";

export interface ParticipantProfile {
  nickname: string;
  organization: string;
}

interface ParticipantLoginModalProps {
  isOpen: boolean;
  initialProfile: ParticipantProfile | null;
  onSubmit: (profile: ParticipantProfile) => void;
  onOpenFacilitatorLogin: () => void;
  onClose?: () => void;
}

export function ParticipantLoginModal({
  isOpen,
  initialProfile,
  onSubmit,
  onOpenFacilitatorLogin,
  onClose,
}: ParticipantLoginModalProps) {
  const [nickname, setNickname] = useState(initialProfile?.nickname ?? "");
  const [organization, setOrganization] = useState(
    initialProfile?.organization ?? ""
  );
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setNickname(initialProfile?.nickname ?? "");
      setOrganization(initialProfile?.organization ?? "");
      setError(null);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [initialProfile, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nickname.trim();
    if (!trimmed) {
      setError("Please enter your nickname.");
      inputRef.current?.focus();
      return;
    }
    if (!organization) {
      setError("Please select your organization.");
      return;
    }
    setError(null);
    onSubmit({ nickname: trimmed, organization });
  };

  return (
    <div
      id="participant-login-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="participant-login-title"
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(15, 27, 42, 0.72)",
        backdropFilter: "blur(5px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 65,
        padding: 48,
      }}
    >
      <div
        style={{
          width: 520,
          maxWidth: "100%",
          background: "var(--white)",
          borderRadius: 18,
          border: "1px solid var(--border)",
          boxShadow: "0 30px 80px rgba(15, 27, 42, 0.4)",
          overflow: "hidden",
        }}
      >
        <div className="modal-header" style={{ padding: "22px 28px" }}>
          <div>
            <div className="kicker" style={{ marginBottom: 4, fontSize: 13 }}>
              REI Philippines · Dec 9, 2026
            </div>
            <h3
              id="participant-login-title"
              style={{ fontSize: 28, fontWeight: 800, color: "var(--navy)" }}
            >
              Welcome! Join the Session
            </h3>
          </div>
          {onClose && (
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} style={{ padding: "24px 28px" }}>
          <div style={{ marginBottom: 18 }}>
            <label
              htmlFor="participant-nickname-input"
              style={{
                display: "block",
                fontFamily: "var(--font-barlow), Barlow, sans-serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--slate)",
                marginBottom: 8,
              }}
            >
              Your Nickname
            </label>
            <input
              ref={inputRef}
              id="participant-nickname-input"
              type="text"
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g., Ana, Marco, Liza"
              autoComplete="off"
              style={{
                width: "100%",
                padding: "12px 14px",
                fontSize: 17,
                fontWeight: 600,
                borderRadius: 10,
                border: "1.5px solid var(--border)",
                color: "var(--navy)",
                background: "#F8FAFC",
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <label
              htmlFor="participant-org-select"
              style={{
                display: "block",
                fontFamily: "var(--font-barlow), Barlow, sans-serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--slate)",
                marginBottom: 8,
              }}
            >
              Organization
            </label>
            <select
              id="participant-org-select"
              value={organization}
              onChange={(e) => {
                setOrganization(e.target.value);
                if (error) setError(null);
              }}
              style={{
                width: "100%",
                padding: "12px 14px",
                fontSize: 17,
                fontWeight: 600,
                borderRadius: 10,
                border: "1.5px solid var(--border)",
                color: organization ? "var(--navy)" : "var(--slate)",
                background: "#F8FAFC",
                outline: "none",
                cursor: "pointer",
              }}
            >
              <option value="" disabled>
                Select your organization...
              </option>
              {PARTICIPANT_ORGANIZATIONS.map((org) => (
                <option key={org} value={org}>
                  {org}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p
              role="alert"
              style={{
                marginBottom: 14,
                fontSize: 14,
                fontWeight: 700,
                color: "#DC2626",
              }}
            >
              {error}
            </p>
          )}

          <div
            style={{
              marginTop: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <button
              type="button"
              onClick={onOpenFacilitatorLogin}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--slate)",
                fontFamily: "var(--font-barlow), Barlow, sans-serif",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.04em",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              <i className="fa-solid fa-lock" style={{ marginRight: 5 }} />
              Facilitator Login
            </button>

            <button
              type="submit"
              className="ctrl-btn active-btn"
              style={{ padding: "10px 22px", fontSize: 15 }}
            >
              Join Session <i className="fa-solid fa-arrow-right" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

interface FacilitatorLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const FACILITATOR_CODE = "REI2026";

export function FacilitatorLoginModal({
  isOpen,
  onClose,
  onSuccess,
}: FacilitatorLoginModalProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setCode("");
      setError(null);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim() === FACILITATOR_CODE) {
      setError(null);
      onSuccess();
    } else {
      setError("Invalid facilitator code. Please try again.");
      inputRef.current?.select();
    }
  };

  return (
    <div
      id="facilitator-login-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="facilitator-login-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(15, 27, 42, 0.62)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 70,
        padding: 48,
      }}
    >
      <div
        style={{
          width: 460,
          maxWidth: "100%",
          background: "var(--white)",
          borderRadius: 18,
          border: "1px solid var(--border)",
          boxShadow: "0 30px 80px rgba(15, 27, 42, 0.35)",
          overflow: "hidden",
        }}
      >
        <div className="modal-header" style={{ padding: "20px 26px" }}>
          <div>
            <div className="kicker" style={{ marginBottom: 4, fontSize: 13 }}>
              Presenter Controls
            </div>
            <h3
              id="facilitator-login-title"
              style={{ fontSize: 26, fontWeight: 800, color: "var(--navy)" }}
            >
              Facilitator Login
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close facilitator login"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: "24px 26px" }}>
          <label
            htmlFor="facilitator-code-input"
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
            Enter Facilitator Code
          </label>
          <input
            ref={inputRef}
            id="facilitator-code-input"
            type="password"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Enter access code"
            autoComplete="off"
            style={{
              width: "100%",
              padding: "12px 14px",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.08em",
              borderRadius: 10,
              border: error ? "2px solid #DC2626" : "1.5px solid var(--border)",
              color: "var(--navy)",
              background: "#F8FAFC",
              outline: "none",
            }}
          />

          {error && (
            <p
              role="alert"
              style={{
                marginTop: 10,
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
              justifyContent: "flex-end",
              gap: 10,
            }}
          >
            <button type="button" className="ctrl-btn" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="ctrl-btn active-btn"
              style={{ padding: "8px 18px" }}
            >
              <i className="fa-solid fa-unlock" /> Unlock Controls
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { REI_LOGO_DATA_URI } from "@/data/deckData";

export function ReiLogoPill() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="rei-logo-fallback">
        <span className="rei-dot" />
        <span>
          RESPONSIBLE ENERGY INITIATIVE{" "}
          <span style={{ color: "#38BDF8" }}>PHILIPPINES</span>
        </span>
      </div>
    );
  }

  return (
    <div className="rei-logo-pill">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/rei-ph-logo.jpg"
        alt="Responsible Energy Initiative Philippines"
        className="rei-logo-img"
        data-rei-logo="true"
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.dataset.svgFallback) {
            img.dataset.svgFallback = "true";
            img.src = REI_LOGO_DATA_URI;
          } else {
            setFailed(true);
          }
        }}
      />
    </div>
  );
}

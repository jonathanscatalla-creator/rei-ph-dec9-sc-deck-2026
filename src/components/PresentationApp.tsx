"use client";

import { useCallback, useEffect, useState } from "react";
import {
  HorizonKey,
  MODAL_DATA,
  SLIDE_MODAL_KEYS,
  TOTAL_SLIDES,
} from "@/data/deckData";
import {
  exportReflectionsToCsv,
  fetchAllReflections,
} from "@/lib/reflectionsStore";
import {
  ActiveParticipant,
  fetchActiveParticipants,
  upsertParticipantPresence,
} from "@/lib/participantsStore";
import { fetchActiveSlide, publishActiveSlide } from "@/lib/slideSyncStore";
import { StageShell } from "./StageShell";
import { SlideDetailModal } from "./SlideDetailModal";
import { SpeakerNotesDrawer } from "./SpeakerNotesDrawer";
import { ParticipantsRosterDrawer } from "./ParticipantsRosterDrawer";
import { FacilitatorLoginModal } from "./FacilitatorLoginModal";
import {
  ParticipantLoginModal,
  ParticipantProfile,
} from "./ParticipantLoginModal";
import {
  Slide01Cover,
  Slide02CheckIn,
  Slide03ThreeHorizons,
  Slide04Agenda,
  Slide05H1Baseline,
  Slide06ReiNews,
  Slide07RolePuzzle,
  Slide08Announcements,
  Slide09Handoff,
} from "./slides";

function parseSlideFromHash(): number | null {
  if (typeof window === "undefined") return null;
  const match = window.location.hash.match(/^#slide-([1-9])$/);
  if (!match) return null;
  const num = Number(match[1]);
  return num >= 1 && num <= TOTAL_SLIDES ? num : null;
}

const FACILITATOR_STORAGE_KEY = "rei_ph_facilitator_auth";
const PARTICIPANT_STORAGE_KEY = "rei_ph_participant_profile";
const SESSION_ID_STORAGE_KEY = "rei_ph_session_id";

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    const existing = window.sessionStorage.getItem(SESSION_ID_STORAGE_KEY);
    if (existing) return existing;
    const created =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(SESSION_ID_STORAGE_KEY, created);
    return created;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

export function PresentationApp() {
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [rosterOpen, setRosterOpen] = useState<boolean>(false);
  const [activeParticipants, setActiveParticipants] = useState<
    ActiveParticipant[]
  >([]);
  const [activeModalKey, setActiveModalKey] = useState<string | null>(null);
  const [highlightedHorizon, setHighlightedHorizon] =
    useState<HorizonKey | null>(null);
  const [isFacilitator, setIsFacilitator] = useState<boolean>(false);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [participant, setParticipant] = useState<ParticipantProfile | null>(
    null
  );
  const [participantModalOpen, setParticipantModalOpen] =
    useState<boolean>(false);

  const handleParticipantSubmit = useCallback((profile: ParticipantProfile) => {
    setParticipant(profile);
    setParticipantModalOpen(false);
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(
          PARTICIPANT_STORAGE_KEY,
          JSON.stringify(profile)
        );
      } catch {
        // Ignore storage errors
      }
      const sessionId = getOrCreateSessionId();
      upsertParticipantPresence({
        sessionId,
        nickname: profile.nickname,
        organization: profile.organization,
      });
    }
  }, []);

  const handleFacilitatorLoginSuccess = useCallback(() => {
    setIsFacilitator(true);
    setLoginModalOpen(false);
    setParticipantModalOpen(false);
    publishActiveSlide(currentSlide);
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(FACILITATOR_STORAGE_KEY, "true");
      } catch {
        // Ignore storage errors
      }
    }
  }, [currentSlide]);

  const handleFacilitatorLogout = useCallback(() => {
    setIsFacilitator(false);
    setNotesOpen(false);
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.removeItem(FACILITATOR_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const goToSlide = useCallback(
    (num: number) => {
      const clamped = Math.max(1, Math.min(TOTAL_SLIDES, num));
      setCurrentSlide(clamped);
      setActiveModalKey(null);
      setHighlightedHorizon(null);
      if (isFacilitator) {
        publishActiveSlide(clamped);
      }
      if (typeof window !== "undefined") {
        const targetHash = `#slide-${clamped}`;
        if (window.location.hash !== targetHash) {
          window.history.replaceState(null, "", targetHash);
        }
      }
    },
    [isFacilitator]
  );

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  const openModal = useCallback((key: string) => {
    if (!MODAL_DATA[key]) return;
    setActiveModalKey(key);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModalKey(null);
  }, []);

  const selectHorizon = useCallback(
    (hKey: HorizonKey) => {
      setHighlightedHorizon(hKey);
      openModal(`s3-${hKey}`);
    },
    [openModal]
  );

  const slideModalKeys = SLIDE_MODAL_KEYS[currentSlide] ?? [];

  const stepModal = useCallback(
    (delta: number) => {
      if (!activeModalKey) return;
      const idx = slideModalKeys.indexOf(activeModalKey);
      const nextIdx = idx + delta;
      if (nextIdx >= 0 && nextIdx < slideModalKeys.length) {
        const nextKey = slideModalKeys[nextIdx];
        if (nextKey.startsWith("s3-h")) {
          setHighlightedHorizon(nextKey.replace("s3-", "") as HorizonKey);
        }
        setActiveModalKey(nextKey);
      }
    },
    [activeModalKey, slideModalKeys]
  );

  const triggerFullscreen = useCallback(() => {
    const doc = document as Document & {
      webkitFullscreenElement?: Element;
      webkitExitFullscreen?: () => Promise<void>;
    };
    const el = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      const req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (req) Promise.resolve(req.call(el)).catch(() => {});
    } else {
      const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (exit) Promise.resolve(exit.call(doc)).catch(() => {});
    }
  }, []);

  const [exportingCsv, setExportingCsv] = useState<boolean>(false);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleExportCsv = useCallback(async () => {
    if (exportingCsv) return;
    setExportingCsv(true);
    try {
      const entries = await fetchAllReflections();
      const titles: Record<string, string> = {};
      for (const [key, entry] of Object.entries(MODAL_DATA)) {
        titles[key] = entry.title;
      }
      exportReflectionsToCsv(entries, titles);
    } finally {
      setExportingCsv(false);
    }
  }, [exportingCsv]);

  // Initialize from URL hash, ?print=1, facilitator session, and participant session
  useEffect(() => {
    const initialSlide = parseSlideFromHash();
    if (initialSlide) {
      setCurrentSlide(initialSlide);
    }

    const params = new URLSearchParams(window.location.search);
    const isPrint = params.get("print") === "1";
    if (isPrint) {
      document.body.classList.add("print-mode");
    }

    let hasFacilitator = false;
    let hasParticipant = false;
    try {
      if (window.sessionStorage.getItem(FACILITATOR_STORAGE_KEY) === "true") {
        setIsFacilitator(true);
        hasFacilitator = true;
      }
      const savedParticipant = window.sessionStorage.getItem(
        PARTICIPANT_STORAGE_KEY
      );
      if (savedParticipant) {
        const parsed = JSON.parse(savedParticipant) as ParticipantProfile;
        if (parsed?.nickname && parsed?.organization) {
          setParticipant(parsed);
          hasParticipant = true;
        }
      }
    } catch {
      // Ignore storage errors
    }

    if (!isPrint && !hasFacilitator && !hasParticipant) {
      setParticipantModalOpen(true);
    }

    const handleHashChange = () => {
      const hashed = parseSlideFromHash();
      if (hashed) {
        setCurrentSlide(hashed);
        setActiveModalKey(null);
        setHighlightedHorizon(null);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      document.body.classList.remove("print-mode");
    };
  }, []);

  // Global keyboard shortcuts (navigation gated to facilitator mode)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (loginModalOpen) {
        if (e.key === "Escape") {
          setLoginModalOpen(false);
        }
        return;
      }

      if (participantModalOpen) {
        if (e.key === "Escape" && participant) {
          setParticipantModalOpen(false);
        }
        return;
      }

      if (e.key === "Escape") {
        if (activeModalKey) {
          closeModal();
          return;
        }
        if (isFacilitator && notesOpen) {
          setNotesOpen(false);
          return;
        }
      }

      if (isTypingField) return;

      if (activeModalKey) {
        if (e.key === "ArrowLeft") stepModal(-1);
        if (e.key === "ArrowRight") stepModal(1);
        return;
      }

      // Slide navigation & presenter shortcuts require Facilitator Mode
      if (!isFacilitator) return;

      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      } else if (e.key.toLowerCase() === "n") {
        setNotesOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === "p") {
        handlePrint();
      } else if (e.key.toLowerCase() === "f") {
        triggerFullscreen();
      } else if (/^[1-9]$/.test(e.key)) {
        goToSlide(Number(e.key));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    activeModalKey,
    closeModal,
    goToSlide,
    handlePrint,
    isFacilitator,
    loginModalOpen,
    nextSlide,
    notesOpen,
    participant,
    participantModalOpen,
    prevSlide,
    stepModal,
    triggerFullscreen,
  ]);

  // Participant presence heartbeat (every 20s)
  useEffect(() => {
    if (!participant) return;
    const sessionId = getOrCreateSessionId();
    const sendBeat = () => {
      upsertParticipantPresence({
        sessionId,
        nickname: participant.nickname,
        organization: participant.organization,
      });
    };
    sendBeat();
    const timer = setInterval(sendBeat, 20000);
    return () => clearInterval(timer);
  }, [participant]);

  // Facilitator live roster polling (every 5s)
  useEffect(() => {
    if (!isFacilitator) {
      setRosterOpen(false);
      return;
    }
    let cancelled = false;
    const refresh = () => {
      fetchActiveParticipants().then((list) => {
        if (!cancelled) setActiveParticipants(list);
      });
    };
    refresh();
    const timer = setInterval(refresh, 5000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [isFacilitator]);

  // Participant live slide sync (follow facilitator's active slide every 2s)
  useEffect(() => {
    if (isFacilitator) return;
    let cancelled = false;

    const syncSlide = () => {
      fetchActiveSlide().then((remoteSlide) => {
        if (cancelled || !remoteSlide) return;
        setCurrentSlide((prev) => {
          if (prev !== remoteSlide) {
            setActiveModalKey(null);
            setHighlightedHorizon(null);
            if (typeof window !== "undefined") {
              const targetHash = `#slide-${remoteSlide}`;
              if (window.location.hash !== targetHash) {
                window.history.replaceState(null, "", targetHash);
              }
            }
            return remoteSlide;
          }
          return prev;
        });
      });
    };

    syncSlide();
    const timer = setInterval(syncSlide, 2000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [isFacilitator]);

  return (
    <StageShell
      currentSlide={currentSlide}
      notesOpen={notesOpen}
      isFacilitator={isFacilitator}
      participant={participant}
      onGoToSlide={goToSlide}
      onPrevSlide={prevSlide}
      onNextSlide={nextSlide}
      onToggleNotes={() => setNotesOpen((prev) => !prev)}
      rosterOpen={rosterOpen}
      participantCount={activeParticipants.length}
      onToggleRoster={() => setRosterOpen((prev) => !prev)}
      onPrint={handlePrint}
      onExportCsv={handleExportCsv}
      exportingCsv={exportingCsv}
      onOpenFacilitatorLogin={() => setLoginModalOpen(true)}
      onLogoutFacilitator={handleFacilitatorLogout}
      onEditParticipant={() => setParticipantModalOpen(true)}
    >
      <Slide01Cover isActive={currentSlide === 1} onOpenModal={openModal} />
      <Slide02CheckIn isActive={currentSlide === 2} />
      <Slide03ThreeHorizons
        isActive={currentSlide === 3}
        highlightedHorizon={highlightedHorizon}
        onHighlightHorizon={setHighlightedHorizon}
        onSelectHorizon={selectHorizon}
      />
      <Slide04Agenda isActive={currentSlide === 4} onOpenModal={openModal} />
      <Slide05H1Baseline isActive={currentSlide === 5} onOpenModal={openModal} />
      <Slide06ReiNews isActive={currentSlide === 6} onOpenModal={openModal} />
      <Slide07RolePuzzle isActive={currentSlide === 7} onOpenModal={openModal} />
      <Slide08Announcements
        isActive={currentSlide === 8}
        onOpenModal={openModal}
      />
      <Slide09Handoff isActive={currentSlide === 9} onOpenModal={openModal} />

      {isFacilitator && (
        <SpeakerNotesDrawer
          currentSlide={currentSlide}
          isOpen={notesOpen}
          onClose={() => setNotesOpen(false)}
        />
      )}

      {isFacilitator && (
        <ParticipantsRosterDrawer
          isOpen={rosterOpen}
          participants={activeParticipants}
          onClose={() => setRosterOpen(false)}
        />
      )}

      <SlideDetailModal
        activeModalKey={activeModalKey}
        slideModalKeys={slideModalKeys}
        participant={participant}
        isFacilitator={isFacilitator}
        onClose={closeModal}
        onStep={stepModal}
      />

      <ParticipantLoginModal
        isOpen={participantModalOpen}
        initialProfile={participant}
        onSubmit={handleParticipantSubmit}
        onOpenFacilitatorLogin={() => {
          setParticipantModalOpen(false);
          setLoginModalOpen(true);
        }}
        onClose={participant ? () => setParticipantModalOpen(false) : undefined}
      />

      <FacilitatorLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={handleFacilitatorLoginSuccess}
      />
    </StageShell>
  );
}

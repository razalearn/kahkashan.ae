"use client";

import { useCallback, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { motion } from "framer-motion";
import { X, Clock, MapPin, Mail } from "lucide-react";
import { siteContact } from "@/lib/site-contact";

const LEGACY_STORAGE_KEY = "kahkashan-announcement-dismissed";
const DISMISS_EVENT = "kahkashan-announcement-dismiss";

let dismissedThisVisit = false;
const listeners = new Set<() => void>();

function notifyDismissChange() {
  listeners.forEach((listener) => listener());
}

function subscribeToDismiss(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  window.addEventListener(DISMISS_EVENT, onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener(DISMISS_EVENT, onStoreChange);
  };
}

function getDismissedSnapshot() {
  return dismissedThisVisit;
}

function getDismissedServerSnapshot() {
  return false;
}

function getMountedSnapshot() {
  return true;
}

function getMountedServerSnapshot() {
  return false;
}

export function useAnnouncementVisible() {
  const dismissed = useSyncExternalStore(
    subscribeToDismiss,
    getDismissedSnapshot,
    getDismissedServerSnapshot
  );
  const mounted = useSyncExternalStore(
    () => () => {},
    getMountedSnapshot,
    getMountedServerSnapshot
  );
  return mounted && !dismissed;
}

function AnnouncementSegment({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 px-8 shrink-0">
      {children}
      <span className="text-brand-gold/50" aria-hidden="true">
        ✦
      </span>
    </span>
  );
}

function AnnouncementTrack() {
  return (
    <div className="inline-flex items-center shrink-0">
      <AnnouncementSegment>
        <span className="font-semibold text-brand-gold italic">{siteContact.slogan}</span>
      </AnnouncementSegment>
      <AnnouncementSegment>
        <Clock className="w-3.5 h-3.5 text-brand-gold shrink-0" />
        {siteContact.announcementHours}
      </AnnouncementSegment>
      <AnnouncementSegment>
        <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
        {siteContact.announcementLocation}
      </AnnouncementSegment>
      <AnnouncementSegment>
        <Mail className="w-3.5 h-3.5 text-brand-gold shrink-0" />
        <a
          href={`mailto:${siteContact.email}`}
          className="announcement-bar-link hover:text-brand-gold transition-colors"
        >
          {siteContact.email}
        </a>
      </AnnouncementSegment>
    </div>
  );
}

export function AnnouncementBar() {
  const visible = useAnnouncementVisible();

  useEffect(() => {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    sessionStorage.removeItem(LEGACY_STORAGE_KEY);
  }, []);

  const dismiss = useCallback(() => {
    dismissedThisVisit = true;
    notifyDismissChange();
    window.dispatchEvent(new Event(DISMISS_EVENT));
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Site announcement"
      className="announcement-bar fixed top-0 left-0 right-0 z-[60] border-b"
    >
      <div className="relative flex items-center h-9">
        <div className="flex-1 overflow-hidden select-none">
          <motion.div
            className="flex w-max whitespace-nowrap py-2 text-[0.68rem] sm:text-xs announcement-bar-text"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 35,
                ease: "linear",
              },
            }}
          >
            <AnnouncementTrack />
            <div aria-hidden="true">
              <AnnouncementTrack />
            </div>
          </motion.div>
        </div>
        <div className="announcement-bar-fade absolute right-0 top-0 bottom-0 flex items-center pl-10 pr-2 z-10">
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close announcement"
            className="announcement-bar-close flex items-center justify-center w-7 h-7 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

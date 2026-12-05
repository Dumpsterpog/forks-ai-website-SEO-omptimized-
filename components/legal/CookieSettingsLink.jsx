"use client";

import { openConsentSettings } from "@/lib/consent";

// The footer's way back into the cookie choices, so a visitor can change their
// mind without clearing their browser data. Opens ConsentBanner's manage view.
export default function CookieSettingsLink({ className }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className} style={{ background: "none", border: 0, padding: 0, font: "inherit", textAlign: "left", cursor: "pointer" }}>
      Cookie settings
    </button>
  );
}

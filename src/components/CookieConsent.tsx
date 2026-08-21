"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Lecture ponctuelle du localStorage au montage (valeur absente côté
    // serveur) : ce n'est pas une resynchronisation continue, donc le
    // setState direct ici est intentionnel.
    const choice = window.localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!choice) setVisible(true);
  }, []);

  function choose(value: "accepted" | "refused") {
    window.localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Consentement aux cookies"
      className="fixed inset-x-0 z-50 px-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] lg:bottom-4"
    >
      <div className="glass mx-auto flex max-w-md flex-col gap-3 rounded-2xl p-4 shadow-2xl shadow-slate-950/40 sm:max-w-lg sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
          <p className="text-xs leading-relaxed text-slate-300">
            Nous utilisons des cookies pour améliorer votre expérience et
            mesurer l&apos;audience du site. Voir notre{" "}
            <Link href="/mentions-legales" className="underline hover:text-white">
              politique de confidentialité
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("refused")}
            className="flex-1 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 sm:flex-none"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="flex-1 rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-500 sm:flex-none"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}

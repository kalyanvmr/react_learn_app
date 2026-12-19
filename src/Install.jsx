import React, { useState, useEffect } from "react";
import { Download, CircleCheck } from "lucide-react";

// The standalone file and dev server don't use the hosted site's worker.
const hosted = Boolean(document.querySelector('link[rel="manifest"]'));
let promptEvent;
let status = "Preparing this device for offline practice…";
const changed = () => window.dispatchEvent(new Event("reactready-install"));
if (hosted) {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    promptEvent = event;
    changed();
  });
  window.addEventListener("appinstalled", () => {
    promptEvent = null;
    changed();
  });
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("./sw.js", { scope: "./", updateViaCache: "none" })
      .then((registration) => {
        const worker = registration.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "redundant" && !registration.active) {
            status =
              "Offline download failed. Check your connection and device storage, then reload.";
            changed();
          }
        });
        return navigator.serviceWorker.ready;
      })
      .then(() => {
        status = "Ready for offline practice";
        changed();
      })
      .catch(() => {
        status = "Offline access is unavailable in this browser.";
        changed();
      });
  } else status = "Offline access requires a supported browser and HTTPS.";
}
export default function Install() {
  const [, update] = useState(0);
  useEffect(() => {
    const refresh = () => update((n) => n + 1);
    window.addEventListener("reactready-install", refresh);
    return () => window.removeEventListener("reactready-install", refresh);
  }, []);
  if (!hosted) return null;
  const standalone = window.matchMedia("(display-mode: standalone)").matches;
  return (
    <section>
      <h3>Mobile and offline access</h3>
      <p role="status">
        {status === "Ready for offline practice" && (
          <CircleCheck className="green" size={16} />
        )}{" "}
        {status}
      </p>
      {!standalone && (
        <p>
          In Chrome on Android, open the ⋮ menu, tap{" "}
          <strong>Add to Home screen</strong> and choose{" "}
          <strong>Install</strong>.
        </p>
      )}
      {promptEvent && !standalone && (
        <button
          className="smallbtn primary"
          onClick={() => {
            const event = promptEvent;
            promptEvent = null;
            event?.prompt();
            changed();
          }}
        >
          <Download size={16} />
          Install ReactReady
        </button>
      )}
    </section>
  );
}

import React, { useSyncExternalStore } from "react";
import { Download, CircleCheck } from "lucide-react";

// The standalone file and dev server don't use the hosted site's worker.
const hosted = Boolean(document.querySelector('link[rel="manifest"]'));
const ready = "Ready for offline practice";
let state = {
  promptEvent: null,
  status: hosted && navigator.serviceWorker?.controller
    ? ready
    : "Preparing this device for offline practice…",
};
const listeners = new Set();
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function update(patch) {
  state = { ...state, ...patch };
  for (const listener of listeners) listener();
}
const snapshot = () => state;
if (hosted) {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    update({ promptEvent: event });
  });
  window.addEventListener("appinstalled", () => {
    update({ promptEvent: null });
  });
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("./sw.js", { scope: "./", updateViaCache: "none" })
      .then((registration) => {
        const worker = registration.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "redundant" && !registration.active) {
            update({
              status: "Offline download failed. Check your connection and device storage, then reload.",
            });
          }
        });
        return navigator.serviceWorker.ready;
      })
      .then(() => {
        update({ status: ready });
      })
      .catch(() => {
        if (!navigator.serviceWorker.controller) {
          update({ status: "Offline access is unavailable in this browser." });
        }
      });
  } else update({ status: "Offline access requires a supported browser and HTTPS." });
}
export default function Install() {
  // A cached launch can finish registration before React subscribes.
  const { status, promptEvent } = useSyncExternalStore(subscribe, snapshot);
  if (!hosted) return null;
  const standalone = window.matchMedia("(display-mode: standalone)").matches;
  return (
    <section>
      <h3>Mobile and offline access</h3>
      <p role="status">
        {status === ready && (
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
            promptEvent.prompt();
            update({ promptEvent: null });
          }}
        >
          <Download size={16} />
          Install ReactReady
        </button>
      )}
    </section>
  );
}

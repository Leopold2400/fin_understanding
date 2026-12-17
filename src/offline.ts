export async function offlineStatus() {
  if (!document.querySelector('link[rel="manifest"]'))
    return "Single-file edition. Keep Academy.html to reopen the Academy offline.";
  if (!("serviceWorker" in navigator))
    return "Offline installation needs HTTPS or localhost and a compatible browser.";
  try {
    const registration = await navigator.serviceWorker.register("./sw.js");
    const worker = registration.installing;
    if (worker?.state === "redundant")
      throw new Error("Offline installation failed");
    if (worker && worker.state !== "activated") {
      await new Promise<void>((resolve, reject) => {
        worker.addEventListener("statechange", () => {
          if (worker.state === "redundant") reject();
          if (worker.state === "activated") resolve();
        });
      });
    }
    await navigator.serviceWorker.ready;
    return "Ready offline. Reopen this address in the same browser. To install, choose Install app or Add to Home Screen in your browser menu if available.";
  } catch {
    return "Offline installation could not finish. Check your connection and storage settings, then reload.";
  }
}

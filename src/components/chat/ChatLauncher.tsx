import { lazy, Suspense, useEffect, useState } from "react";

/** The chat widget is its own chunk, downloaded only once the page has loaded. */
const ChatWidget = lazy(() => import("./ChatWidget"));

/**
 * Mounts the AI assistant after the page has finished loading and the browser is idle,
 * so the Hero, the avatar and the 3D models are never slowed down by it.
 */
const ChatLauncher = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancel = () => {};
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(() => setReady(true), {
          timeout: 3000,
        });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(() => setReady(true), 1000);
        cancel = () => window.clearTimeout(id);
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      cancel();
    };
  }, []);

  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <ChatWidget />
    </Suspense>
  );
};

export default ChatLauncher;

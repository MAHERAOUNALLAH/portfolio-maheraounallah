import { useEffect, useState } from "react";

export type TFileStatus = "checking" | "available" | "missing";

/**
 * Vérifie qu'un fichier de public/ existe vraiment.
 * Les serveurs de dev et la plupart des hébergeurs renvoient index.html (200)
 * pour un chemin inconnu : on rejette donc aussi les réponses HTML.
 */
export const useFileAvailable = (url: string): TFileStatus => {
  const [status, setStatus] = useState<TFileStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { method: "HEAD", signal: controller.signal })
      .then((res) => {
        const type = res.headers.get("content-type") ?? "";
        setStatus(res.ok && !type.includes("text/html") ? "available" : "missing");
      })
      .catch((err: unknown) => {
        if ((err as Error).name !== "AbortError") setStatus("missing");
      });

    return () => controller.abort();
  }, [url]);

  return status;
};

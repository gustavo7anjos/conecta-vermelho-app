export function refusesServiceWorker(
  hostname: string,
  production: boolean,
  framed: boolean,
  off: boolean,
): boolean {
  return !production || framed || off || /(^|\.)(lovable\.app|lovableproject\.com)$/.test(hostname);
}
export async function registerOffline(): Promise<void> {
  if (typeof window === "undefined" || !window.isSecureContext || !("serviceWorker" in navigator))
    return;
  if (
    refusesServiceWorker(
      location.hostname,
      import.meta.env.PROD,
      window.top !== window.self,
      new URLSearchParams(location.search).get("offline") === "off",
    )
  )
    return;
  try {
    await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  } catch (error) {
    console.warn("Não foi possível ativar o acesso offline.", error);
  }
}

// Not mounted: only connect an approved provider after disclosure and consent.
export type VoiceStatus =
  "idle" | "permission" | "connecting" | "active" | "disconnected" | "error";
export interface VoiceProvider {
  connect(
    audio: MediaStream,
    signal: AbortSignal,
    onDisconnect: () => void,
  ): Promise<void>;
}
export function voiceSession(
  provider: VoiceProvider,
  notify: (state: VoiceStatus) => void,
) {
  let current: AbortController | undefined;
  function stop(status: VoiceStatus = "disconnected") {
    const session = current;
    current = undefined;
    session?.abort();
    notify(status);
  }
  return {
    disconnect: () => stop(),
    async start(consent: boolean) {
      if (current || !consent) return;
      const controller = new AbortController();
      current = controller;
      const { signal } = controller;
      try {
        notify("permission");
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        const release = () => stream.getTracks().forEach((t) => t.stop());
        if (signal.aborted) return release();
        signal.addEventListener("abort", release, { once: true });
        const end = () => {
          if (!signal.aborted) stop();
        };
        window.addEventListener("pagehide", end, { signal });
        stream
          .getAudioTracks()
          .forEach((t) => t.addEventListener("ended", end, { signal }));
        notify("connecting");
        await provider.connect(stream, signal, end);
        if (!signal.aborted) notify("active");
      } catch {
        if (!signal.aborted) stop("error");
      }
    },
  };
}

import test from "node:test";
import assert from "node:assert/strict";
import { estimate, example } from "../src/lib/calculator.ts";
import { campaign } from "../src/lib/events.ts";
import { sectors } from "../src/lib/industries.ts";
test("illustrative HVAC funnel", () =>
  assert.deepEqual(estimate(example), {
    missed: 60,
    qualified: 30,
    customers: 6,
    monthly: 2100,
    annual: 25200,
  }));
test("fractional estimates are not rounded between stages", () =>
  assert.deepEqual(
    estimate({ ...example, calls: 10, miss: 25, conversion: 50, value: 20 }),
    {
      missed: 2.5,
      qualified: 1.25,
      customers: 0.625,
      monthly: 12.5,
      annual: 150,
    },
  ));
test("bounds and invalid input", () => {
  for (const key of Object.keys(example))
    for (const value of [-1, 0, NaN, Infinity])
      assert.equal(estimate({ ...example, [key]: value }).annual, 0);
  assert.equal(
    estimate({ ...example, miss: 107, quality: 100, conversion: 100 })
      .customers,
    400,
  );
});
test("campaign allowlist", () =>
  assert.deepEqual(
    campaign(
      "?utm_campaign=fall-26&email=test&other=123&utm_medium=hello%40example.org",
    ),
    { utm_campaign: "fall-26" },
  ));
test("industry and recording keys are unique", () => {
  const urls = sectors.flatMap((s) => (s.recording ? [s.recording.src] : []));
  assert.equal(new Set(sectors.map((s) => s.slug)).size, 9);
  assert.equal(new Set(urls).size, urls.length);
});

test("microphone session requires consent and releases its stream", async (t) => {
  const { voiceSession } = await import("../src/lib/voice-demo.ts");
  let requested = 0,
    stopped = 0;
  const track = { stop: () => stopped++, addEventListener: () => {} };
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: {
      async getUserMedia() {
        requested++;
        return { getTracks: () => [track], getAudioTracks: () => [track] };
      },
    },
  });
  globalThis.window = new EventTarget();
  t.after(() => {
    delete globalThis.window;
    delete navigator.mediaDevices;
  });
  const states = [];
  const session = voiceSession({ async connect() {} }, (s) => states.push(s));
  await session.start(false);
  assert.equal(requested, 0);
  await session.start(true);
  session.disconnect();
  assert.equal(stopped, 1);
  assert.deepEqual(states, [
    "permission",
    "connecting",
    "active",
    "disconnected",
  ]);
});

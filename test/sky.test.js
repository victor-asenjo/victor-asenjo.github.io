import assert from "node:assert/strict";
import test from "node:test";
import { barcelonaSky } from "../src/lib/sky.js";

const sky = (iso) => barcelonaSky(new Date(`${iso}:00Z`));

test("Barcelona has longer daylight and a higher sun in June than in December", () => {
  assert.equal(sky("2026-06-21T18:00").phase, "day");
  assert.equal(sky("2026-12-21T18:00").phase, "night");
  assert.ok(sky("2026-06-21T12:00").lift > sky("2026-12-21T12:00").lift);
});

test("the sun crosses the sky between dawn and dusk", () => {
  const dawn = sky("2026-03-20T06:00");
  const dusk = sky("2026-03-20T18:00");
  assert.equal(dawn.phase, "dawn");
  assert.equal(dusk.phase, "dusk");
  assert.ok(dawn.travel < 0 && dusk.travel > 0);
});

test("the season switches at Barcelona midnight in both standard and summer time", () => {
  assert.equal(sky("2026-02-28T22:59").season, "winter");
  assert.equal(sky("2026-02-28T23:00").season, "spring");
  assert.equal(sky("2026-08-31T21:59").season, "summer");
  assert.equal(sky("2026-08-31T22:00").season, "autumn");
});

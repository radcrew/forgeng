import { type BufferGeometry, CylinderGeometry, ExtrudeGeometry, Shape, TorusGeometry } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// The special forged objects, built from simple solids. There are only a few,
// so each one keeps its meaning: the Forgeng mark, the anvil where the work
// happens, the hammer that shapes it, the ingot of raw metal, the key, and
// the tongs. Quieter background shapes are drawn in CSS (see ui/drift.tsx).

export type ForgedKind = "mark" | "anvil" | "hammer" | "ingot" | "key" | "tongs";

const EXTRUDE = { depth: 0.42, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 4 };

/** Joins solids into one. Some three.js solids share corners and some do not, so all are unshared first. */
const join = (parts: BufferGeometry[]) => mergeGeometries(parts.map((part) => (part.index ? part.toNonIndexed() : part)));

/** A straight bar with soft edges, from one point to another, used for the brackets of the mark. */
function bar(x1: number, y1: number, x2: number, y2: number, width: number) {
  const length = Math.hypot(x2 - x1, y2 - y1) + width;
  const outline = new Shape();
  outline.moveTo(-length / 2, -width / 2);
  outline.lineTo(length / 2, -width / 2);
  outline.lineTo(length / 2, width / 2);
  outline.lineTo(-length / 2, width / 2);
  outline.closePath();
  const geometry = new ExtrudeGeometry(outline, EXTRUDE);
  geometry.rotateZ(Math.atan2(y2 - y1, x2 - x1));
  geometry.translate((x1 + x2) / 2, (y1 + y2) / 2, 0);
  return geometry;
}

/** The peak of the A in the Forgeng mark. */
function peakShape() {
  const peak = new Shape();
  peak.moveTo(-1.2, -1.2);
  peak.lineTo(-0.2, 1.12);
  peak.quadraticCurveTo(0, 1.32, 0.2, 1.12);
  peak.lineTo(1.2, -1.2);
  peak.lineTo(0.7, -1.2);
  peak.lineTo(0, 0.5);
  peak.lineTo(-0.7, -1.2);
  peak.closePath();
  return peak;
}

/**
 * The Forgeng mark in 3D: the peak of the A, the code brackets on each side,
 * and the arc of the ground below. About 5 units wide and 3.4 tall.
 */
export function markGeometry() {
  const ground = new Shape();
  ground.moveTo(-2.25, -1.62);
  ground.quadraticCurveTo(0, -1.18, 2.25, -1.62);
  ground.quadraticCurveTo(0, -1.36, -2.25, -1.62);

  return join([
    new ExtrudeGeometry(peakShape(), EXTRUDE),
    new ExtrudeGeometry(ground, { ...EXTRUDE, depth: 0.22, bevelSize: 0.03 }),
    bar(-1.5, 0.72, -2.12, 0, 0.26),
    bar(-2.12, 0, -1.5, -0.72, 0.26),
    bar(1.5, 0.72, 2.12, 0, 0.26),
    bar(2.12, 0, 1.5, -0.72, 0.26),
  ]).center();
}

/** A raw bar of metal, wider at the base, as it comes out of the mould: skills not yet shaped. */
function ingot() {
  const profile = new Shape();
  profile.moveTo(-1.5, -0.42);
  profile.lineTo(1.5, -0.42);
  profile.lineTo(1.15, 0.42);
  profile.lineTo(-1.15, 0.42);
  profile.closePath();
  return new ExtrudeGeometry(profile, { depth: 1.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 3 });
}

/** A forged key: the guides that show the way in. */
function key() {
  const bow = new TorusGeometry(0.55, 0.17, 20, 56).translate(-1.45, 0, 0);
  const shaft = new CylinderGeometry(0.13, 0.13, 2.5, 20).rotateZ(Math.PI / 2).translate(0.15, 0, 0);
  const tooth = new RoundedBoxGeometry(0.22, 0.55, 0.22, 2, 0.04).translate(1.05, -0.3, 0);
  const tip = new RoundedBoxGeometry(0.22, 0.4, 0.22, 2, 0.04).translate(1.35, -0.22, 0);
  return join([bow, shaft, tooth, tip]);
}

/** A smith's tongs, which handle hot metal safely: the hard questions, answered. */
function tongs() {
  const arm = (side: 1 | -1) =>
    join([bar(-2.2, 0.5 * side, 0.7, -0.06 * side, 0.17), bar(0.7, -0.06 * side, 1.75, 0.2 * side, 0.2)])
      .scale(1, 1, 0.45)
      .translate(0, 0, 0.11 * side);
  const rivet = new CylinderGeometry(0.17, 0.17, 0.5, 24).rotateX(Math.PI / 2).translate(0.47, 0, 0);
  return join([arm(1), arm(-1), rivet]);
}

/** A smith's hammer: the work and the reviews that shape a student. */
function hammer() {
  const head = new RoundedBoxGeometry(1.9, 0.66, 0.66, 4, 0.1).translate(0.15, 1.15, 0);
  const handle = new CylinderGeometry(0.12, 0.15, 2.7, 24).translate(0, -0.35, 0);
  return join([head, handle]);
}

/** An anvil seen from the side, with its horn to the left: where the work happens. */
function anvil() {
  const side = new Shape();
  side.moveTo(-1.05, -1);
  side.lineTo(1.05, -1);
  side.lineTo(0.85, -0.72);
  side.lineTo(0.48, -0.6);
  side.lineTo(0.48, 0.05);
  side.lineTo(1.1, 0.22);
  side.lineTo(1.1, 0.62);
  side.lineTo(-1.25, 0.62);
  side.quadraticCurveTo(-1.95, 0.6, -2.4, 0.46);
  side.quadraticCurveTo(-1.85, 0.2, -1.25, 0.15);
  side.lineTo(-0.48, 0.05);
  side.lineTo(-0.48, -0.6);
  side.lineTo(-0.85, -0.72);
  side.closePath();
  return new ExtrudeGeometry(side, { depth: 0.95, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3 });
}

const BUILDERS: Record<ForgedKind, () => BufferGeometry> = { mark: markGeometry, anvil, hammer, ingot, key, tongs };

/** Builds a forged object, centered on its middle. */
export const forgedGeometry = (kind: ForgedKind) => BUILDERS[kind]().center();

/** True for a name that has a forged shape, so a wrong data value is skipped instead of throwing. */
export const isForgedKind = (value: string | undefined): value is ForgedKind => value !== undefined && value in BUILDERS;

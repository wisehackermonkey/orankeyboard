/**
 * Single import surface for the keyboard library.
 *
 * The design uses `@tsci/seveibar.keyboard-utils` (KLE layout parsing, key
 * matrix generation, per-key diode placement). The published package is
 * resolved here through the copy of the very same source that is vendored in
 * `./keyboard-utils/`, because the package's CommonJS entry (`index.cjs`) does
 * `require("@tscircuit/core")` and @tscircuit/core is published as ESM only —
 * importing the package by name breaks inside the tsci eval pipeline.
 *
 * The code paths are identical (`parseKLELayout`, `getRefDesForKey`,
 * `assignRowColByPosition`, `KeyMatrix`, the hot-swap socket footprint and the
 * 1N4148WS diode), so this is a packaging workaround, not a fork.
 */
export { KeyMatrix } from "keyboard-utils/lib/KeyMatrix"
export { parseKLELayout } from "keyboard-utils/lib/KLELayout"
export type { KLEKey, KLELayout } from "keyboard-utils/lib/KLELayout"

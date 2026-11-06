/**
 * Writerdeck keyboard layout â€” 88 keys.
 *
 * Serialized in the keyboard-layout-editor (KLE) data format
 * https://github.com/ijprest/keyboard-layout-editor/wiki/Serialized-Data-Format
 *
 * This is a classic ANSI tenkeyless ("TKL", 87 keys) plus one extra key, which
 * is what most 88-key boards are:
 *
 *   16  function row   : Esc + F1..F12 + PrtSc / ScrLk / Pause
 *   17  number row     : ` 1..0 - = Backspace + Ins / Home / PgUp
 *   17  qwerty row     : Tab Q..P [ ] \          + Del / End / PgDn
 *   13  home row       : Caps A..L ; '  Enter
 *   13  shift row      : LShift Z..M , . / RShift + Up
 *   12  bottom row     : Ctrl Win Alt Fn Space AltGr Win Menu RCtrl + Left Down Right
 *   ---
 *   88 keys
 *
 * One keyboard unit ("1u") is 19.05 mm, so the deck is 18.25u = 347.7 mm wide
 * and 6u = 114.3 mm tall. That is what sets the 400 x 230 mm board outline.
 *
 * Keys are ordinary labels; `getRefDesForKey()` (keyboard-utils) turns each one
 * into a unique reference designator, e.g. "Q" -> K_Q, "arrowup" -> K_ARROW_UP.
 *
 * Grid alignment
 * --------------
 * `parseKLELayout()` (keyboard-utils) derives the matrix position of every key
 * with `Math.round(centre / 19.05)`. Key centres of a plain keyboard sit on
 * half-unit boundaries (0.5u, 1.5u, ...) and half units are exactly where
 * Math.round() is unstable in floating point: two keys of one row can round
 * onto the same matrix position and two rows can collapse into one.
 *
 * Starting every row at x = 0.5 and the whole deck at y = 0.5 moves every key
 * centre onto a whole-unit boundary, which makes the rounding exact. It only
 * shifts the deck by 9.5 mm inside its own bounding box, and `KeyMatrix`
 * re-centres everything, so the physical key layout is unchanged.
 */
import type { KLELayout } from "./keyboard"

/** Row start offset - see "Grid alignment" above. Do not remove. */
const ROW_START = { x: 0.5 } as const

/**
 * The qwerty row starts at 0.51u instead of 0.5u. Its Tab key is 1.5u wide,
 * which puts every following key back on a half-unit boundary (2.5, 3.5, ...)
 * where `Math.round()` is unstable - Q and W land on the same matrix column.
 * 0.01u (0.19 mm) is enough to make the rounding exact again and is invisible
 * next to a 19.05 mm keycap.
 */
const ROW_START_ALPHA = { x: 0.51 } as const

export const writerdeckLayout88: KLELayout = [
  // ---- function row (16 keys) --------------------------------------------
  [
    { x: 0.5, y: 0.5 },
    "Esc",
    { x: 1 },
    "F1", "F2", "F3", "F4",
    { x: 0.5 },
    "F5", "F6", "F7", "F8",
    { x: 0.5 },
    "F9", "F10", "F11", "F12",
    { x: 0.5 },
    "PrtSc", "ScrLk", "Pause",
  ],
  // ---- number row + nav cluster (17 keys) --------------------------------
  [
    ROW_START,
    "Backquote", "N1", "N2", "N3", "N4", "N5", "N6", "N7", "N8", "N9", "N0",
    "Minus", "Equals",
    { w: 2 },
    "Backspace",
    { x: 0.25 },
    "Ins", "Home", "PgUp",
  ],
  // ---- qwerty row + nav cluster (17 keys) --------------------------------
  [
    ROW_START_ALPHA,
    { w: 1.5 },
    "Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P",
    "LBracket", "RBracket", "Backslash",
    { x: 0.75 },
    "Del", "End", "PgDn",
  ],
  // ---- home row (13 keys) ------------------------------------------------
  [
    ROW_START,
    { w: 1.75 },
    "Caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", "Semicolon", "Quote",
    { w: 2.25 },
    "Enter",
  ],
  // ---- shift row + up arrow (13 keys) ------------------------------------
  [
    ROW_START,
    { w: 2.25 },
    "LShift", "Z", "X", "C", "V", "B", "N", "M", "Comma", "Period", "Slash",
    { w: 2.75 },
    "RShift",
    { x: 1.25 },
    "arrowup",
  ],
  // ---- bottom row + arrow cluster (12 keys) ------------------------------
  [
    ROW_START,
    { w: 1.25 }, "Ctrl",
    { w: 1.25 }, "Win",
    { w: 1.25 }, "Alt",
    { w: 1.25 }, "Fn",
    { w: 5 }, "Space",
    { w: 1.25 }, "AltGr",
    { w: 1.25 }, "Win",
    { w: 1.25 }, "Menu",
    { w: 1.25 }, "RCtrl",
    { x: 0.25 },
    "arrowleft", "arrowdown", "arrowright",
  ],
]

export default writerdeckLayout88

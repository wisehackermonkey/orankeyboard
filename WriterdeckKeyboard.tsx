import { KeyMatrix } from "./lib/keyboard"
import { writerdeckLayout88 } from "./lib/writerdeckLayout88"

/**
 * The keyboard deck, as one self-contained block.
 *
 * The 88 keys are 264 footprints and ~200 point-to-point connections - far more
 * than the rest of the board combined. Routing them in the same pass as the
 * supply / QSPI / SD / e-paper nets makes the whole board one oversized routing
 * problem, which the autorouter gives up on. So the matrix gets its own scope:
 *
 *   - the deck lives in a `<subcircuit>` (one functional block, one schematic
 *     group)
 *   - its nets (ROW0-5, COL0-19) carry `routingPhaseIndex={1}`, and the board
 *     declares `<autoroutingphase phaseIndex={1} ... />` for that phase
 *
 * Autorouting phases are routed one after another: phase 1 is solved as its own
 * problem with its own tolerances, and the remaining (unphased) nets are routed
 * afterwards with the finished matrix as fixed copper.
 *
 * The matrix does not run straight to the MCU: every row and column line lands
 * on `J_EXP` (the 27-pin header in the middle of the board) and is picked up
 * again from there, so the whole deck can be probed or bussed through a ribbon.
 * Those header-to-MCU links are emitted by `index.circuit.tsx`, which owns the
 * header pinout; they cannot live in here because component selectors are
 * relative to the enclosing scope (`.U1` is not a child of KEYBOARD).
 */
export interface WriterdeckKeyboardProps {
  pcbX?: number
  pcbY?: number
  /** number of matrix rows, from the KLE layout */
  numRows: number
  /** number of matrix columns, from the KLE layout */
  numCols: number
}

export const WriterdeckKeyboard = ({
  pcbX = 0,
  pcbY = 0,
  numRows,
  numCols,
}: WriterdeckKeyboardProps) => (
  <subcircuit name="KEYBOARD" pcbX={pcbX} pcbY={pcbY}>
    
    <KeyMatrix
      name="KB"
      layout={writerdeckLayout88}
      rowToMicroPin={Array.from({ length: numRows }, (_, r) => `net.ROW${r}`)}
      colToMicroPin={Array.from({ length: numCols }, (_, c) => `net.COL${c}`)}
    />
  </subcircuit>
)

export default WriterdeckKeyboard
